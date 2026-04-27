import sqlite3
import sys
sys.path.append("/home/bebeto/Projetos/FerramentasProprias/captacao-lead")
from services import maps_scraper, insta_scraper
from database import get_db

def test():
    db = get_db()
    existing_names = set(row[0] for row in db.execute("SELECT name FROM leads").fetchall())
    db.close()
    print(f"Total existing names in DB: {len(existing_names)}")
    
    print("Testing Insta Scraper (DuckDuckGo)...")
    res1 = insta_scraper.scrape_instagram("pediatra", "campinas", max_results=3, exclude_names=existing_names)
    print(f"Insta results: {len(res1)}")
    if res1: print("Example:", res1[0]["name"])

    print("Testing Maps Scraper...")
    res2 = maps_scraper.scrape_businesses("pediatra campinas", max_results=3, exclude_names=existing_names)
    print(f"Maps results: {len(res2)}")
    if res2: print("Example:", res2[0]["name"])

if __name__ == "__main__":
    test()
