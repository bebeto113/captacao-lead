"""
The Spec-Lead Engine — Flask Application
Main server with all API routes.
"""
import threading
import uuid
import zipfile
import io
import os
from datetime import datetime
from flask import Flask, jsonify, request, render_template, send_from_directory, send_file
import config
from database import get_db, init_db, dict_from_row, dicts_from_rows
from services import pagespeed, wp_detector, maps_scraper, template_engine, insta_scraper

app = Flask(__name__)
app.secret_key = config.SECRET_KEY


# ─── Pages ───────────────────────────────────────────────────────────────────

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/demo/<path:filename>")
def serve_demo(filename):
    return send_from_directory(config.DEMO_DIR, filename)


@app.route("/template-preview/<template_id>/")
@app.route("/template-preview/<template_id>/<path:filename>")
def serve_template_preview(template_id, filename="index.html"):
    """Serve React template built files (HTML, JS, CSS, images)."""
    tpl_dir = os.path.join(config.TEMPLATES_DIR, template_id)
    if not os.path.exists(tpl_dir):
        return jsonify({"error": "Template não encontrado"}), 404

    # If serving index.html and we have stored client data, inject customization
    if filename == "index.html" and template_id in _preview_data:
        html = template_engine.generate_customized_preview(template_id, _preview_data[template_id])
        if html:
            return html, 200, {"Content-Type": "text/html"}

    return send_from_directory(tpl_dir, filename)


# Serve root-level public assets (e.g. /bg.jpeg) that React references with absolute paths
@app.route("/<path:filename>")
def serve_root_template_asset(filename):
    """Fallback: try to serve file from the last active template preview."""
    # Only serve known image/media extensions to avoid conflicts
    ext = os.path.splitext(filename)[1].lower()
    if ext not in ('.jpeg', '.jpg', '.png', '.webp', '.svg', '.gif', '.mp4', '.webm'):
        return jsonify({"error": "Not found"}), 404
    # Try each template directory
    for tpl_name in os.listdir(config.TEMPLATES_DIR):
        tpl_dir = os.path.join(config.TEMPLATES_DIR, tpl_name)
        fpath = os.path.join(tpl_dir, filename)
        if os.path.isfile(fpath):
            return send_from_directory(tpl_dir, filename)
    return jsonify({"error": "Not found"}), 404


# In-memory store for current preview customization (single-user local app)
_preview_data = {}


@app.route("/api/templates/<template_id>/download")
def download_template_zip(template_id):
    """Download a template as a ZIP file."""
    tpl_dir = os.path.join(config.TEMPLATES_DIR, template_id)
    if not os.path.exists(tpl_dir):
        return jsonify({"error": "Template não encontrado"}), 404

    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(tpl_dir):
            for f in files:
                if f == "meta.json":
                    continue
                full = os.path.join(root, f)
                arcname = os.path.relpath(full, tpl_dir)
                zf.write(full, arcname)
    buf.seek(0)
    return send_file(
        buf,
        mimetype="application/zip",
        as_attachment=True,
        download_name=f"{template_id}.zip",
    )


# ─── API: Search / Scraping ──────────────────────────────────────────────────

