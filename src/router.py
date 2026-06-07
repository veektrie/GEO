import os
import logging
import json
import argparse
import markdown  # Used to convert the raw LLM markdown into HTML for standard CMS ingestion
import re
from sqlalchemy import create_engine, text

# Admin instrumentation — fire-and-forget, safe to import-fail
try:
    from admin_logger import log_deployment, log_activity
    _ADMIN_LOGGING = True
except ImportError:
    _ADMIN_LOGGING = False
    def log_deployment(*a, **kw): pass
    def log_activity(*a, **kw): pass

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def ensure_cms_columns(engine):
    """Updates the database schema to support the Headless Adapter pattern."""
    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE content_briefs ADD COLUMN cms_target TEXT;"))
            conn.execute(text("ALTER TABLE content_briefs ADD COLUMN cms_credentials TEXT;"))
        except Exception:
            pass # Columns already exist

def get_completed_briefs(engine, project_id=None):
    """Fetches articles that the Writer Agent has completed but haven't been deployed."""
    with engine.begin() as conn:
        if project_id:
            result = conn.execute(text("""
                SELECT b.id, b.title, b.markdown_content, 
                       COALESCE(p.cms_type, b.cms_target) as cms_target, 
                       p.site_url, p.cms_token, b.cms_credentials, b.project_id
                FROM content_briefs b
                LEFT JOIN projects p ON b.project_id = p.id
                WHERE (b.status = 'approved' OR b.status = 'published' OR (b.status = 'completed' AND b.cms_target IS NOT NULL))
                  AND b.project_id = :p
            """), {"p": project_id})
        else:
            result = conn.execute(text("""
                SELECT b.id, b.title, b.markdown_content, 
                       COALESCE(p.cms_type, b.cms_target) as cms_target, 
                       p.site_url, p.cms_token, b.cms_credentials, b.project_id
                FROM content_briefs b
                LEFT JOIN projects p ON b.project_id = p.id
                WHERE b.status = 'approved' OR b.status = 'published' OR (b.status = 'completed' AND b.cms_target IS NOT NULL)
            """))
        
        parsed_results = []
        for row in result.fetchall():
            # If the user settings exist, construct the credentials manually in Python
            if row.site_url or row.cms_token:
                creds = json.dumps({"url": row.site_url, "app_password": row.cms_token, "token": row.cms_token})
            else:
                creds = row.cms_credentials
                
            parsed_results.append((
                row.id,
                row.title,
                row.markdown_content,
                row.cms_target,
                creds,
                row.project_id
            ))
            
        return parsed_results

def split_aeo_payload(raw_markdown):
    """
    Separates human-readable Markdown from machine-readable JSON-LD schema blocks.
    Updated to extract ALL script blocks (FAQPage + Article Entity Schema).
    Prevents raw code from rendering on the front-end and concatenates both
    schema blocks so CMS adapters receive the full structured markup.
    """
    schema_matches = re.findall(
        r'<script type="application/ld\+json">.*?</script>',
        raw_markdown,
        re.DOTALL
    )

    if schema_matches:
        # Concatenate all schema blocks (FAQPage first, then Article Entity)
        schema_markup = "\n".join(schema_matches)
        # Remove every schema block from the article body
        article_body = raw_markdown
        for block in schema_matches:
            article_body = article_body.replace(block, '')
        article_body = article_body.strip()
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
        
    engine = create_engine(f"sqlite:///{args.db_path}")
    from sqlalchemy import event
    @event.listens_for(engine, "connect")
    def set_sqlite_pragma(dbapi_connection, connection_record):
        cursor = dbapi_connection.cursor()
        try:
            cursor.execute("PRAGMA journal_mode=WAL;")
        except Exception:
            pass
        cursor.close()
    ensure_cms_columns(engine)
    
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
    with engine.begin() as conn:
        conn.execute(text("""
            UPDATE content_briefs 
            SET cms_target = 'wordpress', cms_credentials = :creds
            WHERE status = 'completed' AND cms_target IS NULL
        """), {"creds": dummy_creds})
    # ---------------------------------------------------------

    briefs = get_completed_briefs(engine)
    if not briefs:
        logging.info("No completed briefs ready for deployment. Run writer.py first.")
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
        brief_id, title, md_content, target, creds_json, project_id = row
        logging.info(f"Routing article #{brief_id} ('{title}') to {target}...")
        log_activity(
            "DEPLOY",
            f"Routing ‘{title}’ → {target or 'unknown'}...",
            project_id=project_id,
            payload={"brief_id": brief_id, "adapter": target}
        )
        
        # Parse the encrypted keys/tokens for this specific client
        credentials = json.loads(creds_json) if creds_json else {}
        
        # 1. Extraction Logic (The AEO Payload Splitter)
        # We split the raw LLM output into CMS body (HTML) and CMS head (JSON-LD)
        clean_markdown, schema_json = split_aeo_payload(md_content)
        html_body = markdown.markdown(clean_markdown)

        # Inject .bluf-intro class on the first paragraph for SpeakableSpecification
        # targeting — allows Google SGE and voice search to identify the BLUF para.
        html_body = re.sub(r'<p>', '<p class="bluf-intro">', html_body, count=1)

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
            logging.info("Payload compiled. Handing off to CMS Adapter...")
            success = adapter.deploy(payload, credentials)

            # ── Admin instrumentation ─────────────────────────────────────
            article_url = None
            if success and hasattr(adapter, 'last_published_url'):
                article_url = adapter.last_published_url

            log_deployment(
                adapter_type=target or "unknown",
                success=success,
                project_id=str(project_id) if project_id else None,
                brief_id=brief_id,
                status_code=200 if success else 500,
                article_url=article_url,
            )
            log_activity(
                event_type="DEPLOY" if success else "ERROR",
                message=(
                    f"✅ Deployed ‘{title}’ via {target}"
                    if success
                    else f"❌ Deployment failed for ‘{title}’ via {target}"
                ),
                severity="info" if success else "error",
                project_id=str(project_id) if project_id else None,
                payload={"brief_id": brief_id, "adapter": target,
                         "url": article_url, "success": success}
            )
            # ─────────────────────────────────────────────────────────────
            
            if success:
                with engine.begin() as conn:
                    conn.execute(text("UPDATE content_briefs SET status = 'published' WHERE id = :id"), {"id": brief_id})
        else:
            logging.error(f"No adapter found for target: {target}")
            log_activity(
                "ERROR",
                f"No adapter found for target: '{target}' (brief#{brief_id})",
                severity="error",
                project_id=str(project_id) if project_id else None,
            )
    logging.info("Routing cycle complete.")

if __name__ == "__main__":
    main()
