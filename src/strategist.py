import os
import logging
import json
from pydantic import BaseModel, Field
from typing import List
from openai import OpenAI
import argparse
from sqlalchemy import create_engine, text

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# ---------------------------------------------------------
# The Brief Schema (Data Contract for the Writer Agent)
# ---------------------------------------------------------
class ContentBrief(BaseModel):
    title: str = Field(description="High-intent SEO article title targeting the location.")
    primary_entity: str = Field(description="The main business pillar being discussed.")
    location: str = Field(description="The specific target city or region.")
    intent: str = Field(description="Search Intent (e.g., Transactional, Informational, Local).")
    lsi_keywords: List[str] = Field(description="List of 5 semantic keywords related to the entity and location.")

class BriefQueue(BaseModel):
    briefs: List[ContentBrief] = Field(description="List of generated content briefs.")

# ---------------------------------------------------------
# Database Operations
# ---------------------------------------------------------
def setup_content_table(engine):
    """Creates the content_briefs table to store the queued drafts."""
    with engine.begin() as conn:
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS content_briefs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                primary_entity_id INTEGER REFERENCES entities(id),
                title TEXT NOT NULL,
                location TEXT NOT NULL,
                intent TEXT NOT NULL,
                lsi_keywords TEXT,
                information_gain TEXT,
                status TEXT DEFAULT 'draft'
            );
        """))
        # Migration for existing databases
        try:
            conn.execute(text("ALTER TABLE content_briefs ADD COLUMN information_gain TEXT;"))
        except Exception:
            pass
        try:
            conn.execute(text("ALTER TABLE entities ADD COLUMN proprietary_facts TEXT;"))
        except Exception:
            pass

def get_power_nodes(engine, limit=3):
    """
    Identifies the 'Pillars' via Degree Centrality.
    Now also fetches proprietary facts for Information Gain.
    """
    with engine.begin() as conn:
        result = conn.execute(text("""
            SELECT e.id, e.name, COUNT(r.id) as degree, e.proprietary_facts
            FROM entities e
            LEFT JOIN relationships r ON e.id = r.subject_id OR e.id = r.object_id
            GROUP BY e.id, e.name
            ORDER BY degree DESC
            LIMIT :limit
        """), {"limit": limit})
        return result.fetchall()

def save_briefs(engine, entity_id, facts_str, brief_queue: BriefQueue):
    """Saves the generated briefs and injects random proprietary facts."""
    if not brief_queue or not brief_queue.briefs:
        return
        
    # Split facts (assumed to be a semi-colon separated string in entities table)
    import random
    available_facts = [f.strip() for f in (facts_str or "").split(";") if f.strip()]
    
    with engine.begin() as conn:
        for brief in brief_queue.briefs:
            lsi_json = json.dumps(brief.lsi_keywords)
            
            # Select 2 random facts for Information Gain
            selected_facts = random.sample(available_facts, min(2, len(available_facts))) if available_facts else []
            gain_text = "\n".join([f"- {f}" for f in selected_facts])
            
            conn.execute(text("""
                INSERT INTO content_briefs (primary_entity_id, title, location, intent, lsi_keywords, information_gain, status)
                VALUES (:entity_id, :title, :location, :intent, :lsi_keywords, :gain_text, 'draft')
            """), {
                "entity_id": entity_id, "title": brief.title, "location": brief.location,
                "intent": brief.intent, "lsi_keywords": lsi_json, "gain_text": gain_text
            })
    logging.info(f"Saved {len(brief_queue.briefs)} new Content Briefs with Information Gain facts.")

# ---------------------------------------------------------
# The LLM Integration (Geo-Expansion Trigger)
# ---------------------------------------------------------
def generate_briefs(llm, entity_name, location):
    """Calls the LLM to generate high-intent SAB briefs for the target location."""
    prompt = f"""
    You are an expert Local SEO Strategist for a Service Area Business.
    We are targeting the location: {location}.
    The core business pillar (entity) is: {entity_name}.
    
    Generate 3 distinct, high-intent article briefs designed to dominate local search in {location} for {entity_name}.
    Ensure the titles sound authoritative and use local context.
    Return ONLY a valid JSON array of objects with keys: title, primary_entity, location, intent, lsi_keywords.
    """
    
    # Mock fallback if the user hasn't provided an API key yet
    if not llm or not llm.client:
        logging.info("Mocking LLM Generation (No API Key)...")
        return BriefQueue(briefs=[
            ContentBrief(
                title=f"The Ultimate Guide to {entity_name} for Executives in {location}",
                primary_entity=entity_name,
                location=location,
                intent="Transactional",
                lsi_keywords=["premium service", "local provider", location]
            )
        ])

    try:
        response_text = llm.generate(
            "You are a programmatic SEO engine generating local content briefs. Return only valid JSON.",
            prompt,
            task_type="strategize"
        )
        
        # Robust JSON Array Extraction (same logic as initialization loop)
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

        js = extract_json_array(response_text)
        if not js:
            raise ValueError("No valid JSON array found in LLM response.")
            
        briefs_data = json.loads(js)
        parsed_briefs = []
        for b in briefs_data:
            parsed_briefs.append(ContentBrief(
                title=b.get("title", f"{entity_name} in {location}"),
                primary_entity=b.get("primary_entity", entity_name),
                location=b.get("location", location),
                intent=b.get("intent", "Transactional"),
                lsi_keywords=b.get("lsi_keywords", [])
            ))
        return BriefQueue(briefs=parsed_briefs)
        
    except Exception as e:
        logging.error(f"LLM Strategy Generation failed: {e}")
        return None

def main():
    parser = argparse.ArgumentParser(description="Phase 2: The Content Strategist")
    parser.add_argument("--db-path", default="graph.db", help="Path for SQLite database file")
    parser.add_argument("--location", default="Lagos", help="Target Geo-Location for Expansion")
    args = parser.parse_args()
    
    if not os.path.exists(args.db_path):
        logging.error(f"Database {args.db_path} not found. Run graph_init.py first.")
        return
        
    engine = create_engine(f"sqlite:///{args.db_path}")
    setup_content_table(engine)
    
    api_key = os.environ.get("OPENAI_API_KEY")
    client = OpenAI(api_key=api_key) if api_key else None
    if not client:
        logging.warning("OPENAI_API_KEY missing. Running in Mock Generation Mode.")
    
    power_nodes = get_power_nodes(engine)
    if not power_nodes:
        logging.warning("No entities found in the graph.")
        return
        
    logging.info(f"Identified {len(power_nodes)} Power Nodes (Pillars). Generating Content Roadmap for {args.location}...")
    
    for node_id, node_name, degree, facts in power_nodes:
        logging.info(f"Analyzing Pillar: {node_name} (Degree Centrality: {degree})")
        
        # Don't generate content about the location itself as an entity
        if node_name.lower() == args.location.lower():
            continue
            
        brief_queue = generate_briefs(client, node_name, args.location)
        if brief_queue:
            save_briefs(engine, node_id, facts, brief_queue)
    logging.info("Strategy Phase Complete. The Content Queue is populated and ready for the Writer Agent.")

if __name__ == "__main__":
    main()
