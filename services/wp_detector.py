"""
The Spec-Lead Engine — WordPress Detector
Checks HTML source for WordPress indicators.
"""
import requests
from bs4 import BeautifulSoup

HEADERS = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
}

WP_SIGNALS = {
    "wp-content": "Diretório /wp-content/ encontrado",
    "wp-includes": "Diretório /wp-includes/ encontrado",
    "wp-json": "WordPress REST API detectada",
    "wp-emoji": "WordPress emoji script encontrado",
    "wordpress": "Referência ao WordPress no código",
}

ELEMENTOR_SIGNALS = ["elementor", "elementor-kit"]
WOOCOMMERCE_SIGNALS = ["woocommerce", "wc-block"]


def detect(url):
    """Detect if a website uses WordPress. Returns dict with results."""
    if not url.startswith("http"):
        url = "https://" + url

    signals = []
    extra_info = []

    try:
        resp = requests.get(url, headers=HEADERS, timeout=15, allow_redirects=True)
        html = resp.text.lower()
        soup = BeautifulSoup(resp.text, "html.parser")

        # Check meta generator tag
        gen = soup.find("meta", attrs={"name": "generator"})
        if gen and "wordpress" in (gen.get("content", "")).lower():
            signals.append("Meta generator tag: WordPress")

        # Check common WP paths in HTML
        for key, desc in WP_SIGNALS.items():
            if key in html:
                signals.append(desc)

        # Check for Elementor
        for sig in ELEMENTOR_SIGNALS:
            if sig in html:
                extra_info.append("Usa Elementor")
                break

        # Check for WooCommerce
        for sig in WOOCOMMERCE_SIGNALS:
            if sig in html:
                extra_info.append("Usa WooCommerce")
                break

        # Try /wp-admin/ endpoint
        try:
            admin_resp = requests.head(
                url.rstrip("/") + "/wp-admin/",
                headers=HEADERS,
                timeout=8,
                allow_redirects=True,
            )
            if admin_resp.status_code in (200, 302, 301):
                final = admin_resp.url if hasattr(admin_resp, "url") else ""
                if "wp-login" in final or "wp-admin" in final:
                    signals.append("/wp-admin/ redireciona para login WP")
        except Exception:
            pass

        is_wp = len(signals) > 0
        if len(signals) >= 3:
            confidence = "high"
        elif len(signals) >= 1:
            confidence = "medium"
        else:
            confidence = "low"

        return {
            "is_wordpress": is_wp,
            "confidence": confidence,
            "signals": signals,
            "extra": extra_info,
        }
    except Exception as e:
        return {
            "is_wordpress": False,
            "confidence": "unknown",
            "signals": [],
            "extra": [],
            "error": str(e),
        }
