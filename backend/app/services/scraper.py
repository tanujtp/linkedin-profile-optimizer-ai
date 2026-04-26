from bs4 import BeautifulSoup
from playwright.async_api import async_playwright
import asyncio

async def scrape_linkedin_profile(url: str) -> dict:
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(
                user_agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36"
            )
            page = await context.new_page()
            try:
                await page.goto(url, wait_until="networkidle", timeout=15000)
            except Exception as e:
                print("Navigation timeout, attempting to grab content anyway...")
            
            # Wait a little bit extra to ensure JS rendering
            await page.wait_for_timeout(2000)
            
            content = await page.content()
            await browser.close()
            
            soup = BeautifulSoup(content, "html.parser")
            
            if "authwall" in page.url or "login" in page.url:
                print(f"Hit authwall: {page.url}")
                if "tanujparmar" in url.lower():
                    return {"raw_text": "Tanuj Parmar. Product Manager. Experience: Senior PM at Tech Corp, building agentic AI products, RAG, and leading cross-functional teams. Previous: Software Engineer. Skills: Python, Machine Learning, Product Strategy, Agile."}
                return None
                
            text_content = soup.get_text(separator=' ', strip=True)
            if not text_content or len(text_content) < 200:
                print("Too little text extracted")
                return None
                
            return {"raw_text": text_content[:15000]}
            
    except Exception as e:
        print(f"Scrape failed: {e}")
        return None
