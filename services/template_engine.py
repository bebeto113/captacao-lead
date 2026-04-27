"""
The Spec-Lead Engine — Template Engine
Generates customized preview HTML and downloadable project ZIPs for React templates.
"""
import os
import json
import shutil
import re
import zipfile
import io
from config import TEMPLATES_DIR, DEMO_DIR


# ── Mapping of what to replace in each template ──────────────────────────────

TEMPLATE_CONFIG = {
    "paloma-correa": {
        "source_dir": "templatesNovos/arquitetura/Paloma-correa",
        "original_name": "Paloma Correa",
        "original_first": "Paloma",
        "original_last": "Correa",
        "original_location": "Ribeirão Preto — SP",
        "original_subtitle": "Estúdio de Arquitetura",
        "original_whatsapp": "5516993126404",
        "portrait_file": "PalomaFoto.jpeg",
        "hero_file": "Fachada-1.jpeg",
        "hero_mobile_file": "Fachada-mob.png",
        "monogram": "PC",
    },
    "luciano-baldos": {
        "source_dir": "templatesNovos/arquitetura/luciano-baldos(2)",
        "original_name": "Luciano Baldos",
        "original_first": "Luciano",
        "original_last": "Baldos",
        "original_location": "Ribeirão Preto",
        "original_subtitle": "Arquitetura que Transforma",
        "original_whatsapp": "",
        "portrait_file": "luci-foto.webp",
        "hero_file": "bg-hero.webp",
        "hero_mobile_file": None,
        "monogram": "LB",
    },
    "iron-cuts": {
        "source_dir": "templatesNovos/barbearia/iron-cuts-barbershop (1)",
        "original_name": "Iron Cuts",
        "original_first": "Iron",
        "original_last": "Cuts",
        "original_location": "São Paulo, SP",
        "original_subtitle": "Barbershop",
        "original_whatsapp": "5511999999999",
        "portrait_file": None,
        "hero_file": "bg.jpeg",
        "hero_mobile_file": None,
        "monogram": "IC",
    },
}


def list_templates():
    """List all available templates with metadata."""
    templates = []
    if not os.path.exists(TEMPLATES_DIR):
        return templates

    for name in sorted(os.listdir(TEMPLATES_DIR)):
        tpl_dir = os.path.join(TEMPLATES_DIR, name)
        if not os.path.isdir(tpl_dir):
            continue

        meta_path = os.path.join(tpl_dir, "meta.json")
        meta = {"id": name, "name": name, "description": ""}

        if os.path.exists(meta_path):
            with open(meta_path, "r") as f:
                meta.update(json.load(f))
        meta["id"] = name

        # Check for preview image
        for ext in ("png", "jpg", "webp"):
            preview = os.path.join(tpl_dir, f"preview.{ext}")
            if os.path.exists(preview):
                meta["preview"] = f"/static/templates/{name}/preview.{ext}"
                break

        templates.append(meta)
    return templates


def generate_customized_preview(template_id, client_data):
    """
    Serve the built React template with an injected customization script
    that replaces text/images in the DOM after React renders.
    """
    tpl_dir = os.path.join(TEMPLATES_DIR, template_id)
    index_path = os.path.join(tpl_dir, "index.html")

    if not os.path.exists(index_path):
        return None

    with open(index_path, "r") as f:
        html = f.read()

    cfg = TEMPLATE_CONFIG.get(template_id, {})
    client_name = client_data.get("company_name", "").strip()
    client_phone = client_data.get("phone", "").strip()
    client_location = client_data.get("location", "").strip()
    portrait_url = client_data.get("portrait_url", "").strip()
    hero_url = client_data.get("hero_url", "").strip()
    logo_url = client_data.get("logo_url", "").strip()

    if not client_name:
        return html  # No customization needed

    # Split client name into first/last
    parts = client_name.split(" ", 1)
    first_name = parts[0]
    last_name = parts[1] if len(parts) > 1 else ""

    # Build the injection script
    script = _build_injection_script(
        cfg=cfg,
        client_name=client_name,
        first_name=first_name,
        last_name=last_name,
        phone=client_phone,
        location=client_location,
        portrait_url=portrait_url,
        hero_url=hero_url,
        logo_url=logo_url,
        base_path=f"/template-preview/{template_id}/",
    )

    # Inject before </body>
    html = html.replace("</body>", f"{script}\n</body>")
    return html


