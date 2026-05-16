import os
import sys
import json
import re
import logging
from dotenv import load_dotenv
import psycopg2
from urllib.parse import urlparse, unquote
from sqlalchemy import create_engine, text
from sqlalchemy.pool import NullPool
from pydantic import BaseModel, Field
from typing import List

# Add src to Python path for internal module resolution
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src'))

from src import extract
from src import strategist
from src import writer
from src.llm_provider import get_llm
import requests
from bs4 import BeautifulSoup
from openai import OpenAI

# Load environment variables
load_dotenv()
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

DB_HOST = os.environ.get("DB_HOST")
DB_PORT = int(os.environ.get("DB_PORT", "5432"))
DB_NAME = os.environ.get("DB_NAME", "postgres")
DB_USER = os.environ.get("DB_USER")
DB_PASSWORD = os.environ.get("DB_PASSWORD")
# Legacy fallback: still support DATABASE_URL if individual vars not set
DB_URL = os.environ.get("DATABASE_URL")
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")

if not (DB_HOST and DB_USER and DB_PASSWORD) and not DB_URL:
    logging.error("Database credentials missing in .env — set DB_HOST, DB_USER, DB_PASSWORD (or DATABASE_URL)")
    sys.exit(1)

# Diagnostic: confirm what's being loaded (password masked)
logging.info(f"DB_HOST={DB_HOST}  DB_PORT={DB_PORT}  DB_USER={DB_USER}  DB_PASSWORD={'*' * len(DB_PASSWORD) if DB_PASSWORD else 'MISSING'}")

# Pydantic model for 5 content briefs
class ContentBrief(BaseModel):
    title: str = Field(description="High-intent SEO article title targeting the location.")
    primary_entity: str = Field(description="The main business pillar being discussed.")
    location: str = Field(description="The specific target city or region.")
    intent: str = Field(description="Search Intent (e.g., Transactional, Informational, Local).")
    lsi_keywords: List[str] = Field(description="List of 5 semantic keywords related to the entity and location.")
    tone: str = Field(default="informational", description="Tone from the 17-tone library.")

class BriefQueue(BaseModel):
    briefs: List[ContentBrief] = Field(description="List of exactly 5 generated content briefs.")

def _parse_db_url(url: str) -> dict:
    """
    Safely parse a PostgreSQL URL even when the password contains
    special characters that break standard URL parsing.
    """
    # Strip the scheme
    rest = url[len("postgresql://"):]
    # Split userinfo from host
    at_idx = rest.rfind("@")  # rfind handles @ inside password
    userinfo = rest[:at_idx]
    hostpart = rest[at_idx + 1:]
    # Split user:password
    colon_idx = userinfo.index(":")
    user = userinfo[:colon_idx]
    password = userinfo[colon_idx + 1:]  # raw password, no URL encoding needed
    # Split host:port/dbname
    slash_idx = hostpart.index("/")
    host_port = hostpart[:slash_idx]
    dbname = hostpart[slash_idx + 1:]
    if ":" in host_port:
        host, port = host_port.rsplit(":", 1)
    else:
        host, port = host_port, "5432"
    return {"host": host, "port": int(port), "dbname": dbname, "user": user, "password": password}

def get_engine():
    """Build SQLAlchemy engine using psycopg2 keyword args — no URL parsing."""
    def creator():
        if DB_HOST and DB_USER and DB_PASSWORD:
            return psycopg2.connect(
                host=DB_HOST,
                port=DB_PORT,
                dbname=DB_NAME,
                user=DB_USER,
                password=DB_PASSWORD,
                sslmode="require"
            )
        # Fallback to DATABASE_URL (for simple passwords without special chars)
        return psycopg2.connect(DB_URL)
    return create_engine("postgresql+psycopg2://", creator=creator, poolclass=NullPool)

def extract_json_array(text: str) -> str:
    """Extract the outermost JSON array from a string, handling nested brackets."""
    start = text.find('[')
    if start == -1:
        return None
    depth = 0
    for i, ch in enumerate(text[start:], start):
        if ch == '[':
            depth += 1
        elif ch == ']':
            depth -= 1
            if depth == 0:
                return text[start:i+1]
    return None

