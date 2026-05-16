from fastapi import FastAPI, HTTPException, BackgroundTasks, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl
import sqlite3
import logging
import os
import psycopg2
from sqlalchemy import create_engine, text
import hmac
import hashlib
from dotenv import load_dotenv
import sys
sys.path.insert(0, os.path.dirname(__file__))

# Import modules from our engine
import strategist
import writer
import router
import tasks
from llm_provider import get_llm

load_dotenv()

app = FastAPI(title="GEO Engine API", description="API Bridge for the Autonomous Authority Engine")
logging.basicConfig(level=logging.INFO)

# Allow Next.js frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Configuration & DB Connection ---
DB_HOST = os.environ.get("DB_HOST")
DB_PORT = int(os.environ.get("DB_PORT", "6543"))
DB_NAME = os.environ.get("DB_NAME", "postgres")
DB_USER = os.environ.get("DB_USER")
DB_PASSWORD = os.environ.get("DB_PASSWORD")
DB_URL = os.environ.get("DATABASE_URL")
USE_POSTGRES = bool(DB_HOST and DB_USER and DB_PASSWORD) or bool(DB_URL)

def get_db_conn():
    if DB_HOST and DB_USER and DB_PASSWORD:
        return psycopg2.connect(host=DB_HOST, port=DB_PORT, dbname=DB_NAME, user=DB_USER, password=DB_PASSWORD, sslmode="require")
    if DB_URL:
        return psycopg2.connect(DB_URL)
    return sqlite3.connect(os.path.join(os.path.dirname(__file__), "..", "graph.db"))

def get_sqla_engine():
    from sqlalchemy.pool import NullPool
    if DB_HOST and DB_USER and DB_PASSWORD:
        def creator():
            return psycopg2.connect(host=DB_HOST, port=DB_PORT, dbname=DB_NAME, user=DB_USER, password=DB_PASSWORD, sslmode="require")
        return create_engine("postgresql+psycopg2://", creator=creator, poolclass=NullPool)
    if DB_URL:
        return create_engine(DB_URL)
    db_path = os.path.join(os.path.dirname(__file__), "..", "graph.db")
    return create_engine(f"sqlite:///{db_path}")

# --- Pydantic Models ---
class StrategyRequest(BaseModel):
    location: str
    provider: str = "groq" # Route to groq by default for speed

class WriterRequest(BaseModel):
    provider: str = "mistral" # Route to mistral/gemini for complex logic

class RouterRequest(BaseModel):
    target_cms: str = "wordpress"

class VampireRequest(BaseModel):
    target_url: HttpUrl
    location: str

class ToneUpdateRequest(BaseModel):
    brief_id: int
    tone: str

# --- API Endpoints ---

class InitializeRequest(BaseModel):
    tenant_name: str = "Vee Clothing"
    target_location: str = "Lagos"
    target_domain: str = "https://example.com"
    provider: str = "groq"

# --- API Endpoints ---

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "GEO Engine is online"}