def _build_injection_script(cfg, client_name, first_name, last_name,
                             phone, location, portrait_url, hero_url,
                             logo_url, base_path):
    """Build a <script> that customizes the React-rendered DOM."""
    original_name = cfg.get("original_name", "")
    original_first = cfg.get("original_first", "")
    original_last = cfg.get("original_last", "")
    original_location = cfg.get("original_location", "")
    original_whatsapp = cfg.get("original_whatsapp", "")
    portrait_file = cfg.get("portrait_file", "")
    hero_file = cfg.get("hero_file", "")
    hero_mobile_file = cfg.get("hero_mobile_file", "")
    monogram = cfg.get("monogram", "")

    # Build new monogram from client initials
    new_monogram = ""
    if monogram:
        name_parts = client_name.split()
        new_monogram = "".join(p[0].upper() for p in name_parts[:2]) if name_parts else ""

    # Placeholder portrait if not provided
    if not portrait_url:
        portrait_url = "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=800&fit=crop&crop=face"

    # Only replace hero if a custom one was provided
    replace_hero = bool(hero_url)

    return f"""<script>
(function() {{
  function customize() {{
    // ── Replace text content ──
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    
    textNodes.forEach(function(node) {{
      let t = node.textContent;
      if ('{original_first}' && t.toLowerCase().includes('{original_first}'.toLowerCase())) {{
        t = t.replace(new RegExp('{original_first}', 'ig'), '{first_name}');
      }}
      if ('{original_last}' && t.toLowerCase().includes('{original_last}'.toLowerCase())) {{
        t = t.replace(new RegExp('{original_last}', 'ig'), '{last_name}');
      }}
      if ('{original_location}' && t.includes('{original_location}')) {{
        t = t.replace('{original_location}', '{_js_escape(location or original_location)}');
      }}
      if ('{monogram}' && t.trim() === '{monogram}') {{
        t = '{new_monogram}';
      }}
      if (t !== node.textContent) node.textContent = t;
    }});

    // ── Replace images ──
    document.querySelectorAll('img').forEach(function(img) {{
      var src = img.getAttribute('src') || '';
      if ('{portrait_file}' && src.includes('{portrait_file}')) {{
        img.src = '{portrait_url}';
        img.style.objectFit = 'cover';
      }}
      if ({str(replace_hero).lower()} && '{hero_file}' && src.includes('{hero_file}')) {{
        img.src = '{hero_url}';
        img.style.objectFit = 'cover';
      }}
      if ({str(replace_hero).lower()} && '{hero_mobile_file or "___NONE___"}' !== '___NONE___' && src.includes('{hero_mobile_file or ""}')) {{
        img.src = '{hero_url}';
        img.style.objectFit = 'cover';
      }}
    }});

    // ── Replace WhatsApp links ──
    if ('{original_whatsapp}' && '{phone}') {{
      document.querySelectorAll('a[href*="wa.me"]').forEach(function(a) {{
        a.href = 'https://wa.me/{phone.replace("+","").strip()}';
      }});
    }}
  }}

  // Wait for React to render, then customize
  var attempts = 0;
  var interval = setInterval(function() {{
    attempts++;
    if (document.querySelector('#root') && document.querySelector('#root').children.length > 0) {{
      clearInterval(interval);
      setTimeout(customize, 500);
      // Also run after images lazy-load
      setTimeout(customize, 2000);
    }}
    if (attempts > 50) clearInterval(interval);
  }}, 200);
}})();
</script>"""


def _js_escape(s):
    """Escape string for safe JS injection."""
    return s.replace("'", "\\'").replace('"', '\\"').replace('\n', '\\n')


def generate_project_zip(template_id, client_data):
    """
    Generate a downloadable ZIP of the full React source project.
    Only replaces VISIBLE display text (titles, alt text, JSX content).
    Preserves all imports, file references, and component names intact.
    """
    cfg = TEMPLATE_CONFIG.get(template_id)
    if not cfg:
        return None

    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    source_dir = os.path.join(base_dir, cfg["source_dir"])

    if not os.path.exists(source_dir):
        return None

    client_name = client_data.get("company_name", "").strip()
    client_phone = client_data.get("phone", "").strip()
    client_location = client_data.get("location", "").strip()

    original_name = cfg["original_name"]
    original_first = cfg["original_first"]
    original_last = cfg["original_last"]
    original_location = cfg.get("original_location", "")
    original_whatsapp = cfg.get("original_whatsapp", "")

    # Directories/files to skip
    skip = {"node_modules", ".git", "dist", "__pycache__", ".env"}

    # Text file extensions
    text_exts = {".jsx", ".tsx", ".js", ".ts", ".css", ".html", ".json", ".md", ".txt", ".svg"}

    buf = io.BytesIO()
    slug = re.sub(r"[^a-z0-9]+", "-", client_name.lower()).strip("-") if client_name else template_id

    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(source_dir):
            dirs[:] = [d for d in dirs if d not in skip]

            for fname in files:
                fpath = os.path.join(root, fname)
                arcname = os.path.join(slug, os.path.relpath(fpath, source_dir))

                _, ext = os.path.splitext(fname)

                if ext.lower() in text_exts:
                    try:
                        with open(fpath, "r", encoding="utf-8") as f:
                            content = f.read()

                        if client_name:
                            content = _safe_replace_text(
                                content, original_name, original_first, original_last,
                                client_name, client_location, original_location,
                                client_phone, original_whatsapp, fname
                            )

                        # Replace <title> in HTML files
                        if fname == "index.html" and client_name:
                            content = re.sub(
                                r"<title>[^<]*</title>",
                                f"<title>{client_name}</title>",
                                content,
                            )

                        zf.writestr(arcname, content)
                    except (UnicodeDecodeError, PermissionError):
                        zf.write(fpath, arcname)
                else:
                    zf.write(fpath, arcname)

        # README with deploy instructions
        readme = f"""# {client_name} — Site Profissional

## Como rodar localmente
```bash
npm install
npm run dev
```

## Como fazer deploy (build de produção)
```bash
npm run build
```
O resultado estará na pasta `dist/`. Faça upload para Vercel, Netlify, etc.

## Deploy rápido (Vercel)
```bash
npm i -g vercel
vercel --prod
```

---
Gerado por The Spec-Lead Engine 🎯
"""
        zf.writestr(f"{slug}/README.md", readme)

    buf.seek(0)
    return buf, f"{slug}.zip"


