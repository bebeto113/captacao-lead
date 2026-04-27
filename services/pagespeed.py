"""
The Spec-Lead Engine — Google PageSpeed Insights API v5
Gratuita: 25.000 requests/dia | 400 req/100s
"""
import requests
import config

ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"


def analyze(url, strategy="mobile"):
    """
    Analyze a URL with Google PageSpeed Insights.
    Returns dict with scores and metrics, or error info.
    """
    if not url.startswith("http"):
        url = "https://" + url

    params = {
        "url": url,
        "strategy": strategy,
        "category": ["performance", "seo", "accessibility"],
    }
    if config.PAGESPEED_API_KEY:
        params["key"] = config.PAGESPEED_API_KEY

    try:
        resp = requests.get(ENDPOINT, params=params, timeout=60)
        if resp.status_code == 429:
            return {"error": "Rate limit exceeded. Aguarde um momento."}
        if resp.status_code != 200:
            return {"error": f"API retornou status {resp.status_code}"}

        data = resp.json()
        categories = data.get("lighthouseResult", {}).get("categories", {})
        audits = data.get("lighthouseResult", {}).get("audits", {})

        def score(cat):
            c = categories.get(cat, {})
            s = c.get("score")
            return int(s * 100) if s is not None else None

        fcp = audits.get("first-contentful-paint", {}).get("numericValue")
        lcp = audits.get("largest-contentful-paint", {}).get("numericValue")
        cls_val = audits.get("cumulative-layout-shift", {}).get("numericValue")
        si = audits.get("speed-index", {}).get("numericValue")

        mobile_score = score("performance")

        return {
            "mobile_score": mobile_score,
            "seo_score": score("seo"),
            "accessibility_score": score("accessibility"),
            "fcp_ms": round(fcp, 1) if fcp else None,
            "lcp_ms": round(lcp, 1) if lcp else None,
            "cls": round(cls_val, 4) if cls_val is not None else None,
            "speed_index": round(si, 1) if si else None,
            "grade": _grade(mobile_score),
        }
    except requests.exceptions.Timeout:
        return {"error": "Timeout — o site demorou muito para responder."}
    except Exception as e:
        return {"error": str(e)}


def _grade(score):
    if score is None:
        return "unknown"
    if score < 50:
        return "critical"
    if score < 90:
        return "warning"
    return "good"
