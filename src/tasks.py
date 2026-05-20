import os
import sqlite3
import psycopg2
import logging
import requests
from bs4 import BeautifulSoup
import json
import re

# Internal Modules
from llm_provider import get_llm
import strategist
import linker
from celery_app import app

# Admin instrumentation — fire-and-forget, safe to import-fail
try:
    from admin_logger import log_activity
    _ADMIN_LOGGING = True
except ImportError:
    _ADMIN_LOGGING = False
    def log_activity(*a, **kw): pass  # no-op fallback

DB_URL = os.environ.get("DATABASE_URL")
USE_POSTGRES = bool(DB_URL)

def get_db_conn():
    if USE_POSTGRES:
        return psycopg2.connect(DB_URL)
    import sqlite3 as _sqlite3
    conn = _sqlite3.connect(os.path.join(os.path.dirname(__file__), "..", "graph.db"))
    try:
        conn.execute("PRAGMA journal_mode=WAL;")
    except Exception:
        pass
    return conn

@app.task
def vampire_pipeline(target_url, location, project_id=None):
    """
    Competitor "Vampire" Pipeline:
    Scrapes a competitor URL, identifies knowledge gaps vs our graph,
    and pushes new content briefs into our queue.

    Args:
        target_url:  URL of the competitor page to crawl
        location:    Target geo-location for brief generation
        project_id:  Tenant UUID for admin cost/activity attribution
    """
    logging.info(f"Initiating Vampire Pipeline against {target_url} for {location}...")
    log_activity(
        "CRAWL", f"Vampire crawl started → {target_url}",
        project_id=project_id,
        payload={"target_url": target_url, "location": location}
    )
    conn = get_db_conn()
    try:
        # 1. Scrape the competitor URL
        response = requests.get(target_url, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Extract basic text (first 2500 chars for analysis)
        text_content = ' '.join(soup.stripped_strings)[:2500]

        # 2. Get our current graph context
        power_nodes = strategist.get_power_nodes(conn)
        our_entities = [node[1] for node in power_nodes]
        
        if not our_entities:
            logging.warning("Graph empty. Run strategy generation first so we have a baseline.")
            our_entities = ["Initial Baseline"]

        # 3. Use LLM to perform Differential Analysis
        llm = get_llm(provider="groq")  # Use groq for high-speed analysis
        
        system_prompt = "You are a competitive SEO analyst. Compare the provided competitor content against our existing core entities. Identify exactly 3 new topic pillars (entities) they cover that we don't. Return a strictly formatted JSON array of 3 strings."
        user_prompt = f"Our Entities: {our_entities}\n\nCompetitor Content ({target_url}):\n{text_content}"
        
        response_text = llm.generate(
            system_prompt, user_prompt,
            task_type="vampire", project_id=project_id
        )
        
        # Attempt to parse response as JSON array
        def extract_json_array(text):
            start = text.find('[')
            if start == -1: return None
            depth = 0
            for i, ch in enumerate(text[start:], start):
                if ch == '[': depth += 1
                elif ch == ']':
                    depth -= 1
                    if depth == 0: return text[start:i+1]
            return None

        try:
            js = extract_json_array(response_text)
            if js:
                gap_topics = json.loads(js)
            else:
                gap_topics = ["Competitor Gap Topic 1", "Competitor Gap Topic 2", "Competitor Gap Topic 3"]
        except Exception:
            gap_topics = ["Fallback Gap 1", "Fallback Gap 2", "Fallback Gap 3"]

        log_activity(
            "EXTRACT",
            f"Vampire gaps identified: {', '.join(gap_topics[:3])}",
            project_id=project_id,
            payload={"gaps": gap_topics, "source": target_url}
        )

        # 4. Generate Content Briefs for the gaps and inject into DB
        for topic in gap_topics[:3]:
            # Fake/insert the new entity into the database first to act as a pillar
            node_id = 1  # Dummy fallback
            if USE_POSTGRES:
                cur = conn.cursor()
                cur.execute("INSERT INTO entities (name) VALUES (%s) ON CONFLICT DO NOTHING RETURNING id", (topic,))
                row = cur.fetchone()
                if row:
                    node_id = row[0]
                else:
                    cur.execute("SELECT id FROM entities WHERE name = %s", (topic,))
                    node_id = cur.fetchone()[0]
                conn.commit()
            else:
                cur = conn.cursor()
                cur.execute("INSERT OR IGNORE INTO entities (name) VALUES (?)", (topic,))
                cur.execute("SELECT id FROM entities WHERE name = ?", (topic,))
                node_id = cur.fetchone()[0]
                conn.commit()

            # Generate brief using the standard strategist pipeline
            brief_queue = strategist.generate_briefs(llm, topic, location)
            if brief_queue:
                if USE_POSTGRES:
                    cur = conn.cursor()
                    for brief in brief_queue.briefs:
                        lsi_json = json.dumps(brief.lsi_keywords)
                        cur.execute("""
                            INSERT INTO content_briefs (primary_entity_id, title, location, intent, lsi_keywords, status)
                            VALUES (%s, %s, %s, %s, %s, 'draft')
                        """, (node_id, brief.title, brief.location, brief.intent, lsi_json))
                    conn.commit()
                    log_activity(
                        "WRITE",
                        f"Briefs injected for ‘{topic}’ → {len(brief_queue.briefs)} drafts queued",
                        project_id=project_id,
                        payload={"entity": topic, "count": len(brief_queue.briefs)}
                    )
                else:
                    strategist.save_briefs(conn, node_id, "Vampire Extracted Fact", brief_queue)

        logging.info("Vampire Pipeline complete. Gaps pushed to content queue.")
        log_activity(
            "CRAWL",
            f"Vampire pipeline complete for {target_url} — {len(gap_topics)} gaps processed",
            project_id=project_id,
            payload={"target_url": target_url, "gaps_processed": len(gap_topics)}
        )

    except Exception as e:
        logging.error(f"Vampire Pipeline failed: {e}")
        log_activity(
            "ERROR",
            f"Vampire pipeline failed for {target_url}: {str(e)[:300]}",
            severity="error",
            project_id=project_id,
            payload={"target_url": target_url, "error": str(e)}
        )
    finally:
        conn.close()

@app.task
def heal_link_graph(project_id=None):
    """
    Self-Healing Link Graph:
    Monthly CRON job that re-reads all published articles and automatically 
    injects internal links pointing to the newest pillar pages.

    Args:
        project_id: Tenant UUID for admin activity attribution
    """
    logging.info("Initiating Self-Healing Link Graph job...")
    log_activity(
        "LINK", "Self-healing link graph scan started",
        project_id=project_id
    )
    conn = get_db_conn()
    total_linked = 0
    try:
        if not USE_POSTGRES:
            linker.ensure_columns(conn)

        entities = linker.get_linkable_entities(conn)
        if not entities:
            logging.info("No published anchors available for linking.")
            log_activity("LINK", "No published anchors found — link scan skipped",
                         project_id=project_id)
            return

        cur = conn.cursor()
        
        # We target completed articles to inject links before routing
        if USE_POSTGRES:
            cur.execute("""
                SELECT id, markdown_content 
                FROM content_briefs 
                WHERE status = 'completed' AND (is_linked IS FALSE OR is_linked IS NULL)
            """)
        else:
            cur.execute("""
                SELECT id, markdown_content 
                FROM content_briefs 
                WHERE status = 'completed' AND is_linked = 0
            """)
        
        articles = cur.fetchall()

        if not articles:
            logging.info("All completed articles are already optimally linked.")
            return

        for article_id, markdown_content in articles:
            if not markdown_content:
                continue

            linked_markdown, count = linker.inject_links(markdown_content, entities, max_links=3)
            
            if count > 0:
                placeholder = "%s" if USE_POSTGRES else "?"
                cur.execute(f"""
                    UPDATE content_briefs 
                    SET markdown_content = {placeholder}, is_linked = {'TRUE' if USE_POSTGRES else '1'} 
                    WHERE id = {placeholder}
                """, (linked_markdown, article_id))
                conn.commit()
                total_linked += count
                logging.info(f"Injected {count} internal links into Article #{article_id}.")

        log_activity(
            "LINK",
            f"Self-healing complete — {total_linked} links injected across {len(articles)} articles",
            project_id=project_id,
            payload={"articles_processed": len(articles), "links_injected": total_linked}
        )

    except Exception as e:
        logging.error(f"Heal Link Graph failed: {e}")
        log_activity(
            "ERROR", f"Self-healing link graph failed: {str(e)[:300]}",
            severity="error", project_id=project_id
        )
    finally:
        conn.close()

@app.task
def self_healing_gsc(tenant_id: str):
    """
    Search Console Self-Healing Loop:
    1. Fetches underperforming articles (Rank <= 10, CTR < 2%)
    2. Rewrites the meta description using LLM
    3. Triggers redeployment to CMS
    """
    logging.info(f"Initiating Self-Healing Loop for tenant {tenant_id}...")
    if not USE_POSTGRES:
        logging.warning("GSC Self-Healing requires Supabase PostgreSQL.")
        return

    conn = get_db_conn()
    try:
        cur = conn.cursor()
        # Get tenant credentials
        cur.execute(
            "SELECT site_url, gsc_credentials FROM public.tenants WHERE id = %s",
            (tenant_id,)
        )
        row = cur.fetchone()
        if not row or not row[1]:
            logging.error(f"Tenant {tenant_id} has no GSC credentials.")
            return

        site_url, creds_dict = row[0], row[1]
        
        from gsc import fetch_underperforming_articles
        underperforming = fetch_underperforming_articles(creds_dict, site_url)
        
        if not underperforming:
            logging.info(f"No underperforming articles found for {site_url}.")
            return

        llm = get_llm(provider="groq")
        
        for item in underperforming:
            url = item['url']
            logging.info(f"Healing underperforming URL: {url} (CTR: {item['ctr']})")
            
            # Find the brief associated with this URL
            cur.execute(
                "SELECT brief_id FROM published_articles WHERE url = %s", (url,)
            )
            b_row = cur.fetchone()
            if not b_row:
                continue
                
            brief_id = b_row[0]
            
            # Get the brief content
            cur.execute(
                "SELECT title, meta_description, markdown_content FROM content_briefs WHERE id = %s",
                (brief_id,)
            )
            brief_data = cur.fetchone()
            if not brief_data:
                continue
                
            title, old_meta, content = brief_data
            
            # Use LLM to rewrite the meta description
            prompt = f"The following article (Title: {title}) ranks well but has a low click-through rate. Write a much more compelling, click-driving meta description (max 155 characters) to replace the old one: '{old_meta}'. Return ONLY the new meta description, no quotes or prefix."
            
            new_meta = llm.generate("You are an expert SEO copywriter. Return only the requested text.", prompt, task_type="rewrite", project_id=tenant_id).strip().strip('"').strip("'")
            
            logging.info(f"New meta description for {url}: {new_meta}")
            
            # Update the brief
            cur.execute(
                "UPDATE content_briefs SET meta_description = %s, status = 'draft' WHERE id = %s",
                (new_meta, brief_id)
            )
            
            log_activity(
                "HEAL",
                f"Autonomous Rewrite: Updated meta for {url} (Old CTR: {item['ctr']:.2f})",
                project_id=tenant_id,
                payload={"url": url, "old_meta": old_meta, "new_meta": new_meta}
            )
            
        conn.commit()
        logging.info(f"Self-Healing Loop complete for tenant {tenant_id}.")
        
    except Exception as e:
        logging.error(f"Self-Healing Loop failed for tenant {tenant_id}: {e}")
        log_activity(
            "ERROR",
            f"Self-Healing failed for {tenant_id}: {e}",
            severity="error", project_id=tenant_id
        )
    finally:
        conn.close()