@app.post("/api/initialize")
def initialize_project(req: InitializeRequest, background_tasks: BackgroundTasks):
    """
    Full Initialization Loop:
    Creates a tenant, runs extraction, generates 5 briefs via Strategist,
    and writes all articles via the Writer Agent.
    """
    import json as _json
    import re as _re
    import requests as _requests
    from bs4 import BeautifulSoup

    def run_init():
        engine = get_sqla_engine()
        llm = get_llm(provider=req.provider)

        def extract_json_array(text):
            start = text.find('[')
            if start == -1:
                return None
            depth = 0
            for i, ch in enumerate(text[start:], start):
                if ch == '[': depth += 1
                elif ch == ']':
                    depth -= 1
                    if depth == 0:
                        return text[start:i+1]
            return None

        try:
            # 1. Create Tenant
            with engine.begin() as conn:
                result = conn.execute(text(
                    "INSERT INTO projects (name, target_location) VALUES (:name, :loc) RETURNING id"
                ), {"name": req.tenant_name, "loc": req.target_location})
                project_id = result.scalar()
            logging.info(f"[INIT] Tenant '{req.tenant_name}' created: {project_id}")

            # 2. Extraction
            try:
                resp = _requests.get(req.target_domain, timeout=5)
                soup = BeautifulSoup(resp.text, 'html.parser')
                text_chunk = ' '.join(soup.stripped_strings)[:2000]
            except Exception:
                text_chunk = f"{req.tenant_name} provides premium services in {req.target_location}."

            raw = llm.generate(
                "You are a semantic knowledge graph engineer. Return only valid JSON.",
                f"Extract 5-8 semantic triplets from this text as a JSON array: [{{'subject','predicate','object','weight'}}]\nText: {text_chunk}",
                task_type="extract", project_id=str(project_id)
            )
            triplets = []
            try:
                js = extract_json_array(raw)
                if js:
                    triplets = _json.loads(js)
            except Exception:
                pass
            if not triplets:
                triplets = [
                    {"subject": req.tenant_name, "predicate": "provides_service", "object": "Premium Service", "weight": 0.9},
                    {"subject": req.tenant_name, "predicate": "located_in", "object": req.target_location, "weight": 1.0},
                ]
            with engine.begin() as conn:
                for t in triplets:
                    subj = t.get('subject', req.tenant_name)
                    obj = t.get('object', 'Service')
                    pred = t.get('predicate', 'provides')
                    wt = t.get('weight', 1.0)
                    sid = conn.execute(text("INSERT INTO entities (project_id, name) VALUES (:p,:n) ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"), {"p": project_id, "n": subj}).scalar()
                    oid = conn.execute(text("INSERT INTO entities (project_id, name) VALUES (:p,:n) ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"), {"p": project_id, "n": obj}).scalar()
                    conn.execute(text("INSERT INTO relationships (project_id, subject_id, predicate, object_id, weight) VALUES (:p,:s,:pr,:o,:w) ON CONFLICT DO NOTHING"), {"p": project_id, "s": sid, "pr": pred, "o": oid, "w": wt})
            logging.info(f"[INIT] {len(triplets)} triplets inserted.")

            # 3. Strategist
            briefs_raw = llm.generate(
                "You are a programmatic SEO engine. Return ONLY a valid JSON array, no other text.",
                f'Generate 5 high-intent SEO article briefs for {req.tenant_name} in {req.target_location}. Return JSON array with keys: title, primary_entity, location, intent, lsi_keywords.',
                task_type="strategize", project_id=str(project_id)
            )
            briefs_list = []
            try:
                js = extract_json_array(briefs_raw)
                if js:
                    briefs_list = _json.loads(js)[:5]
            except Exception:
                pass
            if not briefs_list:
                briefs_list = [{"title": f"Guide to {req.tenant_name} in {req.target_location} Part {i+1}", "primary_entity": req.tenant_name, "location": req.target_location, "intent": "Transactional", "lsi_keywords": []} for i in range(5)]

            inserted_briefs = []
            with engine.begin() as conn:
                from strategist import infer_tone
                for b in briefs_list:
                    tone = b.get("tone")
                    if not tone:
                        tone = infer_tone(b.get("title", ""), b.get("intent", ""))
                    eid = conn.execute(text("SELECT id FROM entities WHERE name=:n AND project_id=:p LIMIT 1"), {"n": b.get("primary_entity", req.tenant_name), "p": project_id}).scalar()
                    bid = conn.execute(text("INSERT INTO content_briefs (project_id, primary_entity_id, title, location, intent, lsi_keywords, tone, status) VALUES (:p,:e,:t,:l,:i,:lsi,:tone,'draft') RETURNING id"),
                        {"p": project_id, "e": eid, "t": b.get("title"), "l": b.get("location", req.target_location), "i": b.get("intent", "Transactional"), "lsi": _json.dumps(b.get("lsi_keywords", [])), "tone": tone}).scalar()
                    inserted_briefs.append({"id": bid, "title": b.get("title"), "primary_entity": b.get("primary_entity", req.tenant_name), "location": b.get("location", req.target_location), "intent": b.get("intent"), "lsi_keywords": b.get("lsi_keywords", []), "information_gain": "", "tone": tone})
            logging.info(f"[INIT] {len(inserted_briefs)} briefs created.")

            # 4. Writer
            import writer as _writer
            for brief in inserted_briefs:
                content = _writer.generate_article(llm, brief)
                if content:
                    with engine.begin() as conn:
                        conn.execute(text("UPDATE content_briefs SET status='completed', markdown_content=:c WHERE id=:id"), {"c": content, "id": brief["id"]})
                        conn.execute(text("INSERT INTO published_articles (brief_id, url, status) VALUES (:b,:u,'pending_review')"), {"b": brief["id"], "u": f"/articles/{brief['id']}-draft"})
            logging.info(f"[INIT] Initialization complete for project {project_id}.")

        except Exception as e:
            logging.error(f"[INIT] Failed: {e}")

    background_tasks.add_task(run_init)
    return {"status": "accepted", "message": f"Initialization started for '{req.tenant_name}' in {req.target_location}. Check Supabase in ~60s."}



