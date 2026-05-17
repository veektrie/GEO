import requests
from bs4 import BeautifulSoup
import html2text
import logging

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# ---------------------------------------------------------------------------
# Optional Playwright import — gracefully degrade if not installed
# ---------------------------------------------------------------------------
try:
    from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout
    PLAYWRIGHT_AVAILABLE = True
except ImportError:
    PLAYWRIGHT_AVAILABLE = False
    logging.warning(
        "Playwright not installed. Headless mode disabled. "
        "Run: pip install playwright && playwright install chromium"
    )

# ---------------------------------------------------------------------------
# Heuristic: if the fetched HTML looks like a JS-only shell, trigger headless
# ---------------------------------------------------------------------------
_JS_SHELL_SIGNALS = [
    "You need to enable JavaScript",
    "__NEXT_DATA__",          # Next.js app shell (no SSR)
    "window.__NUXT__",        # Nuxt.js
    "<div id=\"app\"></div>", # Vue SPA
    "<div id=\"root\"></div>",# React SPA
    "ng-version",             # Angular
    "enable JavaScript to run this app",
]

def _looks_like_js_shell(html: str) -> bool:
    """Return True if the HTML is a near-empty JS bundle that needs rendering."""
    if not html:
        return True
    html_lower = html[:4000]  # Only scan the head — fast
    return any(sig in html_lower for sig in _JS_SHELL_SIGNALS)


class Distiller:
    """
    Module 1: The Distiller — Dual-Mode Scraper
    ============================================
    Level 1 (Fast):   requests + BeautifulSoup — used for static / SSR pages.
    Level 2 (Headless): Playwright (invisible Chromium) — used when Level 1
                        detects a JS-rendered shell or when `force_headless=True`.

    After fetching, both paths run the same HTML cleaning and Markdown
    conversion pipeline so downstream code stays unchanged.
    """

    def __init__(self, force_headless: bool = False):
        """
        Args:
            force_headless: If True, always use the Playwright browser
                            regardless of content heuristics.
        """
        self.force_headless = force_headless
        self.h2t = html2text.HTML2Text()
        self.h2t.ignore_links = False
        self.h2t.ignore_images = True   # Semantic text only for the KG
        self.h2t.ignore_emphasis = False
        self.h2t.body_width = 0         # Don't wrap lines

    # ------------------------------------------------------------------
    # Level 1 — Fast HTTP fetch
    # ------------------------------------------------------------------
    def _fetch_static(self, url: str) -> str:
        """Standard requests fetch. Returns raw HTML or empty string on error."""
        try:
            headers = {
                "User-Agent": (
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                    "AppleWebKit/537.36 (KHTML, like Gecko) "
                    "Chrome/124.0.0.0 Safari/537.36"
                )
            }
            response = requests.get(url, headers=headers, timeout=15)
            response.raise_for_status()
            return response.text
        except requests.exceptions.RequestException as e:
            logging.error(f"[Level 1] Failed to fetch {url}: {e}")
            return ""

    # ------------------------------------------------------------------
    # Level 2 — Headless Playwright fetch
    # ------------------------------------------------------------------
    def _fetch_headless(self, url: str) -> str:
        """
        Launches an invisible Chromium browser, navigates to the URL,
        waits for the network to go idle (JS animations finish), and
        returns the fully-rendered page HTML.
        """
        if not PLAYWRIGHT_AVAILABLE:
            logging.error(
                "[Level 2] Playwright is not installed. "
                "Run: pip install playwright && playwright install chromium"
            )
            return ""

        logging.info(f"[Level 2] Launching headless Chromium for: {url}")
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(
                    headless=True,
                    args=["--no-sandbox", "--disable-dev-shm-usage"],
                )
                context = browser.new_context(
                    user_agent=(
                        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                        "AppleWebKit/537.36 (KHTML, like Gecko) "
                        "Chrome/124.0.0.0 Safari/537.36"
                    ),
                    viewport={"width": 1280, "height": 800},
                )
                page = context.new_page()

                # wait_until="networkidle" — waits until no network calls
                # for 500 ms, meaning JS has finished populating the DOM.
                page.goto(url, wait_until="networkidle", timeout=30_000)

                # Extra guard: wait for <body> to exist
                page.wait_for_selector("body", timeout=10_000)

                html = page.content()
                browser.close()
                return html

        except PlaywrightTimeout:
            logging.error(f"[Level 2] Timeout while rendering {url}")
            return ""
        except Exception as e:
            logging.error(f"[Level 2] Headless fetch error for {url}: {e}")
            return ""

    # ------------------------------------------------------------------
    # Shared HTML cleaning + Markdown conversion
    # ------------------------------------------------------------------
    def clean_html(self, html_content: str) -> str:
        if not html_content:
            return ""

        soup = BeautifulSoup(html_content, "html.parser")

        # Strip noisy structural tags
        for element in soup([
            "script", "style", "nav", "footer", "header",
            "aside", "noscript", "svg", "iframe",
        ]):
            element.decompose()

        # Prefer semantic content containers
        main_content = (
            soup.find("main")
            or soup.find("article")
            or soup.find(id="content")
            or soup.body
        )

        return str(main_content) if main_content else str(soup)

    def to_markdown(self, html_content: str) -> str:
        clean = self.clean_html(html_content)
        return self.h2t.handle(clean) if clean else ""

    # ------------------------------------------------------------------
    # Public entry-point
    # ------------------------------------------------------------------
    def fetch_url(self, url: str) -> str:
        """
        Smart fetch with automatic Level 1 → Level 2 escalation.

        Decision flow:
          1. If `force_headless=True`  → skip to Level 2 immediately.
          2. Otherwise try Level 1 (fast).
          3. If the result looks like a JS shell → escalate to Level 2.
          4. Return whatever we got (empty string on total failure).
        """
        if self.force_headless:
            return self._fetch_headless(url)

        html = self._fetch_static(url)

        if _looks_like_js_shell(html):
            logging.info(
                f"[Auto-escalate] JS shell detected for {url}. "
                "Switching to Level 2 headless render."
            )
            html = self._fetch_headless(url)

        return html

    def process_url(self, url: str) -> str:
        """Full pipeline: fetch → clean → Markdown."""
        logging.info(f"Distilling: {url}")
        html = self.fetch_url(url)
        return self.to_markdown(html)


# ---------------------------------------------------------------------------
# Quick CLI smoke test
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    import sys
    target = sys.argv[1] if len(sys.argv) > 1 else "https://example.com"
    headless = "--headless" in sys.argv

    d = Distiller(force_headless=headless)
    result = d.process_url(target)
    print("--- EXTRACTED CORE ---")
    print(result[:3000])  # Preview first 3000 chars
