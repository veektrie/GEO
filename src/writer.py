import os
import logging
import argparse
from sqlalchemy import create_engine, text
from llm_provider import get_llm
from prompts import get_aeo_prompt

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def ensure_content_column(engine):
    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE content_briefs ADD COLUMN markdown_content TEXT;"))
        except Exception:
            pass

def get_next_brief(engine):
    with engine.begin() as conn:
        result = conn.execute(text("""
            SELECT id, title, primary_entity_id, location, intent, lsi_keywords, information_gain, tone
            FROM content_briefs
            WHERE status = 'draft'
            ORDER BY id ASC
            LIMIT 1
        """))
        row = result.fetchone()
        if row:
            entity_id = row[2]
            entity_result = conn.execute(text("SELECT name FROM entities WHERE id = :id"), {"id": entity_id})
            entity_name = entity_result.fetchone()[0]
            
            return {
                'id': row[0],
                'title': row[1],
                'primary_entity': entity_name,
                'location': row[3],
                'intent': row[4],
                'lsi_keywords': row[5],
                'information_gain': row[6],
                'tone': row[7] if len(row) > 7 and row[7] else 'informational'
            }
        return None

def generate_article(llm, brief, brand_voice=None, negative_keywords=None):
    """
    Module 5: The Writer Agent (AEO & DAN Upgrade)
    Engineers 'Machine-Readable Truth' to capture Zero-Click traffic.
    Now utilizes the agnostic LLMProvider for Narrative Engineering.
    """
    tone = brief.get('tone', 'informational')
    system_instruction = get_aeo_prompt(brief['title'], tone)

    brand_rules = f"\nBRAND VOICE OVERRIDE: {brand_voice}" if brand_voice else ""
    negative_rules = f"\nNEGATIVE KEYWORDS (DO NOT MENTION): {negative_keywords}" if negative_keywords else ""

    user_prompt = f"""
ARTICLE BRIEF:
- Primary Entity: {brief['primary_entity']}
- Target Location: {brief['location']}
- High-Intent Title: {brief['title']}
- LSI Keywords: {brief['lsi_keywords']}
- Target Intent: {brief['intent']}
- Tone: {tone.upper()}{brand_rules}{negative_rules}

PROPRIETARY DATA (Must Include for Information Gain):
{brief['information_gain'] if brief['information_gain'] else '- [No specific proprietary data provided for this brief]'}

TASK:
Engineer the authoritative article and generate the FAQ JSON-LD block at the end.
"""
    return llm.generate(
        system_instruction=system_instruction,
        user_input=user_prompt
    )

def save_article(conn, brief_id, markdown_content, output_dir="published"):
    cur = conn.cursor()
    cur.execute("UPDATE content_briefs SET status = 'completed', markdown_content = ? WHERE id = ?", (markdown_content, brief_id))
    conn.commit()
    os.makedirs(output_dir, exist_ok=True)
    with open(os.path.join(output_dir, f"article_brief_{brief_id}.md"), "w", encoding="utf-8") as f:
        f.write(markdown_content)
    logging.info(f"AEO Article saved to published/article_brief_{brief_id}.md")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--db-path", default="graph.db")
    parser.add_argument("--provider", help="LLM Provider (gemini or openai)")
    args = parser.parse_args()
    
    if not os.path.exists(args.db_path):
        logging.error(f"Database {args.db_path} not found.")
        return
        
    conn = sqlite3.connect(args.db_path)
    try:
        conn.execute("PRAGMA journal_mode=WAL;")
    except Exception:
        pass
    ensure_content_column(conn)
    brief = get_next_brief(conn)
    if not brief:
        logging.info("No drafts found in queue.")
        conn.close()
        return
        
    # Initialize the Agnostic Intelligence Layer
    llm = get_llm(provider=args.provider)
    
    article_content = generate_article(llm, brief)
    if article_content:
        save_article(conn, brief['id'], article_content)
    conn.close()

if __name__ == "__main__":
    main()
