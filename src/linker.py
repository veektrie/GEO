import os
import sqlite3
import logging
import re
import argparse

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def ensure_columns(conn):
    """Ensures the content_briefs table has tracking for published URLs and Linker status."""
    cur = conn.cursor()
    try:
        cur.execute("ALTER TABLE content_briefs ADD COLUMN published_url TEXT;")
    except sqlite3.OperationalError:
        pass
        
    try:
        cur.execute("ALTER TABLE content_briefs ADD COLUMN is_linked BOOLEAN DEFAULT 0;")
    except sqlite3.OperationalError:
        pass
    conn.commit()

def get_linkable_entities(conn):
    """
    Returns 'Power Nodes' that currently have a live URL on the website.
    Prioritizes them by Degree Centrality so we link to Pillar pages first.
    """
    cur = conn.cursor()
    cur.execute("""
        SELECT e.id, e.name, cb.published_url, COUNT(r.id) as degree
        FROM entities e
        JOIN content_briefs cb ON e.id = cb.primary_entity_id
        LEFT JOIN relationships r ON e.id = r.subject_id OR e.id = r.object_id
        WHERE cb.published_url IS NOT NULL
        GROUP BY e.id, e.name, cb.published_url
        ORDER BY degree DESC
    """)
    return cur.fetchall()

def get_completed_articles(conn):
    """Fetches articles that are written ('completed') but not yet linked."""
    cur = conn.cursor()
    cur.execute("""
        SELECT id, markdown_content 
        FROM content_briefs 
        WHERE status = 'completed' AND is_linked = 0
    """)
    return cur.fetchall()

def inject_links(markdown_text, linkable_entities, max_links=4):
    """
    The core logic of the Link Wheel. 
    Injects internal links safely without destroying headers or existing links.
    """
    links_added = 0
    updated_markdown = markdown_text
    
    # Sort entities by string length descending to match longer phrases first 
    # (e.g. prioritize "Corporate Identity Apparel" before just "Apparel")
    linkable_entities = sorted(linkable_entities, key=lambda x: len(x[1]), reverse=True)
    
    for entity_id, entity_name, url, degree in linkable_entities:
        if links_added >= max_links:
            break
            
        lines = updated_markdown.split('\n')
        new_lines = []
        entity_linked_in_article = False
        
        for line in lines:
            # If we hit the max links or already linked this specific entity, leave the line alone
            if entity_linked_in_article or links_added >= max_links:
                new_lines.append(line)
                continue
                
            # Rule 1: Skip headers entirely to protect structural SEO
            if line.strip().startswith('#'):
                new_lines.append(line)
                continue
                
            # Rule 2: Skip if line already contains a markdown link `[text](url)` to prevent nesting
            if ']' in line and '(' in line:
                new_lines.append(line)
                continue
                
            # Rule 3: Check for exact, case-insensitive match with word boundaries
            pattern = r'\b(' + re.escape(entity_name) + r')\b'
            match = re.search(pattern, line, re.IGNORECASE)
            
            if match:
                original_text = match.group(1)
                replacement = f"[{original_text}]({url})"
                # Replace only the FIRST occurrence in the line to avoid spamming
                line = re.sub(pattern, replacement, line, count=1, flags=re.IGNORECASE)
                entity_linked_in_article = True
                links_added += 1
                
            new_lines.append(line)
            
        updated_markdown = '\n'.join(new_lines)
        
    return updated_markdown, links_added

def main():
    parser = argparse.ArgumentParser(description="Phase 5: The Link Wheel Generator")
    parser.add_argument("--db-path", default="graph.db", help="Path for SQLite database file")
    args = parser.parse_args()
    
    if not os.path.exists(args.db_path):
        logging.error(f"Database {args.db_path} not found.")
        return
        
    conn = sqlite3.connect(args.db_path)
    ensure_columns(conn)
    
    # ---------------------------------------------------------
    # SIMULATION BLOCK: Injecting a live hub
    # We need an existing published URL in the network to act as a target anchor.
    # ---------------------------------------------------------
    cur = conn.cursor()
    cur.execute("SELECT id FROM entities WHERE name = 'Corporate Identity Apparel' LIMIT 1")
    row = cur.fetchone()
    if row:
        cur.execute("""
            INSERT INTO content_briefs (primary_entity_id, title, location, intent, status, published_url)
            SELECT ?, 'Mock Pillar Hub', 'Global', 'Navigational', 'published', 'https://veeclothingcompany.com/corporate-apparel'
            WHERE NOT EXISTS (SELECT 1 FROM content_briefs WHERE published_url = 'https://veeclothingcompany.com/corporate-apparel')
        """, (row[0],))
        conn.commit()
    # ---------------------------------------------------------

    entities = get_linkable_entities(conn)
    if not entities:
        logging.warning("No published URLs found in the network. The Link Wheel requires live anchor hubs.")
        conn.close()
        return
        
    articles = get_completed_articles(conn)
    if not articles:
        logging.info("No unlinked, completed articles found.")
        conn.close()
        return
        
    for article_id, markdown_content in articles:
        logging.info(f"Processing Article #{article_id} for Internal Links...")
        
        linked_markdown, count = inject_links(markdown_content, entities, max_links=3)
        
        # Update database with the new linked content
        cur.execute("""
            UPDATE content_briefs 
            SET markdown_content = ?, is_linked = 1 
            WHERE id = ?
        """, (linked_markdown, article_id))
        conn.commit()
        
        logging.info(f"Successfully injected {count} internal links into Article #{article_id}.")
        
        # Save to disk for review
        file_path = f"published/article_brief_{article_id}_linked.md"
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(linked_markdown)

    conn.close()
    logging.info("Link Wheel processing complete. Articles are ready for the Router.")

if __name__ == "__main__":
    main()
