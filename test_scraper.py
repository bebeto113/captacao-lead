from playwright.sync_api import sync_playwright
import time

def test():
    with sync_playwright() as p:
        browser = p.firefox.launch(headless=True)
        page = browser.new_page()
        page.goto('https://html.duckduckgo.com/html/?q=site:instagram.com+"dentista"+"campinas"')
        time.sleep(2)
        results = page.locator('.result')
        print("Found results:", results.count())
        for i in range(min(3, results.count())):
            el = results.nth(i)
            print("Item", i, "HTML:", el.inner_text()[:100])
        browser.close()

test()