def run_loop():
    engine = get_engine()
    # Use Groq as primary LLM — valid key exists, no OpenAI key needed
    llm = get_llm(provider="groq")
    
    # Ensure published_articles has a status column (if not present)
    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE public.published_articles ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending_review';"))
        except Exception as e:
            logging.warning(f"Could not alter published_articles: {e}")

    # ==========================================
    # 1. Create a Tenant
    # ==========================================
    tenant_name = "Vee Clothing"
    target_location = "Lagos"
    logging.info(f"1. Creating Tenant: {tenant_name}")
    
    with engine.begin() as conn:
        result = conn.execute(
            text("INSERT INTO projects (name, target_location) VALUES (:name, :loc) RETURNING id"),
            {"name": tenant_name, "loc": target_location}
        )
        project_id = result.scalar()
        logging.info(f" -> Tenant created with Project ID: {project_id}")

    # ==========================================
    # 2. Run Extraction Agent
    # ==========================================
    target_domain = "https://example.com"  # Replace with actual target if needed
    logging.info(f"2. Running Extraction Agent on domain: {target_domain}")
    
    # Mocking a crawl for simplicity and speed, or could use requests
    try:
        resp = requests.get(target_domain, timeout=5)
        soup = BeautifulSoup(resp.text, 'html.parser')
        text_chunk = ' '.join(soup.stripped_strings)[:2000]
    except Exception as e:
        logging.warning(f"Failed to crawl {target_domain}, using fallback text.")
        text_chunk = f"{tenant_name} provides premium bespoke tailoring and corporate uniforms in {target_location}. We specialize in high-quality fabrics."

    if llm.client:
        raw_triplets_prompt = f"""
Analyze the following text for a Premium Tailoring and Apparel business.
Extract 5-8 key semantic triplets representing entities and relationships.
Return ONLY a JSON array in this exact format, no other text:
[
  {{"subject": "Entity Name", "predicate": "relationship_type", "object": "Target Entity", "weight": 0.9}}
]
Text: {text_chunk}"""
        raw = llm.generate("You are a semantic knowledge graph engineer. Return only valid JSON.", raw_triplets_prompt, task_type="extract")
        try:
            json_str = extract_json_array(raw)
            if json_str:
                triplet_data = json.loads(json_str)
                triplets = triplet_data
            else:
                triplets = []
        except Exception as e:
            logging.warning(f"Could not parse triplets JSON: {e}")
            triplets = []
    
    if not triplets:
        triplets = [
            {"subject": tenant_name, "predicate": "provides_service", "object": "Bespoke Tailoring", "weight": 0.9},
            {"subject": tenant_name, "predicate": "located_in", "object": target_location, "weight": 1.0},
            {"subject": tenant_name, "predicate": "specializes_in", "object": "Corporate Uniforms", "weight": 0.8},
        ]

    # Insert triplets into DB, tied to project_id
    with engine.begin() as conn:
        for t in triplets:
            subj = t.subject if hasattr(t, 'subject') else t['subject']
            pred = t.predicate if hasattr(t, 'predicate') else t['predicate']
            obj = t.object if hasattr(t, 'object') else t['object']
            wt = t.weight if hasattr(t, 'weight') else t['weight']
            
            # Insert Subject
            subj_id = conn.execute(
                text("INSERT INTO entities (project_id, name) VALUES (:pid, :name) ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"),
                {"pid": project_id, "name": subj}
            ).scalar()
            
            # Insert Object
            obj_id = conn.execute(
                text("INSERT INTO entities (project_id, name) VALUES (:pid, :name) ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"),
                {"pid": project_id, "name": obj}
            ).scalar()
            
            # Insert Relationship
            conn.execute(
                text("""
                    INSERT INTO relationships (project_id, subject_id, predicate, object_id, weight) 
                    VALUES (:pid, :sid, :pred, :oid, :wt)
                    ON CONFLICT (subject_id, predicate, object_id) DO NOTHING
                """),
                {"pid": project_id, "sid": subj_id, "pred": pred, "oid": obj_id, "wt": wt}
            )
    logging.info(f" -> Extracted and inserted {len(triplets)} triplets into entities table.")

    # ==========================================
    # 3. Call Strategist Agent (Generate 5 Briefs)
    # ==========================================
    logging.info("3. Calling Strategist Agent to identify 5 content gaps...")
    
    prompt = f"""
    You are an expert Local SEO Strategist for {tenant_name} targeting {target_location}.
    Identify exactly 5 unique content gaps or high-intent topics to dominate local search.
    Return 5 distinct article briefs.
    """
    
    briefs_list = []
    if llm.client:
        try:
            briefs_raw = llm.generate(
                "You are a programmatic SEO engine. Return ONLY a valid JSON array, no other text.",
                f"""Generate exactly 5 high-intent SEO article briefs for {tenant_name} in {target_location}.
Return a JSON array of objects with these exact keys: title, primary_entity, location, intent, lsi_keywords (array of 5 strings), tone.
Example format:
[{{"title": "...", "primary_entity": "{tenant_name}", "location": "{target_location}", "intent": "Transactional", "lsi_keywords": ["kw1","kw2","kw3","kw4","kw5"], "tone": "sales"}}]""",
                task_type="strategize"
            )
            json_str = extract_json_array(briefs_raw)
            if json_str:
                raw_briefs = json.loads(json_str)
                for b in raw_briefs[:5]:
                    briefs_list.append(ContentBrief(
                        title=b.get("title", f"Article about {tenant_name}"),
                        primary_entity=b.get("primary_entity", tenant_name),
                        location=b.get("location", target_location),
                        intent=b.get("intent", "Transactional"),
                        lsi_keywords=b.get("lsi_keywords", []),
                        tone=b.get("tone", "informational")
                    ))
        except Exception as e:
            logging.error(f"Strategist LLM call failed: {e}")
    
    if not briefs_list:
        # Fallback mocks
        for i in range(5):
            briefs_list.append(ContentBrief(
                title=f"The Ultimate Guide to Premium Tailoring in {target_location} Part {i+1}",
                primary_entity=tenant_name,
                location=target_location,
                intent="Transactional",
                lsi_keywords=["bespoke", "custom suits", "corporate wear"],
                tone="informational"
            ))

    # Insert Briefs into content_briefs
    inserted_briefs = []
    with engine.begin() as conn:
        for b in briefs_list:
            # get primary entity id (tenant_name)
            ent_id = conn.execute(
                text("SELECT id FROM entities WHERE name = :name AND project_id = :pid LIMIT 1"),
                {"name": b.primary_entity, "pid": project_id}
            ).scalar()
            
            lsi_json = json.dumps(b.lsi_keywords)
            
            brief_id = conn.execute(
                text("""
                    INSERT INTO content_briefs (project_id, primary_entity_id, title, location, intent, lsi_keywords, tone, status)
                    VALUES (:pid, :eid, :title, :loc, :intent, :lsi, :tone, 'draft')
                    RETURNING id
                """),
                {"pid": project_id, "eid": ent_id, "title": b.title, "loc": b.location, "intent": b.intent, "lsi": lsi_json, "tone": b.tone}
            ).scalar()
            
            inserted_briefs.append({
                "id": brief_id,
                "title": b.title,
                "primary_entity": b.primary_entity,
                "location": b.location,
                "intent": b.intent,
                "lsi_keywords": b.lsi_keywords,
                "information_gain": "Extracted competitive gap analysis.",
                "tone": b.tone
            })
    logging.info(f" -> Generated {len(inserted_briefs)} briefs and saved to content_briefs.")

    # ==========================================
    # 4. Execute Writer Agent
    # ==========================================
    logging.info("4. Triggering Writer Agent for all generated briefs using AEO Master Prompt...")
    # llm already initialized above using Groq
    
    for brief in inserted_briefs:
        logging.info(f" -> Writing article: {brief['title']}")
        try:
            # We use the native generate_article which applies MASTER_AEO_SYSTEM_PROMPT
            article_content = writer.generate_article(llm, brief)
            
            if article_content:
                with engine.begin() as conn:
                    # Update content_brief
                    conn.execute(
                        text("UPDATE content_briefs SET status = 'completed', markdown_content = :md WHERE id = :id"),
                        {"md": article_content, "id": brief["id"]}
                    )
                    # Insert into published_articles with status pending_review
                    conn.execute(
                        text("""
                            INSERT INTO published_articles (brief_id, url, status)
                            VALUES (:bid, :url, 'pending_review')
                        """),
                        {"bid": brief["id"], "url": f"/articles/{brief['id']}-draft"}
                    )
                logging.info(f"    [Success] Article saved to published_articles (pending_review).")
            else:
                logging.warning(f"    [Warning] Writer returned empty for {brief['id']}")
        except Exception as e:
            logging.error(f"    [Error] Writer failed for {brief['id']}: {e}")

    logging.info("==========================================")
    logging.info("Strata Autonomous Loop Initialization Complete!")
    logging.info("Check your Supabase dashboard to verify data flow.")

if __name__ == "__main__":
    run_loop()
