import random
import time
import re
from playwright.sync_api import sync_playwright
import config
from urllib.parse import urlparse

# Global state for background scraping progress
_scrape_jobs = {}

def get_job_status(job_id):
    return _scrape_jobs.get(job_id, {"status": "not_found"})

def scrape_instagram(niche, city, job_id=None, max_results=None, exclude_urls=None):
    """Scrape Instagram profiles via DuckDuckGo.
    
    exclude_urls: set of Instagram profile URLs already in the database.
                  Profiles matching these URLs are silently skipped and
                  do NOT count toward max_results, so re-running the same
                  query keeps delivering genuinely new profiles.
    """
    if max_results is None:
        max_results = 30
    if exclude_urls is None:
        exclude_urls = set()

    if job_id:
        _scrape_jobs[job_id] = {
            "status": "running",
            "progress": 0,
            "total": max_results,
            "message": "Iniciando busca por perfis do Instagram...",
            "results": [],
            "skipped": 0,
        }

    results = []
    skipped_count = 0
    
    query = f'site:instagram.com "{niche}" "{city}"'
    url = f"https://html.duckduckgo.com/html/?q={query.replace(' ', '+')}"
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
                _scrape_jobs[job_id]["message"] = "Buscando no DuckDuckGo..."

            page.goto(url, wait_until="domcontentloaded", timeout=30000)
            time.sleep(3)

            seen_urls = set()
            pages_scraped = 0
            max_pages = 15  # More pages to find new profiles
            empty_pages = 0  # Track consecutive pages with 0 new results
            
            while len(results) < max_results and pages_scraped < max_pages:
                pages_scraped += 1
                new_on_this_page = 0
                
                if job_id:
                    _scrape_jobs[job_id]["message"] = f"Analisando página {pages_scraped}... ({len(results)} novos, {skipped_count} já capturados)"
                
                search_results = page.locator('.result')
                count = search_results.count()
                
                if count == 0:
                    break

                for i in range(count):
                    if len(results) >= max_results:
                        break
                        
                    try:
                        el = search_results.nth(i)
                        
                        link_el = el.locator('a.result__url').first
                        if link_el.count() == 0:
                            link_el = el.locator('a').first
                            if link_el.count() == 0: continue
                            
                        href = link_el.get_attribute('href')
                        if not href or 'instagram.com' not in href:
                            continue
                            
                        # Extract actual URL from DDG redirect
                        if 'uddg=' in href:
                            import urllib.parse
                            qs = urllib.parse.parse_qs(urllib.parse.urlparse(href).query)
                            href = qs.get('uddg', [href])[0]
                            
                        if '/p/' in href or '/reel/' in href or '/explore/' in href or '/tags/' in href:
                            continue
                            
                        parsed_url = urlparse(href)
                        path_parts = [p for p in parsed_url.path.split('/') if p]
                        
                        if not path_parts:
                            continue
                            
                        username = path_parts[0]
                        clean_url = f"https://www.instagram.com/{username}/"
                        
                        # Skip if already seen in THIS scrape session
                        if clean_url in seen_urls:
                            continue
                        seen_urls.add(clean_url)
                        
                        # Skip if already captured in database — but DON'T stop,
                        # keep looking for NEW profiles on next pages
                        if clean_url in exclude_urls:
                            skipped_count += 1
                            if job_id:
                                _scrape_jobs[job_id]["skipped"] = skipped_count
                                _scrape_jobs[job_id]["message"] = f"@{username} já capturado, pulando... ({len(results)} novos)"
                            continue
                        
                        title_el = el.locator('h2.result__title').first
                        title = title_el.inner_text() if title_el.count() > 0 else username
                        title = title.split('(@')[0].split('- Instagram')[0].strip()
                        
                        desc_el = el.locator('a.result__snippet').first
                        desc = desc_el.inner_text() if desc_el.count() > 0 else ""
                        
                        followers = None
                        match = re.search(r'([\d.,kKmM]+)\s*(?:Followers|seguidores)', desc, re.IGNORECASE)
                        if match:
                            followers = match.group(1).lower()
                            
                        biz = {
                            "name": title,
                            "category": "Instagram Profile",
                            "website": clean_url,
                            "address": city,
                            "notes": f"Username: @{username}\nBio snippet: {desc[:100]}...\nFollowers: {followers or '?'}"
                        }
                        
                        results.append(biz)
                        new_on_this_page += 1
                        
                        if job_id:
                            _scrape_jobs[job_id]["progress"] = len(results)
                            _scrape_jobs[job_id]["total"] = max_results
                            _scrape_jobs[job_id]["message"] = f"Novo perfil: @{username} ({len(results)}/{max_results})"
                            _scrape_jobs[job_id]["results"] = results.copy()
                            
                    except Exception:
                        continue
                
                # Track empty pages — if 3 consecutive pages had 0 new results, stop
                if new_on_this_page == 0:
                    empty_pages += 1
                    if empty_pages >= 3:
                        if job_id:
                            _scrape_jobs[job_id]["message"] = f"Sem novos perfis há {empty_pages} páginas. Encerrando."
                        break
                else:
                    empty_pages = 0
                        
                if len(results) < max_results:
                    try:
                        next_btn = page.locator('input[type="submit"][value="Next"]')
                        if next_btn.count() > 0:
                            next_btn.first.click()
                            time.sleep(random.uniform(2.0, 4.0))
                        else:
                            break
                    except Exception:
                        break

            browser.close()

    except Exception as e:
        if job_id:
            _scrape_jobs[job_id]["status"] = "error"
            _scrape_jobs[job_id]["message"] = f"Erro: {str(e)[:100]}"
        return results

    if job_id:
        _scrape_jobs[job_id]["status"] = "done"
        msg = f"Concluído! {len(results)} novos perfis encontrados."
        if skipped_count > 0:
            msg += f" ({skipped_count} já capturados anteriormente foram pulados.)"
        _scrape_jobs[job_id]["message"] = msg
        _scrape_jobs[job_id]["results"] = results

    return results
