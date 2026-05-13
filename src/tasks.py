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

DB_URL = os.environ.get("DATABASE_URL")
USE_POSTGRES = bool(DB_URL)

def get_db_conn():
    if USE_POSTGRES:
        return psycopg2.connect(DB_URL)
    return sqlite3.connect(os.path.join(os.path.dirname(__file__), "..", "graph.db"))

@app.task
def vampire_pipeline(target_url, location):
    """
    Competitor "Vampire" Pipeline:
    Scrapes a competitor URL, identifies knowledge gaps vs our graph,
    and pushes new content briefs into our queue.
    """
    logging.info(f"Initiating Vampire Pipeline against {target_url} for {location}...")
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
        llm = get_llm(provider="groq") # Use groq for high-speed analysis
        
        system_prompt = "You are a competitive SEO analyst. Compare the provided competitor content against our existing core entities. Identify exactly 3 new topic pillars (entities) they cover that we don't. Return a strictly formatted JSON array of 3 strings."
        user_prompt = f"Our Entities: {our_entities}\n\nCompetitor Content ({target_url}):\n{text_content}"
        
        response_text = llm.generate(system_prompt, user_prompt)
        
        # Attempt to parse response as JSON array
        try:
            json_match = re.search(r'\[.*\]', response_text, re.DOTALL)
            if json_match:
                gap_topics = json.loads(json_match.group(0))
            else:
                gap_topics = ["Competitor Gap Topic 1", "Competitor Gap Topic 2", "Competitor Gap Topic 3"]
        except Exception:
            gap_topics = ["Fallback Gap 1", "Fallback Gap 2", "Fallback Gap 3"]

        # 4. Generate Content Briefs for the gaps and inject into DB
        for topic in gap_topics[:3]:
            # Fake/insert the new entity into the database first to act as a pillar
            node_id = 1 # Dummy fallback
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
            brief_queue = strategist.generate_briefs(llm.client, topic, location)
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
                else:
                    strategist.save_briefs(conn, node_id, "Vampire Extracted Fact", brief_queue)

        logging.info("Vampire Pipeline complete. Gaps pushed to content queue.")

    except Exception as e:
        logging.error(f"Vampire Pipeline failed: {e}")
    finally:
        conn.close()

@app.task
def heal_link_graph():
    """
    Self-Healing Link Graph:
    Monthly CRON job that re-reads all published articles and automatically 
    injects internal links pointing to the newest pillar pages.
    """
    logging.info("Initiating Self-Healing Link Graph job...")
    conn = get_db_conn()
    try:
        if not USE_POSTGRES:
            linker.ensure_columns(conn)

        entities = linker.get_linkable_entities(conn)
        if not entities:
            logging.info("No published anchors available for linking.")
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
                logging.info(f"Injected {count} internal links into Article #{article_id}.")

    except Exception as e:
        logging.error(f"Heal Link Graph failed: {e}")
    finally:
        conn.close()
