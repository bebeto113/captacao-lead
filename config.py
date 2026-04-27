"""
The Spec-Lead Engine — Configuration
"""
import os
from dotenv import load_dotenv

load_dotenv()

PAGESPEED_API_KEY = os.getenv("PAGESPEED_API_KEY", "")
SECRET_KEY = os.getenv("FLASK_SECRET_KEY", "spec-lead-engine-secret")
DEBUG = os.getenv("FLASK_DEBUG", "true").lower() == "true"
PORT = int(os.getenv("FLASK_PORT", "5001"))
DATABASE_PATH = os.path.join(os.path.dirname(__file__), "data", "spec_lead.db")

SCRAPER_MAX_RESULTS = 50
SCRAPER_DELAY_MIN = 2.0
SCRAPER_DELAY_MAX = 4.0
SCRAPER_USER_AGENTS = [
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
]

TEMPLATES_DIR = os.path.join(os.path.dirname(__file__), "static", "templates")
DEMO_DIR = os.path.join(os.path.dirname(__file__), "demo")