@app.post("/api/strategy/generate")
def generate_strategy(req: StrategyRequest, background_tasks: BackgroundTasks):
    """
    Phase 2 API: The Content Strategist
    Identifies Pillar entities and generates Content Briefs for a location.
    """
    def run_strategy():
        engine = get_sqla_engine()
        try:
            # We ensure the table exists (sqlite version, or expect supabase to have it)
            if not USE_POSTGRES:
                strategist.setup_content_table(engine)
            
            power_nodes = strategist.get_power_nodes(engine)
            if not power_nodes:
                logging.warning("No entities found in the graph.")
                return

            llm = get_llm(provider=req.provider)

            for node_id, node_name, degree, facts in power_nodes:
                if node_name.lower() == req.location.lower():
                    continue
                
                # generate_briefs now uses the LLMProvider directly for cross-model compatibility
                brief_queue = strategist.generate_briefs(llm, node_name, req.location)
                if brief_queue:
                    # Use SQLAlchemy to unify placeholders and prevent SQL injection
                    import json
                    import random
                    available_facts = [f.strip() for f in (facts or "").split(";") if f.strip()]
                    engine = get_sqla_engine()
                    with engine.begin() as sqla_conn:
                        for brief in brief_queue.briefs:
                            lsi_json = json.dumps(brief.lsi_keywords)
                            selected_facts = random.sample(available_facts, min(2, len(available_facts))) if available_facts else []
                            gain_text = "\n".join([f"- {f}" for f in selected_facts])
                            sqla_conn.execute(text("""
                                INSERT INTO content_briefs (primary_entity_id, title, location, intent, lsi_keywords, information_gain, status)
                                VALUES (:entity_id, :title, :location, :intent, :lsi, :gain, 'draft')
                            """), {
                                "entity_id": node_id, "title": brief.title, "location": brief.location, 
                                "intent": brief.intent, "lsi": lsi_json, "gain": gain_text
                            })
        except Exception as e:
            logging.error(f"Strategy generation error: {e}")
            try:
                import admin_logger
                admin_logger.log_activity(None, "ERROR", f"Strategy generation failed: {str(e)}", severity="error")
            except:
                pass

    background_tasks.add_task(run_strategy)
    return {"status": "accepted", "message": f"Strategy generation for {req.location} initiated in background using {req.provider}."}

@app.post("/api/writer/generate")
def execute_writer(req: WriterRequest, background_tasks: BackgroundTasks):
    """
    Module 5 API: The Writer Agent
    Processes the next draft in the queue.
    """
    def run_writer():
        engine = get_sqla_engine()
        try:
            if not USE_POSTGRES:
                writer.ensure_content_column(engine)
            
            # Fetch next brief using SQLAlchemy to unify dialect parameters
            with engine.begin() as sqla_conn:
                row = sqla_conn.execute(text("""
                    SELECT id, title, primary_entity_id, location, intent, lsi_keywords, information_gain, tone
                    FROM content_briefs
                    WHERE status = 'draft'
                    ORDER BY id ASC
                    LIMIT 1
                """)).fetchone()
                
                if not row:
                    logging.info("No drafts found in queue.")
                    return

                entity_id = row.primary_entity_id
                entity_name = sqla_conn.execute(text("SELECT name FROM entities WHERE id = :id"), {"id": entity_id}).scalar()
                
                brief = {
                    'id': row.id,
                    'title': row.title,
                    'primary_entity': entity_name,
                    'location': row.location,
                    'intent': row.intent,
                    'lsi_keywords': row.lsi_keywords,
                    'information_gain': row.information_gain,
                    'tone': getattr(row, 'tone', 'informational') or 'informational'
                }

                llm = get_llm(provider=req.provider)
                article_content = writer.generate_article(llm, brief)
                
                if article_content:
                    sqla_conn.execute(text("UPDATE content_briefs SET status = 'completed', markdown_content = :content WHERE id = :id"), 
                        {"content": article_content, "id": brief['id']})
                    
                    # We could also save to disk as before
                    os.makedirs("published", exist_ok=True)
                    with open(os.path.join("published", f"article_brief_{brief['id']}.md"), "w", encoding="utf-8") as f:
                        f.write(article_content)

        except Exception as e:
            logging.error(f"Writer error: {e}")
            try:
                import admin_logger
                admin_logger.log_activity(None, "ERROR", f"Writer failed: {str(e)}", severity="error")
            except:
                pass

    background_tasks.add_task(run_writer)
    return {"status": "accepted", "message": f"Writer agent initiated in background using {req.provider}."}

@app.post("/api/writer/set-tone")
def set_brief_tone(req: ToneUpdateRequest):
    engine = get_sqla_engine()
    try:
        with engine.begin() as conn:
            conn.execute(text("UPDATE content_briefs SET tone = :tone WHERE id = :id"), {"tone": req.tone, "id": req.brief_id})
        return {"status": "success", "message": f"Tone for brief {req.brief_id} updated to {req.tone}"}
    except Exception as e:
        logging.error(f"Set tone error: {e}")
        return {"status": "error", "message": str(e)}

