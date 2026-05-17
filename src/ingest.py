import argparse
import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urlparse
from distiller import Distiller
import logging

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def extract_urls_from_sitemap(sitemap_url: str) -> list:
    """Attempts to extract URLs from an XML sitemap."""
    try:
        headers = {'User-Agent': 'Mozilla/5.0'}
        response = requests.get(sitemap_url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'xml')
        urls = [loc.text for loc in soup.find_all('loc')]
        return urls
    except Exception as e:
        logging.error(f"Failed to process sitemap {sitemap_url}: {e}")
        return []

def filter_authoritative_pages(urls: list, limit: int = 10) -> list:
    """
    Heuristics to find 'authoritative' pages like About, Services, Products.
    """
    prioritized = []
    others = []
    
    # Simple heuristic keywords for authoritative pages
    keywords = ['about', 'service', 'product', 'solution', 'pricing', 'contact', 'team', 'faq']
    
    for url in urls:
        path = urlparse(url).path.lower()
        if path == '/' or path == '':
            prioritized.insert(0, url) # Home page is usually most authoritative
            continue
            
        is_priority = False
        for kw in keywords:
            if kw in path:
                prioritized.append(url)
                is_priority = True
                break
                
        if not is_priority:
            others.append(url)
            
    # Combine and limit
    final_list = (prioritized + others)[:limit]
    return final_list

def main():
    parser = argparse.ArgumentParser(description="Day 1 Sprint: The Ingestion Pipeline CLI")
    parser.add_argument("url", help="The target URL or Sitemap URL to ingest")
    parser.add_argument("--limit", type=int, default=10, help="Number of pages to ingest")
    parser.add_argument("--output", default="raw_ingestion", help="Output directory")
    parser.add_argument(
        "--headless",
        action="store_true",
        default=False,
        help="Force Level 2 headless Playwright scraping (required for React/Next.js/Vue sites)",
    )

    args = parser.parse_args()
    
    # 1. Ensure output dir exists
    os.makedirs(args.output, exist_ok=True)
    
    # 2. Determine target URLs
    urls_to_process = []
    if args.url.endswith('.xml'):
        logging.info(f"Processing as sitemap: {args.url}")
        all_urls = extract_urls_from_sitemap(args.url)
        urls_to_process = filter_authoritative_pages(all_urls, args.limit)
    else:
        # Just a single URL or try to guess sitemap
        logging.info(f"Target URL: {args.url}")
        parsed = urlparse(args.url)
        sitemap_guess = f"{parsed.scheme}://{parsed.netloc}/sitemap.xml"
        logging.info(f"Attempting to find sitemap at: {sitemap_guess}")
        
        all_urls = extract_urls_from_sitemap(sitemap_guess)
        if all_urls:
            urls_to_process = filter_authoritative_pages(all_urls, args.limit)
        else:
            logging.info("No sitemap found, defaulting to single URL.")
            urls_to_process = [args.url]
            
    if not urls_to_process:
        logging.error("No URLs found to process.")
        return
        
    logging.info(f"Identified {len(urls_to_process)} authoritative pages for ingestion.")
    
    # 3. Process via Distiller (Level 1 auto-escalates to Level 2 if needed)
    if args.headless:
        logging.info("[Mode] Force Level 2: Headless Playwright enabled.")
    distiller = Distiller(force_headless=args.headless)
    for idx, target_url in enumerate(urls_to_process):
        logging.info(f"[{idx+1}/{len(urls_to_process)}] Processing: {target_url}")
        markdown_content = distiller.process_url(target_url)
        
        if markdown_content:
            # Create a safe filename
            parsed_url = urlparse(target_url)
            safe_name = parsed_url.path.strip('/').replace('/', '_')
            if not safe_name:
                safe_name = "index"
                
            file_path = os.path.join(args.output, f"{safe_name}.md")
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(f"# URL: {target_url}\n\n")
                f.write(markdown_content)
            logging.info(f"Saved extracted core to {file_path}")
        else:
            logging.warning(f"Failed to extract content from {target_url}")

if __name__ == "__main__":
    main()
