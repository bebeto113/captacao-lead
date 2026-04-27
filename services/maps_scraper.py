"""
The Spec-Lead Engine — Google Maps Scraper (Playwright)
Scrapes business listings from Google Maps search results.
"""
import random
import time
import json
import re
from playwright.sync_api import sync_playwright
import config

# Global state for background scraping progress
_scrape_jobs = {}


def get_job_status(job_id):
    return _scrape_jobs.get(job_id, {"status": "not_found"})


def scrape_businesses(query, job_id=None, max_results=None, exclude_names=None):
    """
    Scrape Google Maps for businesses matching the query.
    query: e.g. "Arquitetos Campinas"
    Returns list of dicts with business info.
    """
    if max_results is None:
        max_results = config.SCRAPER_MAX_RESULTS

    if job_id:
        _scrape_jobs[job_id] = {
            "status": "running",
            "progress": 0,
            "total": 0,
            "message": "Iniciando busca...",
            "results": [],
        }

    results = []
    url = f"https://www.google.com/maps/search/{query.replace(' ', '+')}"
    ua = random.choice(config.SCRAPER_USER_AGENTS)

    try:
        with sync_playwright() as p:
            browser = p.firefox.launch(headless=True)
            ctx = browser.new_context(
                user_agent=ua,
                viewport={"width": 1280, "height": 900},
                locale="pt-BR",
            )
            page = ctx.new_page()

            if job_id:
                _scrape_jobs[job_id]["message"] = "Abrindo Google Maps..."

            page.goto(url, wait_until="domcontentloaded", timeout=30000)
            time.sleep(3)

            # Accept cookies if prompted
            try:
                accept_btn = page.locator('button:has-text("Aceitar"), button:has-text("Accept")')
                if accept_btn.count() > 0:
                    accept_btn.first.click()
                    time.sleep(1)
            except Exception:
                pass

            # Wait for results feed
            feed_selector = 'div[role="feed"]'
            try:
                page.wait_for_selector(feed_selector, timeout=10000)
            except Exception:
                # Try alternative selector
                feed_selector = 'div[role="main"]'
                page.wait_for_selector(feed_selector, timeout=10000)

            if job_id:
                _scrape_jobs[job_id]["message"] = "Carregando resultados..."

            # Scroll to load more results
            feed = page.locator(feed_selector).first
            prev_count = 0
            scroll_attempts = 0
            max_scroll = 15

            def get_new_count():
                try:
                    labels = page.evaluate("""() => {
                        return Array.from(document.querySelectorAll('div[role="feed"] > div > div > a[href*="/maps/place/"]')).map(a => a.getAttribute('aria-label') || '');
                    }""")
                    if not exclude_names:
                        return len(labels)
                    return sum(1 for label in labels if label.strip() not in exclude_names)
                except:
                    return items.count()

            while scroll_attempts < max_scroll:
                feed.evaluate("el => el.scrollTop = el.scrollHeight")
                time.sleep(random.uniform(1.5, 3.0))

                items = page.locator('div[role="feed"] > div > div > a[href*="/maps/place/"]')
                current_count = items.count()
                new_count = get_new_count()

                if job_id:
                    _scrape_jobs[job_id]["message"] = f"Achei {new_count} perfis NOVOS (ignorando os velhos)..."
                    _scrape_jobs[job_id]["total"] = max_results

                if new_count >= max_results or current_count == prev_count:
                    break

                prev_count = current_count
                scroll_attempts += 1

            # Extract data from each result card
            items = page.locator('div[role="feed"] > div > div > a[href*="/maps/place/"]')
            total_items = items.count()

            if job_id:
                _scrape_jobs[job_id]["message"] = f"Extraindo dados de {total_items} negócios encontrados..."

            for i in range(total_items):
                if len(results) >= max_results:
                    break
                    
                try:
                    item = items.nth(i)
                    aria = item.get_attribute("aria-label") or ""
                    biz_name = aria.strip()
                    
                    if exclude_names and biz_name in exclude_names:
                        continue
                        
                    href = item.get_attribute("href") or ""

                    # Click to open details panel
                    item.click()
                    time.sleep(random.uniform(config.SCRAPER_DELAY_MIN, config.SCRAPER_DELAY_MAX))

                    biz = {
                        "name": aria.strip(),
                        "address": "",
                        "phone": "",
                        "website": "",
                        "category": "",
                        "google_rating": None,
                        "review_count": None,
                        "maps_url": href,
                    }

                    # Extract from detail panel
                    try:
                        # Rating
                        rating_el = page.locator('div.fontDisplayLarge').first
                        if rating_el.count() > 0:
                            txt = rating_el.inner_text()
                            try:
                                biz["google_rating"] = float(txt.replace(",", "."))
                            except ValueError:
                                pass

                        # Review count
                        review_el = page.locator('span[aria-label*="avaliações"], span[aria-label*="reviews"]').first
                        if review_el.count() > 0:
                            r_text = review_el.get_attribute("aria-label") or ""
                            nums = re.findall(r"[\d.]+", r_text.replace(".", ""))
                            if nums:
                                try:
                                    biz["review_count"] = int(nums[0])
                                except ValueError:
                                    pass

                        # Category
                        cat_el = page.locator('button[jsaction*="category"]').first
                        if cat_el.count() > 0:
                            biz["category"] = cat_el.inner_text().strip()

                        # Address — look for data-item-id="address"
                        addr_el = page.locator('button[data-item-id="address"] div.fontBodyMedium')
                        if addr_el.count() > 0:
                            biz["address"] = addr_el.first.inner_text().strip()

                        # Phone
                        phone_el = page.locator('button[data-item-id*="phone"] div.fontBodyMedium')
                        if phone_el.count() > 0:
                            biz["phone"] = phone_el.first.inner_text().strip()

                        # Website
                        web_el = page.locator('a[data-item-id="authority"]')
                        if web_el.count() > 0:
                            biz["website"] = web_el.first.get_attribute("href") or ""
                        else:
                            web_el2 = page.locator('button[data-item-id="authority"] div.fontBodyMedium')
                            if web_el2.count() > 0:
                                biz["website"] = web_el2.first.inner_text().strip()

                    except Exception:
                        pass

                    results.append(biz)

                    if job_id:
                        _scrape_jobs[job_id]["progress"] = len(results)
                        _scrape_jobs[job_id]["message"] = f"Novo perfil extraído ({len(results)}/{max_results}): {biz['name']}"
                        _scrape_jobs[job_id]["results"] = results.copy()

                except Exception as e:
                    if job_id:
                        _scrape_jobs[job_id]["message"] = f"Erro no item: {str(e)[:50]}"
                    continue

            browser.close()

    except Exception as e:
        if job_id:
            _scrape_jobs[job_id]["status"] = "error"
            _scrape_jobs[job_id]["message"] = f"Erro: {str(e)[:100]}"
        return results

    if job_id:
        _scrape_jobs[job_id]["status"] = "done"
        _scrape_jobs[job_id]["message"] = f"Concluído! {len(results)} negócios encontrados."
        _scrape_jobs[job_id]["results"] = results

    return results
