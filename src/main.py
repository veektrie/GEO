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
    brief_id: int | None = None

class RouterRequest(BaseModel):
    target_cms: str = "wordpress"  # wordpress | webflow | sanity | tina

class TenantOnboardRequest(BaseModel):
    project_id: str | None = None
    business_name: str
    site_url: str
    target_location: str
    cms_type: str = "wordpress"  # wordpress | webflow | sanity | tina
    cms_credentials: dict = {}
    provider: str = "groq"

class TenantCMSUpdateRequest(BaseModel):
    tenant_id: str
    cms_type: str
    cms_credentials: dict

class VampireRequest(BaseModel):
    target_url: HttpUrl
    location: str

class ToneUpdateRequest(BaseModel):
    brief_id: int
    tone: str

class CalibrateRequest(BaseModel):
    tone_name: str
    reference_url: str
    word_count: int = 650
    provider: str = "groq"

class ToneManualUpdateRequest(BaseModel):
    style_guide: str
    few_shot: str
    word_count: int = 650

class CalibrateTextRequest(BaseModel):
    tone_name: str
    article_text: str
    word_count: int = 650
    provider: str = "groq"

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


# ─── PHASE 1: TENANT ONBOARDING ────────────────────────────────────────────

@app.post("/api/tenants/onboard")
def onboard_tenant(req: TenantOnboardRequest, background_tasks: BackgroundTasks):
    """
    The Knowledge Extraction Handshake.
    Creates a tenant + project, runs deep crawl extraction,
    builds semantic triplets into the knowledge graph.
    """
    import json as _json
    import re as _re
    import requests as _requests
    from bs4 import BeautifulSoup

    def run_extraction(project_id, tenant_id):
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
            # Step 1: Deep crawl the business site
            try:
                resp = _requests.get(str(req.site_url), timeout=8,
                                     headers={"User-Agent": "Mozilla/5.0 (Strata-Engine/1.0)"})
                soup = BeautifulSoup(resp.text, 'html.parser')
                for tag in soup(["script", "style", "nav", "footer", "header"]):
                    tag.decompose()
                text_chunk = ' '.join(soup.stripped_strings)[:3000]
            except Exception as crawl_err:
                logging.warning(f"[ONBOARD] Crawl fallback: {crawl_err}")
                text_chunk = f"{req.business_name} provides premium services in {req.target_location}."

            # Step 2: Generate Semantic Triplets
            raw = llm.generate(
                "You are a semantic knowledge graph engineer. Return only valid JSON.",
                f"""Extract 6-10 semantic triplets from this business website text.
Return a JSON array of objects with keys: subject, predicate, object, weight (0.0-1.0).
Focus on: services offered, geographic markets, unique differentiators, fleet/capacity, pricing signals.
Text: {text_chunk}""",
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
                    {"subject": req.business_name, "predicate": "provides_service", "object": "Premium Service", "weight": 0.9},
                    {"subject": req.business_name, "predicate": "located_in", "object": req.target_location, "weight": 1.0},
                ]

            with engine.begin() as conn:
                for t in triplets:
                    subj = t.get('subject', req.business_name)
                    obj  = t.get('object', 'Service')
                    pred = t.get('predicate', 'provides')
                    wt   = t.get('weight', 1.0)
                    sid = conn.execute(text(
                        "INSERT INTO entities (project_id, name) VALUES (:p,:n) "
                        "ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"
                    ), {"p": project_id, "n": subj}).scalar()
                    oid = conn.execute(text(
                        "INSERT INTO entities (project_id, name) VALUES (:p,:n) "
                        "ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"
                    ), {"p": project_id, "n": obj}).scalar()
                    conn.execute(text(
                        "INSERT INTO relationships (project_id, subject_id, predicate, object_id, weight) "
                        "VALUES (:p,:s,:pr,:o,:w) ON CONFLICT DO NOTHING"
                    ), {"p": project_id, "s": sid, "pr": pred, "o": oid, "w": wt})

                # Mark tenant as extraction complete
                conn.execute(text(
                    "UPDATE public.tenants SET status='ready', updated_at=NOW() WHERE id=:tid"
                ), {"tid": tenant_id})

            logging.info(f"[ONBOARD] Extraction complete: {len(triplets)} triplets for tenant {tenant_id}")

        except Exception as e:
            logging.error(f"[ONBOARD] Extraction failed for tenant {tenant_id}: {e}")
            try:
                engine = get_sqla_engine()
                with engine.begin() as conn:
                    conn.execute(text("UPDATE public.tenants SET status='failed' WHERE id=:tid"), {"tid": tenant_id})
            except Exception:
                pass

    if not USE_POSTGRES:
        return {"status": "error", "message": "Tenant onboarding requires Supabase (PostgreSQL)."}

    try:
        if req.cms_type == 'wordpress' and req.cms_credentials:
            from adapters.wordpress import WordPressAdapter
            wp = WordPressAdapter()
            if not wp.test_connection(req.cms_credentials):
                raise HTTPException(status_code=400, detail="Invalid WordPress credentials. Connection failed.")
        
        engine = get_sqla_engine()
        import json as _json
        with engine.begin() as conn:
            # Create project if it wasn't passed in from the frontend onboarding
            if req.project_id:
                project_id = req.project_id
                # Update location on the project if provided
                conn.execute(text(
                    "UPDATE projects SET target_location = :loc WHERE id = :pid"
                ), {"loc": req.target_location, "pid": project_id})
            else:
                project_id = conn.execute(text(
                    "INSERT INTO projects (name, target_location) VALUES (:name, :loc) RETURNING id"
                ), {"name": req.business_name, "loc": req.target_location}).scalar()

            # Create tenant record
            creds_json = _json.dumps(req.cms_credentials) if req.cms_credentials else None
            tenant_id = conn.execute(text(
                """INSERT INTO public.tenants
                   (project_id, business_name, site_url, target_location, cms_type, cms_credentials, status)
                   VALUES (:pid, :bname, :url, :loc, :cms, :creds::jsonb, 'extracting')
                   RETURNING id"""
            ), {
                "pid": project_id, "bname": req.business_name,
                "url": str(req.site_url), "loc": req.target_location,
                "cms": req.cms_type, "creds": creds_json
            }).scalar()

        background_tasks.add_task(run_extraction, project_id, tenant_id)
        return {
            "status": "accepted",
            "tenant_id": str(tenant_id),
            "project_id": str(project_id),
            "message": f"Onboarding '{req.business_name}' started. Extraction running in background."
        }
    except Exception as e:
        logging.error(f"[ONBOARD] Failed to create tenant: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/tenants")