@app.post("/api/router/deploy")
def execute_router(req: RouterRequest, background_tasks: BackgroundTasks):
    """
    Phase 4 API: The Deployment Router
    Pushes completed articles to the designated CMS.
    """
    def run_router():
        engine = get_sqla_engine()
        try:
            if not USE_POSTGRES:
                router.ensure_cms_columns(engine)

            with engine.begin() as sqla_conn:
                briefs = sqla_conn.execute(text("""
                    SELECT id, title, markdown_content, cms_target, cms_credentials
                    FROM content_briefs
                    WHERE status = 'completed'
                """)).fetchall()

            if not briefs:
                logging.info("No completed briefs ready for deployment.")
                return
                
            from adapters.wordpress import WordPressAdapter
            from adapters.webflow import WebflowAdapter
            
            adapters = {
                'wordpress': WordPressAdapter(),
                'webflow': WebflowAdapter()
            }
            
            with engine.begin() as sqla_conn:
                for row in briefs:
                    brief_id, title, md_content, target, creds_json = row.id, row.title, row.markdown_content, row.cms_target, row.cms_credentials
                    
                    target_cms = target or req.target_cms
                    import json
                    credentials = json.loads(creds_json) if creds_json else {}
                    
                    clean_markdown, schema_json = router.split_aeo_payload(md_content)
                    import markdown
                    html_body = markdown.markdown(clean_markdown)
                    
                    # Inject attribution breadcrumb
                    html_body = router.inject_attribution_breadcrumb(html_body, brief_id)
                    
                    payload = {
                        "id": brief_id,
                        "title": title,
                        "content": html_body,
                        "schema": schema_json,
                        "raw_markdown": md_content
                    }
                    
                    adapter = adapters.get(target_cms)
                    if adapter:
                        success = adapter.deploy(payload, credentials)
                        if success:
                            sqla_conn.execute(text("UPDATE content_briefs SET status = 'published' WHERE id = :id"), {"id": brief_id})
                    else:
                        logging.error(f"No adapter found for target: {target_cms}")
        except Exception as e:
            logging.error(f"Router error: {e}")
            try:
                import admin_logger
                admin_logger.log_activity(None, "ERROR", f"Router failed: {str(e)}", severity="error")
            except:
                pass

    background_tasks.add_task(run_router)
    return {"status": "accepted", "message": f"Router initiated in background targeting {req.target_cms}."}

@app.post("/api/vampire/analyze")
def run_vampire_pipeline(req: VampireRequest):
    """
    Module 6 API: The Vampire Pipeline
    Scrapes a competitor, runs differential analysis, and queues content.
    """
    # We call the Celery task asynchronously using .delay()
    tasks.vampire_pipeline.delay(str(req.target_url), req.location)
    return {"status": "accepted", "message": f"Vampire pipeline started against {req.target_url}"}

@app.post("/webhooks/paystack")
async def paystack_webhook(request: Request):
    """
    Revenue Attribution Webhook: Catches Paystack charge.success events
    and attributes revenue back to the specific Strata asset.
    """
    # 1. Verify Webhook Signature
    signature = request.headers.get("x-paystack-signature")
    if not signature:
        raise HTTPException(status_code=401, detail="Missing signature header")

    payload_bytes = await request.body()
    secret_key = os.environ.get("PAYSTACK_SECRET_KEY", "").encode("utf-8")
    
    expected_signature = hmac.new(secret_key, payload_bytes, hashlib.sha512).hexdigest()
    if not hmac.compare_digest(expected_signature, signature):
        raise HTTPException(status_code=401, detail="Invalid signature")

    try:
        import json
        payload = json.loads(payload_bytes.decode("utf-8"))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON payload")
        
    if payload.get('event') == 'charge.success':
        data = payload.get('data', {})
        amount = data.get('amount', 0) / 100  # Convert from Kobo to Naira
        metadata = data.get('metadata', {})
        
        if metadata.get('referrer_engine') == 'strata':
            article_id = metadata.get('article_id')
            
            if article_id and str(article_id) != "direct_entry":
                engine = get_sqla_engine()
                try:
                    with engine.begin() as sqla_conn:
                        try:
                            sqla_conn.execute(text("UPDATE published_articles SET total_revenue = COALESCE(total_revenue, 0) + :amt WHERE id = :id"), {"amt": amount, "id": article_id})
                        except Exception:
                            if not USE_POSTGRES:
                                # Fallback for local SQLite development schema migration
                                sqla_conn.execute(text("ALTER TABLE published_articles ADD COLUMN total_revenue NUMERIC DEFAULT 0"))
                                sqla_conn.execute(text("UPDATE published_articles SET total_revenue = COALESCE(total_revenue, 0) + :amt WHERE id = :id"), {"amt": amount, "id": article_id})
                    logging.info(f"Successfully attributed ₦{amount} to Article #{article_id}")
                except Exception as e:
                    logging.error(f"Webhook DB processing error: {e}")
            
    return {"status": "success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
