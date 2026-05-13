import requests
from bs4 import BeautifulSoup
import html2text
import logging

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

class Distiller:
    """
    Module 1: The Distiller
    Responsible for fetching HTML, removing noise (scripts, styles, navs),
    and converting the semantic core into clean Markdown for LLM ingestion.
    """
    def __init__(self):
        self.h2t = html2text.HTML2Text()
        self.h2t.ignore_links = False
        self.h2t.ignore_images = True # We only want semantic text for the graph
        self.h2t.ignore_emphasis = False
        self.h2t.body_width = 0 # Don't wrap lines

    def fetch_url(self, url: str) -> str:
        try:
            # Standard UA to bypass basic bot protection
            headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
            response = requests.get(url, headers=headers, timeout=10)
            response.raise_for_status()
            return response.text
        except requests.exceptions.RequestException as e:
            logging.error(f"Failed to fetch {url}: {e}")
            return ""

    def clean_html(self, html_content: str) -> str:
        if not html_content:
            return ""
            
        soup = BeautifulSoup(html_content, 'html.parser')
        
        # Remove noisy tags as specified in the roadmap
        for element in soup(["script", "style", "nav", "footer", "header", "aside", "noscript", "svg", "iframe"]):
            element.decompose()
            
        # Prioritize main content areas if they exist
        main_content = soup.find('main') or soup.find('article') or soup.find(id='content') or soup.body
        
        if main_content:
            return str(main_content)
        return str(soup)

    def to_markdown(self, html_content: str) -> str:
        clean_html = self.clean_html(html_content)
        if not clean_html:
            return ""
        return self.h2t.handle(clean_html)

    def process_url(self, url: str) -> str:
        logging.info(f"Distilling: {url}")
        html = self.fetch_url(url)
        return self.to_markdown(html)

if __name__ == "__main__":
    import sys
    url = sys.argv[1] if len(sys.argv) > 1 else "https://example.com"
    d = Distiller()
    result = d.process_url(url)
    print("--- EXTRACTED CORE ---")
    print(result)