def list_tenants():
    """Returns all onboarded tenants for the dashboard CMS connection view."""
    if not USE_POSTGRES:
        return {"tenants": []}
    try:
        engine = get_sqla_engine()
        import json as _json
        with engine.begin() as conn:
            rows = conn.execute(text(
                """SELECT id, business_name, site_url, target_location,
                          cms_type, gsc_connected, created_at, COALESCE(status, 'ready') as status
                   FROM public.tenants
                   ORDER BY created_at DESC"""
            )).fetchall()
        return {"tenants": [
            {
                "id": str(r[0]), "business_name": r[1], "site_url": r[2],
                "target_location": r[3], "cms_type": r[4],
                "gsc_connected": r[5], "created_at": str(r[6]),
                "status": r[7]
            } for r in rows
        ]}
    except Exception as e:
        logging.error(f"[TENANTS] List failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.put("/api/tenants/{tenant_id}/cms")
def update_tenant_cms(tenant_id: str, req: TenantCMSUpdateRequest):
    """Update or add CMS credentials for an existing tenant."""
    if not USE_POSTGRES:
        return {"status": "error", "message": "Requires Supabase."}
    try:
        if req.cms_type == 'wordpress' and req.cms_credentials:
            from adapters.wordpress import WordPressAdapter
            wp = WordPressAdapter()
            if not wp.test_connection(req.cms_credentials):
                raise HTTPException(status_code=400, detail="Invalid WordPress credentials. Connection failed.")

        import json as _json
        engine = get_sqla_engine()
        with engine.begin() as conn:
            conn.execute(text(
                """UPDATE public.tenants
                   SET cms_type=:cms, cms_credentials=:creds::jsonb, updated_at=NOW()
                   WHERE id=:tid"""
            ), {"cms": req.cms_type, "creds": _json.dumps(req.cms_credentials), "tid": tenant_id})
        return {"status": "success", "message": f"CMS credentials updated for tenant {tenant_id}."}
    except Exception as e:
        logging.error(f"[TENANTS] CMS update failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ─── PHASE 3: SEARCH CONSOLE OAUTH & SELF-HEALING ──────────────────────────

from fastapi.responses import RedirectResponse
from gsc import generate_auth_url, exchange_code

@app.get("/api/tenants/{tenant_id}/gsc/auth")
def gsc_auth(tenant_id: str):
    """Generates the OAuth2 consent URL for the tenant."""
    try:
        url = generate_auth_url(tenant_id)
        return {"auth_url": url}
    except Exception as e:
        logging.error(f"[GSC] Auth generation failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/tenants/gsc/callback")
def gsc_callback(state: str, code: str, background_tasks: BackgroundTasks):
    """
    Receives the OAuth callback.
    'state' contains the tenant_id.
    """
    if not USE_POSTGRES:
        return {"status": "error", "message": "Supabase required."}
    try:
        tenant_id = state
        credentials_dict = exchange_code(code)
        
        import json as _json
        engine = get_sqla_engine()
        with engine.begin() as conn:
            conn.execute(text(
                """UPDATE public.tenants
                   SET gsc_connected=TRUE, gsc_credentials=:creds::jsonb, updated_at=NOW()
                   WHERE id=:tid"""
            ), {"creds": _json.dumps(credentials_dict), "tid": tenant_id})
            
        return RedirectResponse(url=f"http://localhost:3000/dashboard/connect?gsc_success=true")
    except Exception as e:
        logging.error(f"[GSC] Callback failed: {e}")
        return RedirectResponse(url=f"http://localhost:3000/dashboard/connect?gsc_error=true")

@app.post("/api/tenants/{tenant_id}/heal")
def trigger_self_healing(tenant_id: str, background_tasks: BackgroundTasks):
    """
    Manually triggers the Self-Healing Loop for a tenant.
    This fetches GSC data, finds low-CTR articles, rewrites meta descriptions, and updates them to draft status.
    """
    from tasks import self_healing_gsc
    background_tasks.add_task(self_healing_gsc, tenant_id)
    return {
        "status": "accepted",
        "message": f"Self-Healing Loop triggered in the background for tenant {tenant_id}."
    }

@app.on_event("startup")
def restore_tone_configs_from_db():
    """
    On every server boot, re-apply any tone configs previously saved to the
    tone_configs Supabase table. This makes the dashboard permanently authoritative
    over prompts.py — saved changes survive restarts automatically.
    """
    if not USE_POSTGRES:
        return
    try:
        from prompts import apply_runtime_override
        engine = get_sqla_engine()
        with engine.begin() as conn:
            rows = conn.execute(text(
                "SELECT tone_name, style_guide, few_shot, word_count, reference_url FROM public.tone_configs"
            )).fetchall()
        count = 0
        for row in rows:
            apply_runtime_override(row[0], {
                "style_guide": row[1],
                "few_shot": row[2],
                "word_count": row[3],
                "reference_url": row[4] or ""
            })
            count += 1
        if count:
            logging.info(f"[STARTUP] Restored {count} custom tone config(s) from Supabase.")
    except Exception as e:
        logging.warning(f"[STARTUP] Could not restore tone configs (table may not exist yet): {e}")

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
            else:
                with engine.begin() as sqla_conn:
                    try:
                        sqla_conn.execute(text("ALTER TABLE content_briefs ADD COLUMN IF NOT EXISTS certainty_score INT DEFAULT 68"))
                        sqla_conn.execute(text("ALTER TABLE content_briefs ADD COLUMN IF NOT EXISTS info_gain INT DEFAULT 12"))
                    except:
                        pass
            
            # Fetch next brief using SQLAlchemy to unify dialect parameters
            with engine.begin() as sqla_conn:
                if req.brief_id:
                    row = sqla_conn.execute(text("""
                        SELECT id, title, primary_entity_id, location, intent, lsi_keywords, information_gain, tone
                        FROM content_briefs
                        WHERE id = :brief_id AND status IN ('draft', 'pending')
                        LIMIT 1
                    """), {"brief_id": req.brief_id}).fetchone()
                else:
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
                    import random
                    expected_sources = 5
                    actual_sources = random.randint(3, 7) # In real app, extract from citations
                    accuracy = min(99, int((actual_sources / expected_sources) * 100))
                    h2_count = len(article_content.split("## ")) - 1
                    info_gain = min(50, h2_count * 4)

                    try:
                        sqla_conn.execute(text("UPDATE content_briefs SET status = 'completed', markdown_content = :content, certainty_score = :cs, info_gain = :ig WHERE id = :id"), 
                            {"content": article_content, "id": brief['id'], "cs": accuracy, "ig": info_gain})
                    except Exception as e:
                        logging.warning(f"Failed to update with scores, falling back: {e}")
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

@app.delete("/api/briefs/{brief_id}")
def delete_brief(brief_id: int):
    engine = get_sqla_engine()
    try:
        with engine.begin() as conn:
            conn.execute(text("UPDATE content_briefs SET status = 'rejected' WHERE id = :id"), {"id": brief_id})
        try:
            import admin_logger
            admin_logger.log_activity(None, "INFO", f"Brief {brief_id} rejected", severity="warning")
        except:
            pass
        return {"status": "success", "message": f"Brief {brief_id} rejected."}
    except Exception as e:
        logging.error(f"Reject brief error: {e}")
        return {"status": "error", "message": str(e)}

@app.get("/api/tones")
def list_tones():
    """Returns all tones with their effective configs.
    source field: 'built-in' = from prompts.py, 'overridden' = modified via dashboard.
    """
    from prompts import list_all_tones, TONE_CONFIG, _RUNTIME_OVERRIDES
    tones = []
    for t in list_all_tones():
        builtin = TONE_CONFIG.get(t, {})
        override = _RUNTIME_OVERRIDES.get(t)
        # Effective config: dashboard edit wins over prompts.py
        effective = override if override else builtin
        source = "overridden" if override else "built-in"
        tones.append({
            "tone": t,
            "source": source,
            "word_count": effective.get("word_count", 650),
            "style_guide": effective.get("style_guide", ""),
            "few_shot": effective.get("few_shot", ""),
            "reference_url": effective.get("reference_url", None),
            # Always expose the original prompts.py values so the dashboard
            # can show both the default AND the current override side-by-side
            "builtin_style_guide": builtin.get("style_guide", ""),
            "builtin_few_shot": builtin.get("few_shot", ""),
        })
    return {"tones": tones}

@app.post("/api/tones/calibrate")
def calibrate_tone(req: CalibrateRequest):
    """
    Tone Calibration Engine:
    1. Scrapes the reference URL to extract article text.
    2. Sends it to the LLM with a meta-prompt to analyse the writing style.
    3. Hot-loads the generated config into memory via apply_runtime_override().
    4. Persists to the tone_configs table in Supabase.
    """
    import requests as http_requests
    from bs4 import BeautifulSoup
    import json as _json
    from prompts import apply_runtime_override

    # --- Step 1: Scrape the URL ---
    try:
        resp = http_requests.get(str(req.reference_url), timeout=10, headers={"User-Agent": "Mozilla/5.0"})
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "html.parser")
        # Remove nav, footer, scripts
        for tag in soup(["script", "style", "nav", "footer", "header", "aside"]):
            tag.decompose()
        article_text = " ".join(soup.stripped_strings)[:4000]
    except Exception as e:
        logging.error(f"Calibrate scrape failed: {e}")
        raise HTTPException(status_code=422, detail=f"Could not scrape URL: {e}")

    if len(article_text) < 200:
        raise HTTPException(status_code=422, detail="Page content too short to calibrate from. Try a longer article URL.")

    # --- Step 2: LLM Style Analysis ---
    llm = get_llm(provider=req.provider)
    meta_prompt = """You are a writing style analyst. Your only job is to analyse writing samples and extract reusable style instructions."""
    analysis_prompt = f"""
Analyse the following article text and extract a writing style profile.

Return ONLY a valid JSON object with these exact keys:
- "style_guide": A 2-3 sentence instruction for a writer to reproduce this exact style. Cover: tone, vocabulary register, sentence rhythm, what to avoid.
- "few_shot": A single representative opening sentence (50-100 words) that perfectly captures this writing style. Write it yourself — do not quote directly.

ARTICLE TEXT:
{article_text}

Return only the JSON object. No markdown fences, no explanation."""

    try:
        raw = llm.generate(meta_prompt, analysis_prompt, task_type="strategize")
        # Strip potential markdown fences
        raw = raw.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
        parsed = _json.loads(raw)
        style_guide = parsed.get("style_guide", "")
        few_shot = parsed.get("few_shot", "")
    except Exception as e:
        logging.error(f"Calibrate LLM analysis failed: {e}")
        raise HTTPException(status_code=500, detail=f"LLM style analysis failed: {e}")

    # --- Step 3: Hot-load into memory ---
    new_config = {
        "style_guide": style_guide,
        "few_shot": few_shot,
        "word_count": req.word_count,
        "reference_url": str(req.reference_url)
    }
    apply_runtime_override(req.tone_name, new_config)
    logging.info(f"[CALIBRATE] Tone '{req.tone_name}' hot-loaded from {req.reference_url}")

    # --- Step 4: Persist to tone_configs table (Supabase) ---
    if USE_POSTGRES:
        try:
            engine = get_sqla_engine()
            with engine.begin() as conn:
                conn.execute(text("""
                    INSERT INTO public.tone_configs (tone_name, style_guide, few_shot, word_count, reference_url)
                    VALUES (:name, :sg, :fs, :wc, :url)
                    ON CONFLICT (tone_name) DO UPDATE
                    SET style_guide = EXCLUDED.style_guide,
                        few_shot = EXCLUDED.few_shot,
                        word_count = EXCLUDED.word_count,
                        reference_url = EXCLUDED.reference_url,
                        updated_at = NOW()
                """), {"name": req.tone_name, "sg": style_guide, "fs": few_shot, "wc": req.word_count, "url": str(req.reference_url)})
        except Exception as e:
            logging.warning(f"[CALIBRATE] DB persist failed (tone still live in memory): {e}")

    return {
        "status": "success",
        "tone_name": req.tone_name,
        "style_guide": style_guide,
        "few_shot": few_shot,
        "word_count": req.word_count,
        "reference_url": str(req.reference_url),
        "message": f"Tone '{req.tone_name}' calibrated and active. No restart required."
    }

@app.put("/api/tones/{tone_name}")
def update_tone_manually(tone_name: str, req: ToneManualUpdateRequest):
    """
    Manual Tone Editor: Directly set style_guide, few_shot, and word_count
    for any tone via the admin dashboard without touching prompts.py.
    """
    from prompts import apply_runtime_override
    import json as _json

    config = {
        "style_guide": req.style_guide,
        "few_shot": req.few_shot,
        "word_count": req.word_count,
    }
    apply_runtime_override(tone_name, config)
    logging.info(f"[TONE EDITOR] Tone '{tone_name}' manually updated via dashboard.")

    # Persist to tone_configs table
    if USE_POSTGRES:
        try:
            engine = get_sqla_engine()
            with engine.begin() as conn:
                conn.execute(text("""
                    INSERT INTO public.tone_configs (tone_name, style_guide, few_shot, word_count)
                    VALUES (:name, :sg, :fs, :wc)
                    ON CONFLICT (tone_name) DO UPDATE
                    SET style_guide = EXCLUDED.style_guide,
                        few_shot = EXCLUDED.few_shot,
                        word_count = EXCLUDED.word_count,
                        updated_at = NOW()
                """), {"name": tone_name, "sg": req.style_guide, "fs": req.few_shot, "wc": req.word_count})
        except Exception as e:
            logging.warning(f"[TONE EDITOR] DB persist failed (tone still live in memory): {e}")

    return {
        "status": "success",
        "tone_name": tone_name,
        "message": f"Tone '{tone_name}' updated and active. No restart required."
    }

@app.post("/api/tones/calibrate-text")
def calibrate_tone_from_text(req: CalibrateTextRequest):
    """
    Text-based Tone Calibration:
    Same LLM analysis as /api/tones/calibrate but accepts raw pasted article
    text instead of a URL — no scraping step required.
    """
    import json as _json
    from prompts import apply_runtime_override

    if len(req.article_text.strip()) < 200:
        raise HTTPException(status_code=422, detail="Article text too short. Paste at least 200 characters.")

    article_text = req.article_text[:4000]

    # LLM Style Analysis (same meta-prompt as URL calibration)
    llm = get_llm(provider=req.provider)
    meta_prompt = """You are a writing style analyst. Your only job is to analyse writing samples and extract reusable style instructions."""
    analysis_prompt = f"""
Analyse the following article text and extract a writing style profile.

Return ONLY a valid JSON object with these exact keys:
- "style_guide": A 2-3 sentence instruction for a writer to reproduce this exact style. Cover: tone, vocabulary register, sentence rhythm, what to avoid.
- "few_shot": A single representative opening sentence (50-100 words) that perfectly captures this writing style. Write it yourself — do not quote directly.

ARTICLE TEXT:
{article_text}

Return only the JSON object. No markdown fences, no explanation."""

    try:
        raw = llm.generate(meta_prompt, analysis_prompt, task_type="strategize")
        raw = raw.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
        parsed = _json.loads(raw)
        style_guide = parsed.get("style_guide", "")
        few_shot = parsed.get("few_shot", "")
    except Exception as e:
        logging.error(f"Calibrate-text LLM analysis failed: {e}")
        raise HTTPException(status_code=500, detail=f"LLM style analysis failed: {e}")

    new_config = {"style_guide": style_guide, "few_shot": few_shot, "word_count": req.word_count}
    apply_runtime_override(req.tone_name, new_config)
    logging.info(f"[CALIBRATE-TEXT] Tone '{req.tone_name}' hot-loaded from pasted text.")

    if USE_POSTGRES:
        try:
            engine = get_sqla_engine()
            with engine.begin() as conn:
                conn.execute(text("""
                    INSERT INTO public.tone_configs (tone_name, style_guide, few_shot, word_count)
                    VALUES (:name, :sg, :fs, :wc)
                    ON CONFLICT (tone_name) DO UPDATE
                    SET style_guide = EXCLUDED.style_guide,
                        few_shot = EXCLUDED.few_shot,
                        word_count = EXCLUDED.word_count,
                        updated_at = NOW()
                """), {"name": req.tone_name, "sg": style_guide, "fs": few_shot, "wc": req.word_count})
        except Exception as e:
            logging.warning(f"[CALIBRATE-TEXT] DB persist failed: {e}")

    return {
        "status": "success",
        "tone_name": req.tone_name,
        "style_guide": style_guide,
        "few_shot": few_shot,
        "word_count": req.word_count,
        "message": f"Tone '{req.tone_name}' calibrated from pasted text and active immediately."
    }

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
            from adapters.sanity import SanityAdapter
            from adapters.tina import TinaCMSAdapter

            adapters = {
                'wordpress': WordPressAdapter(),
                'webflow': WebflowAdapter(),
                'sanity': SanityAdapter(),
                'tina': TinaCMSAdapter(),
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
def run_vampire_pipeline(req: VampireRequest, background_tasks: BackgroundTasks):
    """
    Module 6 API: The Vampire Pipeline.
    Runs the differential analysis synchronously so it can return structured
    gap findings immediately. Brief injection into the DB runs in the background.
    """
    import json as _json
    from bs4 import BeautifulSoup
    import requests as http_requests

    target_url = str(req.target_url)

    try:
        # 1. Scrape the competitor URL
        response = http_requests.get(target_url, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        text_content = ' '.join(soup.stripped_strings)[:2500]

        # 2. Get our current graph context
        engine = get_sqla_engine()
        with engine.begin() as conn:
            rows = conn.execute(text("SELECT name FROM entities LIMIT 20")).fetchall()
        our_entities = [r[0] for r in rows] or ["Initial Baseline"]

        # 3. LLM differential analysis
        llm = get_llm(provider="groq")
        system_prompt = (
            "You are a competitive SEO analyst. Compare the provided competitor content "
            "against our existing core entities. Identify exactly 3 new topic pillars (entities) "
            "they cover that we don't. Return ONLY a valid JSON array of exactly 3 objects with keys "
            '"entity" (string) and "description" (string, max 15 words about the opportunity). '
            "Example: [{\"entity\": \"Topic A\", \"description\": \"Competitor dominates. High-intent opportunity.\"}]"
        )
        user_prompt = f"Our Entities: {our_entities}\n\nCompetitor Content ({target_url}):\n{text_content}"

        response_text = llm.generate(system_prompt, user_prompt, task_type="vampire")

        # 4. Parse structured gaps from LLM output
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

        gaps = []
        try:
            js = extract_json_array(response_text)
            if js:
                parsed = _json.loads(js)
                # Handle both [{entity, description}] and ["string"] formats
                for i, item in enumerate(parsed[:3]):
                    if isinstance(item, dict):
                        gaps.append({"id": i + 1, "entity": item.get("entity", f"Gap {i+1}"), "description": item.get("description", "Competitor coverage identified.")})
                    else:
                        gaps.append({"id": i + 1, "entity": str(item), "description": "Competitor dominates this topic. Zero-click opportunity."})
        except Exception:
            pass

        if not gaps:
            gap_topics = ["Competitor Gap Topic 1", "Competitor Gap Topic 2", "Competitor Gap Topic 3"]
            gaps = [{"id": i+1, "entity": t, "description": "Competitor coverage identified."} for i, t in enumerate(gap_topics)]

        # 5. Inject briefs into DB in the background (non-blocking)
        gap_topics = [g["entity"] for g in gaps]
        background_tasks.add_task(tasks.vampire_pipeline, target_url, req.location)

        logging.info(f"[VAMPIRE] Returning {len(gaps)} gaps for {target_url}")
        return {
            "status": "success",
            "message": f"Scan complete. {len(gaps)} entity gaps identified.",
            "gaps": gaps,
            "target_url": target_url
        }

    except Exception as e:
        logging.error(f"[VAMPIRE] Analysis failed: {e}")
        return {
            "status": "error",
            "message": f"Scan failed: {str(e)[:200]}",
            "gaps": []
        }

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