@app.route("/api/search", methods=["POST"])
def start_search():
    data = request.json or {}
    niche = data.get("niche", "").strip()
    city = data.get("city", "").strip()

    if not niche or not city:
        return jsonify({"error": "Informe o nicho e a cidade."}), 400

    query = f"{niche} {city}"
    job_id = str(uuid.uuid4())[:8]
    max_results = data.get("max_results", config.SCRAPER_MAX_RESULTS)

    def run_scrape():
        db = get_db()
        existing_names = set(row[0] for row in db.execute("SELECT name FROM leads").fetchall())
        db.close()
        
        results = maps_scraper.scrape_businesses(query, job_id=job_id, max_results=max_results, exclude_names=existing_names)
        # Save results to database
        db = get_db()
        count = 0
        for biz in results:
            existing = db.execute(
                "SELECT id FROM leads WHERE name = ? AND search_query = ?",
                (biz["name"], query)
            ).fetchone()
            if existing:
                continue
            db.execute(
                """INSERT INTO leads (name, address, phone, website, category,
                   google_rating, review_count, search_query)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
                (biz["name"], biz.get("address"), biz.get("phone"),
                 biz.get("website"), biz.get("category"),
                 biz.get("google_rating"), biz.get("review_count"), query)
            )
            count += 1
        db.execute(
            "INSERT INTO search_history (query, results_count) VALUES (?, ?)",
            (query, count)
        )
        db.commit()
        db.close()

    thread = threading.Thread(target=run_scrape, daemon=True)
    thread.start()

    return jsonify({"job_id": job_id, "query": query})


@app.route("/api/search/<job_id>/status")
def search_status(job_id):
    return jsonify(maps_scraper.get_job_status(job_id))


@app.route("/api/search-insta", methods=["POST"])
def start_search_insta():
    data = request.json or {}
    niche = data.get("niche", "").strip()
    city = data.get("city", "").strip()

    if not niche or not city:
        return jsonify({"error": "Informe o nicho e a cidade."}), 400

    query = f"[INSTA] {niche} {city}"
    job_id = str(uuid.uuid4())[:8]
    max_results = data.get("max_results", 30)

    def run_scrape():
        db = get_db()
        # Only exclude URLs from the SAME search query (niche+city),
        # so searching a different city won't be blocked by previous results
        existing_urls = set(
            row[0] for row in db.execute(
                "SELECT website FROM leads WHERE search_query = ? AND website LIKE '%instagram.com%'",
                (query,)
            ).fetchall() if row[0]
        )
        db.close()
        
        results = insta_scraper.scrape_instagram(niche, city, job_id=job_id, max_results=max_results, exclude_urls=existing_urls)
        # Save results to database
        db = get_db()
        count = 0
        for biz in results:
            existing = db.execute(
                "SELECT id FROM leads WHERE name = ? AND search_query = ?",
                (biz["name"], query)
            ).fetchone()
            if existing:
                continue
            db.execute(
                """INSERT INTO leads (name, address, website, category, search_query, notes)
                   VALUES (?, ?, ?, ?, ?, ?)""",
                (biz["name"], biz.get("address"), biz.get("website"),
                 biz.get("category"), query, biz.get("notes"))
            )
            count += 1
        db.execute(
            "INSERT INTO search_history (query, results_count) VALUES (?, ?)",
            (query, count)
        )
        db.commit()
        db.close()

    thread = threading.Thread(target=run_scrape, daemon=True)
    thread.start()

    return jsonify({"job_id": job_id, "query": query})


@app.route("/api/search-insta/<job_id>/status")
def search_insta_status(job_id):
    return jsonify(insta_scraper.get_job_status(job_id))


# ─── API: Search Batches ──────────────────────────────────────────────────────

@app.route("/api/search-batches")
def list_search_batches():
    source = request.args.get("source", "all")  # "maps", "insta", or "all"
    db = get_db()
    sql = """SELECT search_query, COUNT(*) as lead_count, 
             MIN(created_at) as first_at, MAX(created_at) as last_at
             FROM leads WHERE 1=1"""
    params = []
    if source == "maps":
        sql += " AND (search_query IS NULL OR search_query NOT LIKE '[INSTA]%')"
    elif source == "insta":
        sql += " AND search_query LIKE '[INSTA]%'"
    sql += " GROUP BY search_query ORDER BY MAX(created_at) DESC"
    rows = db.execute(sql, params).fetchall()
    db.close()
    return jsonify(dicts_from_rows(rows))


# ─── API: Leads CRUD ─────────────────────────────────────────────────────────

@app.route("/api/leads")
def list_leads():
    db = get_db()
    status_filter = request.args.get("status")
    query_filter = request.args.get("query")
    score_max = request.args.get("score_max", type=int)

    sql = "SELECT * FROM leads WHERE 1=1"
    params = []

    if status_filter:
        sql += " AND status = ?"
        params.append(status_filter)
    if query_filter:
        sql += " AND search_query = ?"
        params.append(query_filter)
    if score_max is not None:
        sql += " AND mobile_score IS NOT NULL AND mobile_score <= ?"
        params.append(score_max)

    sql += " ORDER BY created_at DESC"
    rows = db.execute(sql, params).fetchall()
    db.close()
    return jsonify(dicts_from_rows(rows))


@app.route("/api/leads/<int:lead_id>")
def get_lead(lead_id):
    db = get_db()
    row = db.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
    db.close()
    if not row:
        return jsonify({"error": "Lead não encontrado"}), 404
    return jsonify(dict_from_row(row))


@app.route("/api/leads/<int:lead_id>", methods=["PUT"])
def update_lead(lead_id):
    data = request.json or {}
    db = get_db()

    allowed = [
        "name", "address", "phone", "email", "website", "category",
        "status", "notes", "logo_url", "hero_image_url", "selected_template",
        "demo_url"
    ]
    sets = []
    params = []
    for key in allowed:
        if key in data:
            sets.append(f"{key} = ?")
            params.append(data[key])

    if "status" in data and data["status"] == "contatado":
        sets.append("contacted_at = ?")
        params.append(datetime.now().isoformat())

    if not sets:
        return jsonify({"error": "Nenhum campo para atualizar"}), 400

    sets.append("updated_at = ?")
    params.append(datetime.now().isoformat())
    params.append(lead_id)

    db.execute(f"UPDATE leads SET {', '.join(sets)} WHERE id = ?", params)
    db.commit()

    row = db.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
    db.close()
    return jsonify(dict_from_row(row))


@app.route("/api/leads/<int:lead_id>", methods=["DELETE"])
def delete_lead(lead_id):
    db = get_db()
    db.execute("DELETE FROM leads WHERE id = ?", (lead_id,))
    db.commit()
    db.close()
    return jsonify({"ok": True})


# ─── API: Analysis ───────────────────────────────────────────────────────────

@app.route("/api/leads/<int:lead_id>/pagespeed", methods=["POST"])
def analyze_pagespeed(lead_id):
    db = get_db()
    lead = db.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
    if not lead:
        db.close()
        return jsonify({"error": "Lead não encontrado"}), 404
    if not lead["website"]:
        db.close()
        return jsonify({"error": "Lead não tem website cadastrado"}), 400

    result = pagespeed.analyze(lead["website"])
    if "error" in result:
        db.close()
        return jsonify(result), 500

    db.execute(
        """UPDATE leads SET mobile_score=?, seo_score=?, accessibility_score=?,
           fcp_ms=?, lcp_ms=?, cls=?, speed_index=?, updated_at=?
           WHERE id=?""",
        (result["mobile_score"], result["seo_score"], result["accessibility_score"],
         result["fcp_ms"], result["lcp_ms"], result["cls"], result["speed_index"],
         datetime.now().isoformat(), lead_id)
    )
    db.commit()
    db.close()
    return jsonify(result)


@app.route("/api/leads/<int:lead_id>/detect-wp", methods=["POST"])
def detect_wordpress(lead_id):
    db = get_db()
    lead = db.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
    if not lead:
        db.close()
        return jsonify({"error": "Lead não encontrado"}), 404
    if not lead["website"]:
        db.close()
        return jsonify({"error": "Lead não tem website cadastrado"}), 400

    result = wp_detector.detect(lead["website"])

    import json as _json
    db.execute(
        """UPDATE leads SET is_wordpress=?, wp_confidence=?, wp_signals=?, updated_at=?
           WHERE id=?""",
        (1 if result["is_wordpress"] else 0, result["confidence"],
         _json.dumps(result["signals"]), datetime.now().isoformat(), lead_id)
    )
    db.commit()
    db.close()
    return jsonify(result)


@app.route("/api/batch-analyze", methods=["POST"])
def batch_analyze():
    """Run PageSpeed + WP detection on multiple leads (background)."""
    data = request.json or {}
    lead_ids = data.get("lead_ids", [])

    if not lead_ids:
        return jsonify({"error": "Informe lead_ids"}), 400

    job_id = str(uuid.uuid4())[:8]
    maps_scraper._scrape_jobs[job_id] = {
        "status": "running", "progress": 0,
        "total": len(lead_ids), "message": "Iniciando análise em lote..."
    }

    def run_batch():
        for i, lid in enumerate(lead_ids):
            maps_scraper._scrape_jobs[job_id]["progress"] = i + 1
            maps_scraper._scrape_jobs[job_id]["message"] = f"Analisando lead {i+1}/{len(lead_ids)}..."
            db = get_db()
            lead = db.execute("SELECT * FROM leads WHERE id = ?", (lid,)).fetchone()
            if not lead or not lead["website"]:
                db.close()
                continue

            # PageSpeed
            if lead["mobile_score"] is None:
                ps = pagespeed.analyze(lead["website"])
                if "error" not in ps:
                    db.execute(
                        """UPDATE leads SET mobile_score=?, seo_score=?, accessibility_score=?,
                           fcp_ms=?, lcp_ms=?, cls=?, speed_index=?, updated_at=? WHERE id=?""",
                        (ps["mobile_score"], ps["seo_score"], ps["accessibility_score"],
                         ps["fcp_ms"], ps["lcp_ms"], ps["cls"], ps["speed_index"],
                         datetime.now().isoformat(), lid)
                    )

            # WordPress
            if not lead["wp_confidence"]:
                wp = wp_detector.detect(lead["website"])
                import json as _json
                db.execute(
                    """UPDATE leads SET is_wordpress=?, wp_confidence=?, wp_signals=?, updated_at=?
                       WHERE id=?""",
                    (1 if wp["is_wordpress"] else 0, wp["confidence"],
                     _json.dumps(wp["signals"]), datetime.now().isoformat(), lid)
                )

            db.commit()
            db.close()

        maps_scraper._scrape_jobs[job_id]["status"] = "done"
        maps_scraper._scrape_jobs[job_id]["message"] = "Análise concluída!"

    thread = threading.Thread(target=run_batch, daemon=True)
    thread.start()
    return jsonify({"job_id": job_id})


# ─── API: Templates & Preview ────────────────────────────────────────────────

@app.route("/api/templates")
def api_list_templates():
    return jsonify(template_engine.list_templates())


@app.route("/api/preview", methods=["POST"])
def generate_preview():
    """Store client data and return preview URL. The template-preview route will inject customization."""
    data = request.json or {}
    template_id = data.get("template_id", "paloma-correa")
    _preview_data[template_id] = data
    preview_url = f"/template-preview/{template_id}/"
    return jsonify({"preview_url": preview_url})


@app.route("/api/templates/<template_id>/download-project", methods=["POST"])
def download_project_zip(template_id):
    """Download the full React source project with client data replaced."""
    data = request.json or {}
    result = template_engine.generate_project_zip(template_id, data)
    if not result:
        return jsonify({"error": "Template não encontrado ou sem source"}), 404

    buf, filename = result
    return send_file(
        buf,
        mimetype="application/zip",
        as_attachment=True,
        download_name=filename,
    )


@app.route("/api/demo/generate", methods=["POST"])
def generate_demo():
    data = request.json or {}
    lead_id = data.get("lead_id")
    if not lead_id:
        return jsonify({"error": "Informe lead_id"}), 400

    db = get_db()
    lead = db.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
    if not lead:
        db.close()
        return jsonify({"error": "Lead não encontrado"}), 404

    demo_url = template_engine.generate_demo(
        template_id=data.get("template_id", lead["selected_template"] or "paloma-correa"),
        lead_id=lead_id,
        company_name=lead["name"],
        logo_url=data.get("logo_url", lead["logo_url"] or ""),
        hero_image_url=data.get("hero_image_url", lead["hero_image_url"] or ""),
        primary_color=data.get("primary_color", "#6c5ce7"),
    )

    if demo_url:
        db.execute("UPDATE leads SET demo_url=?, updated_at=? WHERE id=?",
                   (demo_url, datetime.now().isoformat(), lead_id))
        db.commit()

    db.close()
    return jsonify({"demo_url": demo_url})


# ─── API: Message Templates ──────────────────────────────────────────────────

@app.route("/api/message-templates", methods=["GET", "POST"])
def message_templates():
    db = get_db()
    if request.method == "POST":
        data = request.json or {}
        name = data.get("name", "Novo Script")
        channel = data.get("channel", "whatsapp")
        subject = data.get("subject", "")
        body = data.get("body", "")
        
        db.execute("""
            INSERT INTO message_templates (name, channel, subject, body, is_default)
            VALUES (?, ?, ?, ?, 0)
        """, (name, channel, subject, body))
        db.commit()
        db.close()
        return jsonify({"success": True}), 201

    rows = db.execute("SELECT * FROM message_templates ORDER BY channel, name").fetchall()
    db.close()
    return jsonify(dicts_from_rows(rows))


@app.route("/api/message-templates", methods=["POST"])
def create_message_template():
    data = request.json or {}
    db = get_db()
    db.execute(
        "INSERT INTO message_templates (name, channel, subject, body) VALUES (?, ?, ?, ?)",
        (data.get("name", "Novo Template"), data.get("channel", "whatsapp"),
         data.get("subject", ""), data.get("body", ""))
    )
    db.commit()
    db.close()
    return jsonify({"ok": True})


# ─── API: Stats ──────────────────────────────────────────────────────────────

@app.route("/api/stats")
def get_stats():
    db = get_db()
    total = db.execute("SELECT COUNT(*) FROM leads").fetchone()[0]
    hot = db.execute("SELECT COUNT(*) FROM leads WHERE mobile_score IS NOT NULL AND mobile_score < 50").fetchone()[0]
    no_site = db.execute("SELECT COUNT(*) FROM leads WHERE website IS NULL OR website = ''").fetchone()[0]
    contacted = db.execute("SELECT COUNT(*) FROM leads WHERE status = 'contatado'").fetchone()[0]
    demo_sent = db.execute("SELECT COUNT(*) FROM leads WHERE status = 'demo_enviada'").fetchone()[0]
    meeting = db.execute("SELECT COUNT(*) FROM leads WHERE status = 'reuniao'").fetchone()[0]
    closed = db.execute("SELECT COUNT(*) FROM leads WHERE status = 'fechado'").fetchone()[0]

    pipeline = {
        "novo": db.execute("SELECT COUNT(*) FROM leads WHERE status = 'novo'").fetchone()[0],
        "contatado": contacted,
        "demo_enviada": demo_sent,
        "reuniao": meeting,
        "fechado": closed,
        "descartado": db.execute("SELECT COUNT(*) FROM leads WHERE status = 'descartado'").fetchone()[0],
    }

    searches = dicts_from_rows(
        db.execute("SELECT * FROM search_history ORDER BY created_at DESC LIMIT 10").fetchall()
    )
    db.close()

    return jsonify({
        "total_leads": total,
        "hot_leads": hot,
        "no_site": no_site,
        "pipeline": pipeline,
        "recent_searches": searches,
    })


# ─── Run ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    init_db()
    app.run(debug=config.DEBUG, port=config.PORT)
