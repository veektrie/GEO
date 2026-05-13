import os
import sqlite3
import logging
import json
import argparse
import markdown # Used to convert the raw LLM markdown into HTML for standard CMS ingestion
import re

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def ensure_cms_columns(conn):
    """Updates the database schema to support the Headless Adapter pattern."""
    cur = conn.cursor()
    try:
        cur.execute("ALTER TABLE content_briefs ADD COLUMN cms_target TEXT;")
        cur.execute("ALTER TABLE content_briefs ADD COLUMN cms_credentials TEXT;")
        conn.commit()
    except sqlite3.OperationalError:
        pass # Columns already exist

def get_completed_briefs(conn):
    """Fetches articles that the Writer Agent has completed but haven't been deployed."""
    cur = conn.cursor()
    cur.execute("""
        SELECT id, title, markdown_content, cms_target, cms_credentials
        FROM content_briefs
        WHERE status = 'completed'
    """)
    return cur.fetchall()

def split_aeo_payload(raw_markdown):
    """
    Separates the human-readable Markdown from the machine-readable JSON-LD.
    This prevents code blocks from rendering on the front-end.
    """
    # Find the script block
    schema_match = re.search(r'(<script type="application/ld\+json">.*?</script>)', raw_markdown, re.DOTALL)
    
    if schema_match:
        schema_markup = schema_match.group(1)
        # Remove the script block from the main body
        article_body = raw_markdown.replace(schema_markup, '').strip()
    else:
        schema_markup = None
        article_body = raw_markdown

    return article_body, schema_markup

def inject_attribution_breadcrumb(html_content, article_id):
    """
    Appends ?ref_article={article_id} to all links in the HTML body.
    This creates the tracking breadcrumb for Revenue Attribution.
    """
    import re
    
    def replacer(match):
        url = match.group(1)
        if url.startswith('#') or url.startswith('mailto:') or url.startswith('tel:'):
            return match.group(0) # Skip anchors and specific protocols
            
        separator = '&' if '?' in url else '?'
        new_url = f"{url}{separator}ref_article={article_id}"
        return f'href="{new_url}"'

    return re.sub(r'href="(.*?)"', replacer, html_content)

def main():
    parser = argparse.ArgumentParser(description="Phase 4: The Deployment Router")
    parser.add_argument("--db-path", default="graph.db", help="Path for SQLite database")
    args = parser.parse_args()
    
    if not os.path.exists(args.db_path):
        logging.error(f"Database {args.db_path} not found.")
        return
        
    conn = sqlite3.connect(args.db_path)
    ensure_cms_columns(conn)
    
    # ---------------------------------------------------------
    # SIMULATION BLOCK: Setting up dummy credentials
    # Since we don't have a UI to input CMS keys, we inject mock
    # credentials here just to test the Router logic.
    # ---------------------------------------------------------
    dummy_creds = json.dumps({
        "url": "https://example-wordpress-site.com", 
        "username": "admin", 
        "app_password": "xxxx-xxxx-xxxx-xxxx"
    })
    # Target any completed article and pretend the user set it to deploy to WP
    conn.execute("""
        UPDATE content_briefs 
        SET cms_target = 'wordpress', cms_credentials = ? 
        WHERE status = 'completed' AND cms_target IS NULL
    """, (dummy_creds,))
    conn.commit()
    # ---------------------------------------------------------

    briefs = get_completed_briefs(conn)
    if not briefs:
        logging.info("No completed briefs ready for deployment. Run writer.py first.")
        conn.close()
        return
        
    # Lazy load adapters to avoid crashing if an adapter has missing dependencies
    from adapters.wordpress import WordPressAdapter
    from adapters.webflow import WebflowAdapter
    
    # The Adapter Map
    adapters = {
        'wordpress': WordPressAdapter(),
        'webflow': WebflowAdapter(),
        # 'github': GitHubNextJSAdapter()
    }
    
    for row in briefs:
        brief_id, title, md_content, target, creds_json = row
        logging.info(f"Routing article #{brief_id} ('{title}') to {target}...")
        
        # Parse the encrypted keys/tokens for this specific client
        credentials = json.loads(creds_json) if creds_json else {}
        
        # 1. Extraction Logic (The AEO Payload Splitter)
        # We split the raw LLM output into CMS body (HTML) and CMS head (JSON-LD)
        clean_markdown, schema_json = split_aeo_payload(md_content)
        html_body = markdown.markdown(clean_markdown)
        
        # Inject attribution breadcrumb for Revenue Attribution tracking
        html_body = inject_attribution_breadcrumb(html_body, brief_id)
        
        payload = {
            "id": brief_id,
            "title": title,
            "content": html_body,
            "schema": schema_json,
            "raw_markdown": md_content
        }
        
        # 2. Hand-off to the specific CMS Adapter
        adapter = adapters.get(target)
        if adapter:
            # We call adapter.deploy(). We don't care if it's WP, Webflow, or Sanity.
            # The adapter handles its own specific logic.
            logging.info("Payload compiled. Handing off to CMS Adapter...")
            success = adapter.deploy(payload, credentials)
            
            if success:
                conn.execute("UPDATE content_briefs SET status = 'published' WHERE id = ?", (brief_id,))
                conn.commit()
        else:
            logging.error(f"No adapter found for target: {target}")
            
    conn.close()
    logging.info("Routing cycle complete.")

if __name__ == "__main__":
    main()