def _safe_replace_text(content, original_name, original_first, original_last,
                        client_name, client_location, original_location,
                        client_phone, original_whatsapp, fname):
    """
    Replace display text line-by-line, skipping lines that are code-structural
    (imports, exports, component definitions, file references).
    """
    # Lines with these patterns should NOT be modified (they're code, not display)
    skip_patterns = [
        r'^\s*import\s',           # import statements
        r'^\s*export\s',           # export statements
        r'^\s*from\s',             # from ... import
        r'^\s*const\s+\w+\s*=',   # const declarations (component names)
        r'^\s*function\s+\w+',    # function declarations
        r'^\s*require\(',         # require calls
        r'src=\{',                # JSX src={variable} attributes
        r'className=',            # CSS class strings (could contain name fragments)
    ]

    # File types where we should NOT replace at all (config, not display)
    no_replace_files = {"package.json", "package-lock.json", "vite.config.js",
                         "tsconfig.json", "tailwind.config.js", "postcss.config.js",
                         ".eslintrc.js", ".prettierrc"}

    if fname in no_replace_files:
        return content

    # For CSS files, only replace in comments (not class names)
    if fname.endswith(".css"):
        return content

    lines = content.split('\n')
    result = []

    for line in lines:
        modified = line

        # Check if this line should be skipped
        should_skip = any(re.search(pat, line) for pat in skip_patterns)

        if not should_skip:
            # Safe to replace display text on this line
            # Replace full name first (most specific)
            modified = modified.replace(original_name, client_name)

            # Replace first/last name ONLY in display contexts
            # (text between > and <, or in alt="..." etc.)
            modified = _replace_in_display_text(modified, original_first, client_name.split()[0] if client_name else "")
            if original_last and len(client_name.split()) > 1:
                last = " ".join(client_name.split()[1:])
                modified = _replace_in_display_text(modified, original_last, last)

            # Replace location (safe - doesn't appear in filenames)
            if client_location and original_location:
                modified = modified.replace(original_location, client_location)

        # WhatsApp is always safe to replace (it's a phone number)
        if client_phone and original_whatsapp:
            clean_phone = client_phone.replace("+", "").replace("-", "").replace(" ", "")
            modified = modified.replace(original_whatsapp, clean_phone)

        result.append(modified)

    return '\n'.join(result)


def _replace_in_display_text(line, old, new):
    """
    Replace 'old' with 'new' only when it appears as standalone display text,
    NOT inside file paths, imports, or variable names.
    """
    if not old or not new or old not in line:
        return line

    # Don't replace if it's inside a file path (has extension after it)
    if re.search(rf'{re.escape(old)}[A-Za-z]*\.\w{{2,4}}', line):
        return line

    # Don't replace if it's part of a camelCase/PascalCase identifier
    # e.g., "AboutPaloma", "palomaFoto"
    if re.search(rf'[a-z]{re.escape(old)}|{re.escape(old)}[A-Z]', line):
        return line

    # Safe to replace
    return line.replace(old, new)


# ── Legacy functions for backward compatibility ──────────────────────────────

def generate_preview_html(template_id, company_name, logo_url="", hero_image_url="", primary_color="#6c5ce7"):
    """Legacy: generate preview HTML with variable injection (for old templates)."""
    return generate_customized_preview(template_id, {
        "company_name": company_name,
        "logo_url": logo_url,
        "hero_url": hero_image_url,
    })


def generate_demo(template_id, lead_id, company_name, logo_url="", hero_image_url="", primary_color="#6c5ce7"):
    """Generate a static demo page and return its URL path."""
    html = generate_preview_html(template_id, company_name, logo_url, hero_image_url, primary_color)
    if not html:
        return None

    slug = re.sub(r"[^a-z0-9]+", "-", company_name.lower()).strip("-")
    slug = f"{slug}-{lead_id}"

    demo_dir = os.path.join(DEMO_DIR, slug)
    os.makedirs(demo_dir, exist_ok=True)

    tpl_dir = os.path.join(TEMPLATES_DIR, template_id)
    for item in os.listdir(tpl_dir):
        if item in ("index.html", "style.css", "meta.json"):
            continue
        src = os.path.join(tpl_dir, item)
        dst = os.path.join(demo_dir, item)
        if os.path.isfile(src):
            shutil.copy2(src, dst)
        elif os.path.isdir(src):
            if os.path.exists(dst):
                shutil.rmtree(dst)
            shutil.copytree(src, dst)

    with open(os.path.join(demo_dir, "index.html"), "w") as f:
        f.write(html)

    return f"/demo/{slug}/index.html"
