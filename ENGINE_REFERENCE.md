# GEO Engine — Complete Reference Manual

> **Version:** Strata Engine v2.0  
> **Purpose:** Permanent internal reference for how the engine was built, what every module does, how data flows, and what decisions were made. If you can read this, you understand the whole system.

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Architecture at a Glance](#2-architecture-at-a-glance)
3. [Technology Stack](#3-technology-stack)
4. [Module-by-Module Reference](#4-module-by-module-reference)
   - 4.1 [main.py — API Gateway](#41-mainpy--api-gateway)
   - 4.2 [deep_research.py — The Intelligence Agent](#42-deep_researchpy--the-intelligence-agent)
   - 4.3 [strategist.py — The Content Strategist](#43-strategistpy--the-content-strategist)
   - 4.4 [writer.py — The Writer Agent](#44-writerpy--the-writer-agent)
   - 4.5 [prompts.py — The Prompt Factory](#45-promptspy--the-prompt-factory)
   - 4.6 [router.py — The Deployment Router](#46-routerpy--the-deployment-router)
   - 4.7 [linker.py — The Link Wheel](#47-linkerpy--the-link-wheel)
   - 4.8 [llm_provider.py — Agnostic Intelligence Layer](#48-llm_providerpy--agnostic-intelligence-layer)
   - 4.9 [celery_app.py — The Background Scheduler](#49-celery_apppy--the-background-scheduler)
   - 4.10 [tasks.py — All Celery Tasks](#410-taskspy--all-celery-tasks)
   - 4.11 [gsc.py — Google Search Console OAuth](#411-gscpy--google-search-console-oauth)
   - 4.12 [admin_logger.py — Instrumentation Layer](#412-admin_loggerpy--instrumentation-layer)
   - 4.13 [agents/editor.py — The Editor Agent](#413-agentseditorpy--the-editor-agent)
   - 4.14 [services/billing.py — Credit Ledger](#414-servicesbillingpy--credit-ledger)
5. [Adapters — CMS Delivery Layer](#5-adapters--cms-delivery-layer)
   - 5.1 [WordPress Adapter](#51-wordpress-adapter)
   - 5.2 [Webflow Adapter](#52-webflow-adapter)
   - 5.3 [Sanity Adapter](#53-sanity-adapter)
   - 5.4 [TinaCMS Adapter](#54-tinacms-adapter)
   - 5.5 [Blockchain Adapter](#55-blockchain-adapter)
6. [The Knowledge Graph — Data Model](#6-the-knowledge-graph--data-model)
7. [The Full Pipeline — End-to-End Flow](#7-the-full-pipeline--end-to-end-flow)
8. [Autonomous Maintenance Loops](#8-autonomous-maintenance-loops)
9. [The Billing System](#9-the-billing-system)
10. [The Tone Library (17 Tones)](#10-the-tone-library-17-tones)
11. [API Endpoint Reference](#11-api-endpoint-reference)
12. [Environment Variables](#12-environment-variables)
13. [Database Tables](#13-database-tables)
14. [Design Decisions & Intentional Trade-offs](#14-design-decisions--intentional-trade-offs)

---

## 1. System Overview

The GEO Engine (internally: **Strata Autonomous Authority Engine**) is a multi-tenant, AI-driven content production and deployment system. Its purpose is to:

1. **Research** a business's online presence, market perception, and competitive landscape using a 4-layer research pipeline.
2. **Build a Knowledge Graph** of semantic entity relationships from that research.
3. **Generate high-intent, location-targeted content briefs** from the most connected nodes in the graph.
4. **Write authoritative, AEO-compliant articles** using a configurable tone system, augmented with RAG (Retrieval-Augmented Generation) context from the knowledge graph.
5. **Automatically deploy** those articles to any connected CMS (WordPress, Webflow, Sanity, TinaCMS) after an optional editorial review.
6. **Self-heal** underperforming content using live Google Search Console data.
7. **Refresh** the knowledge graph monthly to reflect market changes.

The system is designed to run autonomously — a human only needs to configure a tenant once, and the engine handles the rest on a schedule.

---

## 2. Architecture at a Glance

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js Dashboard)                │
│                         dashboard/ — Next.js + Sanity CMS           │
└──────────────────────────┬──────────────────────────────────────────┘
                           │  HTTP / SSE
┌──────────────────────────▼──────────────────────────────────────────┐
│                    FASTAPI GATEWAY (src/main.py)                     │
│   - REST API (all /api/* routes)                                     │
│   - SSE streaming (/api/tenants/{id}/research/stream)               │
│   - Startup hooks (restore tone configs from DB)                    │
└──┬───────────┬────────────┬────────────┬───────────────────────────┘
   │           │            │            │
   ▼           ▼            ▼            ▼
deep_      strategist   writer.py    router.py
research   .py          (Writer      (CMS
.py        (Brief       Agent)       Adapter
(4-layer   Generator)               Dispatcher)
Research
Agent)
   │                               │
   ▼                               ▼
Knowledge Graph              CMS Adapters
(PostgreSQL/SQLite)          wordpress / webflow
entities + relationships     sanity / tina / blockchain
                                        │
                           ┌────────────▼────────────┐
                           │    Celery + Redis        │
                           │  Background Task Queue   │
                           │  - Vampire Pipeline      │
                           │  - Monthly Graph Refresh │
                           │  - GSC Self-Healing      │
                           │  - Billing Tasks         │
                           └─────────────────────────┘
```

**Data stores used:**
| Store | Purpose |
|---|---|
| PostgreSQL (Supabase) | Primary: all entity data, briefs, tenants, billing, logs |
| SQLite (`graph.db`) | Local dev fallback when no Supabase credentials are set |
| Redis | Research progress caching, billing balance cache (fast path) |
| SQLite (`celery_*.sqlite`) | Celery broker/result backend in local dev |

---

## 3. Technology Stack

| Layer | Technology | Why |
|---|---|---|
| API Framework | FastAPI (Python) | Async-ready, automatic OpenAPI docs, Pydantic validation |
| Background Jobs | Celery + Celery Beat | Distributed task queue, cron scheduling without infrastructure complexity |
| Message Broker | Redis (prod) / SQLite (dev) | Graceful local fallback; Redis used in production on Render |
| Database ORM | SQLAlchemy (text queries) | Raw SQL control with connection pooling; no ORM magic |
| Primary DB | PostgreSQL via Supabase | pgvector for RAG embeddings, RLS, and hosted infrastructure |
| LLM Clients | OpenAI-compatible SDK | Single SDK routed to Groq / Gemini / Mistral / OpenAI |
| Web Scraping | requests + BeautifulSoup | Lightweight; headless browser not needed for text extraction |
| Monitoring | Sentry SDK | Backend error tracking; only activated when `SENTRY_DSN` is set |
| Embeddings | OpenAI `text-embedding-3-small` | 1536-dimension vectors; mock fallback if key is absent |
| Frontend | Next.js 14 + Sanity | Server components; Sanity used for marketing CMS layer |
| Deployment | Render (backend) + Vercel (frontend) | `Procfile` for Render; `vercel.json` for Next.js |

---

## 4. Module-by-Module Reference

### 4.1 `main.py` — API Gateway

**File:** `src/main.py` (~2,200 lines)

This is the **entry point** for the entire backend. It is a FastAPI application that:

- Exposes all `POST /api/*` and `GET /api/*` routes
- Imports and coordinates every other engine module
- Handles DB connection (Postgres/SQLite dual-mode)
- Runs startup hooks (restoring tone configs from DB)

#### Key Design Decisions in `main.py`

**Dual-mode database (`get_db_conn` / `get_sqla_engine`):**
```
if DB_HOST and DB_USER and DB_PASSWORD → psycopg2 to Supabase (SSL required)
elif DB_URL → psycopg2 via DATABASE_URL
else → SQLite (graph.db) with WAL mode enabled
```
This allows the engine to run locally without any cloud credentials, while production uses Supabase automatically.

**`ensure_project_settings_table()` and `ensure_project_columns()`** run at startup to apply forward-compatible schema migrations without a migration framework. They use `CREATE TABLE IF NOT EXISTS` and `ALTER TABLE ... ADD COLUMN` wrapped in try/except, so they are safe to run on every boot.

**`restore_tone_configs_from_db()`** is an `@app.on_event("startup")` hook. Every time the server boots, it reads the `tone_configs` Supabase table and calls `apply_runtime_override()` on each row, making the dashboard permanently authoritative over the prompt system. Tone calibrations survive server restarts because they are stored in the DB, not just in memory.

**CORS:** Allows all origins in dev (`"*"`) — this should be locked down in production to the specific Vercel domain.

---

### 4.2 `deep_research.py` — The Intelligence Agent

**File:** `src/deep_research.py` (~842 lines)

This is the **most critical module** in the engine. It builds the Knowledge Graph by running a 4-layer concurrent research pipeline before any content is created.

#### The 4 Research Layers

| Layer | Function | Source | Blocking? |
|---|---|---|---|
| 1 — Site Crawl | `layer1_site_crawl()` | Company's own domain (homepage + /about, /services, /product, /solutions, /platform, /how-it-works) | **Yes** — runs first |
| 2 — Search Expansion | `layer2_search_expansion()` | Google CSE API → DuckDuckGo HTML fallback | No (concurrent) |
| 3 — Registry | `layer3_registry_crawl()` | OpenCorporates API | No (concurrent) |
| 4 — Founder Voice | `layer4_founder_voice()` | Twitter/X API v2 → returns mock data if no bearer token | No (concurrent) |

**Why Layer 1 is blocking:** The site crawl infers the company's industry using a fast LLM call (`_infer_industry()`). This 3-5 word industry label is injected into the Layer 2 search queries as a suffix, dramatically improving search result relevance for obscure companies with low search footprint. Layers 2, 3, and 4 then run concurrently via `ThreadPoolExecutor(max_workers=3)` with a 30-second timeout.

#### Synthesis → Triplets

After all layers return, `synthesize_triplets()` is called:
1. Merges all successful layer texts into one composite document (max 8000 chars)
2. Sends it to the LLM with `DEEP_RESEARCH_EXTRACTION_PROMPT` (defined in `prompts.py`)
3. The LLM returns a JSON array of **semantic triplets**: `{subject, predicate, object, confidence, source}`
4. The engine validates each triplet against a **predicate whitelist** of 14 allowed predicates (e.g., `provides_service`, `solves_friction`, `targets_market_segment`). Any hallucinated predicate is normalized to `provides_service`.
5. Each triplet is SHA-256 hashed (`_triplet_hash()`) to a 16-char key for **deduplication** — so monthly re-runs don't inflate the graph with duplicates.

#### Uniqueness Scoring

After synthesis, `_apply_uniqueness_scores()` calls the PostgreSQL function `get_triplet_uniqueness(object, predicate)` to penalize generic triplets that appear across many tenants (e.g., "provides_service: IT consulting"). The formula:
```
new_confidence = (llm_confidence × 0.7) + (uniqueness_score × 0.3)
```
This means a highly generic fact has its confidence score reduced even if the LLM was certain about it.

#### RAG Embedding Storage

After synthesis, `embed_and_store_research_results()` chunks the raw layer texts (800-char chunks with 150-char overlap) and stores OpenAI `text-embedding-3-small` vectors into `knowledge_graph_embeddings` (PostgreSQL with pgvector). These are used by the Writer Agent at article generation time.

#### Redis Progress Streaming

During the research run, `_flush_progress()` writes intermediate state (`layers_hit`, `status`) to Redis at `research_progress:{tenant_id}`. The FastAPI SSE endpoint `/api/tenants/{id}/research/stream` polls this key every second and pushes events to the frontend to animate the onboarding progress UI. Falls back to polling the `research_runs` table directly if Redis is unavailable.

#### The `ALLOWED_PREDICATES` Whitelist

```python
ALLOWED_PREDICATES = [
    "provides_service", "located_in", "solves_friction",
    "targets_market_segment", "contrarian_positioning",
    "funding_stage", "headcount_band", "founding_year",
    "competitive_alternative_to", "pain_point_category",
    "geographic_focus", "differentiator", "pricing_model", "serves_industry"
]
```
This is intentional. By restricting what predicates the LLM can emit, the Knowledge Graph remains consistent and queryable. Without a whitelist, each LLM call would invent its own predicate vocabulary, making graph traversal impossible.

---

### 4.3 `strategist.py` — The Content Strategist

**File:** `src/strategist.py` (~297 lines)

Takes the Knowledge Graph and produces a **Content Brief Queue** — the roadmap of articles to write.

#### Power Nodes (Degree Centrality)

`get_power_nodes()` identifies the most connected entities in the graph:
```sql
SELECT e.id, e.name,
  (COALESCE(sub_deg.cnt, 0) + COALESCE(obj_deg.cnt, 0)) AS degree,
  e.proprietary_facts
FROM entities e
LEFT JOIN (SELECT subject_id, COUNT(*) cnt FROM relationships GROUP BY subject_id) sub_deg ON e.id = sub_deg.subject_id
LEFT JOIN (SELECT object_id, COUNT(*) cnt FROM relationships GROUP BY object_id) obj_deg ON e.id = obj_deg.object_id
ORDER BY degree DESC LIMIT 3
```
An entity that appears as both subject and object in many relationships has high degree centrality — it is a "Pillar" topic. The engine generates content about the top 3 pillars first because they represent the most defensible topical authority.

#### Brief Generation

`generate_briefs(llm, entity_name, location)` asks the LLM to produce 3 content briefs per pillar entity, each with: `title`, `primary_entity`, `location`, `intent`, `lsi_keywords[]`, and `tone`. The LLM must return a JSON array.

#### Tone Inference

`infer_tone(title, intent)` uses a rule-based pattern matcher as a fallback when the LLM doesn't assign a tone or assigns an invalid one. It checks title keywords against 17 tone categories (e.g., "buy" → `sales`, "research" → `academic`, "luxury" → `deluxe`).

#### Brief Storage

`save_briefs()` inserts each brief into `content_briefs` table with `status = 'draft'`. It also randomly selects 2 proprietary facts from the entity's `proprietary_facts` column and stores them as `information_gain` — these are injected into the article prompt to guarantee Information Gain differentiation vs. competitor content.

---

### 4.4 `writer.py` — The Writer Agent

**File:** `src/writer.py` (~171 lines)

Pulls the next `'draft'` brief from the queue and generates a full article.

#### RAG Retrieval

Before generating, `retrieve_rag_context()` uses pgvector cosine similarity (`<=>` operator) to fetch the 4 most semantically relevant research chunks from `knowledge_graph_embeddings` for the given brief title. These chunks are injected into the writer prompt under `SEMANTIC KNOWLEDGE GRAPH CONTEXT (RAG retrieved sources)`.

This means articles are grounded in the actual research data collected during onboarding, not just the LLM's parametric knowledge.

#### The Write Call

`generate_article()` constructs the final prompt with:
- **System instruction:** the full AEO prompt from `get_aeo_prompt(title, tone)` (see `prompts.py`)
- **User prompt:** brief data, LSI keywords, brand voice override, negative keywords, RAG context, editor feedback (if this is a rewrite), and the proprietary facts for Information Gain

The LLM generates:
1. A full Markdown article following the **DAN Framework** (Definition → Application → Nuance) under each H2
2. A JSON-LD `FAQPage` schema block at the end of the article

#### Article Storage

`save_article()` updates `content_briefs.status` to `'completed'` and writes the markdown to `published/article_brief_{id}.md`. This local file is a human-readable backup.

---

### 4.5 `prompts.py` — The Prompt Factory

**File:** `src/prompts.py` (~223 lines)

Central prompt repository. Contains:

1. **`DEEP_RESEARCH_EXTRACTION_PROMPT`** — the synthesis prompt for the research agent. Instructs the LLM to extract the "hidden architecture" of a company from multi-source research data. Returns a JSON array of triplets.

2. **`TONE_CONFIG`** — a dictionary of 17+ tone profiles. Each profile contains:
   - `style_guide`: the writing constraint
   - `few_shot`: a ~2-sentence example at the exact register
   - `word_count`: target article length

3. **`get_aeo_prompt(topic, tone_type)`** — the main Prompt Factory. Builds a full system instruction by merging the tone's `style_guide` and `few_shot` with the universal **AEO Structural Rules** (`_AEO_STRUCTURE`), which enforce:
   - DAN Framework per H2 section
   - Information Gain via proprietary data injection
   - Internal link bracket placeholders for the Linker Agent
   - Mandatory FAQ JSON-LD output

4. **`_RUNTIME_OVERRIDES`** — an in-memory dict populated at startup from the `tone_configs` Supabase table. When `get_aeo_prompt()` is called, it checks `_RUNTIME_OVERRIDES` first, then `TONE_CONFIG`. This means dashboard-calibrated tones override the hardcoded defaults without a code deploy.

5. **`apply_runtime_override(tone_name, config)`** — called by `/api/tones/calibrate` to hot-load a new tone into memory.

---

### 4.6 `router.py` — The Deployment Router

**File:** `src/router.py` (~240 lines)

Dispatches completed (and approved) articles to the correct CMS via the Adapter pattern.

#### AEO Payload Splitting

`split_aeo_payload(raw_markdown)` separates the LLM output into two parts:
- **Article body** — clean Markdown (converted to HTML via the `markdown` library)
- **Schema markup** — the `<script type="application/ld+json">` FAQ block

These are sent to the CMS separately: the body goes into post content, the schema goes into the post meta fields.

#### Revenue Attribution Breadcrumbs

`inject_attribution_breadcrumb(html_content, article_id)` appends `?ref_article={article_id}` to every `href` in the article body. This creates a tracking parameter that can be used to attribute revenue or conversion events back to the specific article that drove the traffic.

#### Adapter Dispatch

The router maintains an adapter map and calls `adapter.deploy(payload, credentials)`:
```python
adapters = {
    'wordpress': WordPressAdapter(),
    'webflow': WebflowAdapter(),
    'sanity': SanityAdapter(),
    'tina': TinaCMSAdapter(),
}
```
The correct adapter is selected based on the `cms_target` field of the content brief (which inherits from the project's `cms_type` configured during tenant onboarding).

---

### 4.7 `linker.py` — The Link Wheel

**File:** `src/linker.py` (~169 lines)

Automatically injects internal links into completed articles to strengthen the site's topical authority graph.

#### How It Works

1. `get_linkable_entities()` fetches entities that have a live published URL (`published_url IS NOT NULL`), ordered by degree centrality (most connected entities = highest-priority link targets = Pillar pages).
2. `inject_links()` scans each article line-by-line with these rules:
   - **Skip headers** (`#`) — protects structural SEO
   - **Skip lines already containing links** — prevents nested links
   - **Case-insensitive word-boundary regex** — matches `Corporate Identity Apparel` without matching `apparel` inside another word
   - **First occurrence only** per entity — prevents link spam
   - **Max 4 links per article** by default

The Writer Agent marks entities with bracket notation `[Entity Name]` during writing, and the Linker replaces these with live `[Entity Name](url)` markdown links.

#### Self-Healing Link Graph (Monthly Cron)

The `heal_link_graph` Celery task re-runs the linker on all completed articles that haven't been linked yet (`is_linked = FALSE`). This runs on the 1st of each month so that new pillar pages added after old articles were written get retroactively linked.

---

### 4.8 `llm_provider.py` — Agnostic Intelligence Layer

**File:** `src/llm_provider.py` (~239 lines)

A unified wrapper over multiple LLM providers, all exposed through the OpenAI-compatible SDK.

#### Supported Providers

| Provider | Model | Use Case |
|---|---|---|
| `groq` (default) | `llama-3.3-70b-versatile` | High-speed tasks: strategy, vampire analysis |
| `gemini` | `gemini-2.5-flash` | Complex reasoning tasks |
| `mistral` | `mistral-large-latest` | Writing tasks (complex, nuanced output) |
| `openai` | `gpt-4o` | Fallback / explicit selection |

All providers use `OpenAI(api_key=..., base_url=...)` — this is the **OpenAI-compatible routing pattern**. Each provider exposes an OpenAI-format endpoint, so a single SDK handles all of them.

#### Multi-Provider Fallback Chain

`generate()` implements automatic fallback:
1. Try the requested provider
2. On transient error (429, 500, 503, connection error): retry up to 3 times with exponential backoff (`1s → 2s → 4s + jitter`)
3. If the provider fails entirely: move to next configured provider in `fallback_order`
4. If ALL providers fail: return `_mock_response()` (never crashes the pipeline)

`_get_configured_fallbacks()` filters the fallback list to only providers that have API keys set in env, so missing keys don't waste retry attempts.

#### Embeddings

`embed_text(text)` uses `text-embedding-3-small` (1536 dimensions) via OpenAI. Falls back to `_mock_embedding()` which generates a deterministic mock vector via SHA-256 hashing — this means RAG will still work in dev (albeit with random similarity scores).

#### Token Logging

After every successful LLM call, `log_token_usage()` is called from `admin_logger.py` via a background thread to record provider, model, token counts, estimated cost (USD), task type, and project ID. Zero overhead on the main path.

---

### 4.9 `celery_app.py` — The Background Scheduler

**File:** `src/celery_app.py` (~58 lines)

Defines the Celery application and its scheduled (cron) tasks.

#### Broker Configuration

```
Priority: REDIS_URL → CELERY_BROKER_URL → sqla+sqlite:///celery_broker.sqlite
```
In production (Render), `REDIS_URL` is set automatically. In local dev, falls back to SQLite so no Redis installation is needed.

#### Scheduled Tasks (Celery Beat)

| Task | Schedule | Purpose |
|---|---|---|
| `heal_link_graph` | 1st of month, 00:00 UTC | Re-injects internal links into all unlinked articles |
| `refresh_all_knowledge_graphs` | 1st of month, 02:00 UTC | Runs deep research for all eligible tenants (offset by 2h to avoid DB contention with link graph) |
| `billing_grant_monthly_credits` | 1st of month, 01:00 UTC | Resets/grants monthly credits to all active wallets |
| `billing_low_balance_sweep` | Daily, 06:00 UTC | Checks for wallets below threshold, triggers Paystack auto top-ups |
| `sync_gsc_analytics_all_tenants` | Daily, 04:00 UTC | Pulls GSC click/CTR data and triggers self-healing for underperforming articles |

---

### 4.10 `tasks.py` — All Celery Tasks

**File:** `src/tasks.py` (~931 lines)

All background tasks live here. Key tasks:

#### `vampire_pipeline(target_url, location, project_id)`

The **Competitor Intelligence** task. Flow:
1. Scrapes the competitor URL with BeautifulSoup (first 2,500 chars)
2. Fetches the tenant's current Power Nodes from the knowledge graph
3. Calls Groq LLM to identify **3 knowledge gap topics** the competitor covers that the tenant doesn't
4. Inserts the gap topics as `competitive_alternative_to` relationships in the knowledge graph
5. Generates 3 content briefs per gap topic using `strategist.generate_briefs()` and injects them into the queue with `status = 'draft'`

This is what the dashboard "Vampire" feature triggers — it turns competitor content into your content roadmap automatically.

#### `heal_link_graph(project_id)` 

Monthly link injection cron (described in §4.7).

#### `self_healing_gsc(tenant_id)`

**GSC Self-Healing Loop**:
1. Fetches tenant GSC credentials from DB
2. Calls `gsc.fetch_underperforming_articles()` — articles with position ≤ 10.5 AND CTR < 2% AND impressions > 100
3. For each underperforming article, finds the associated brief in DB
4. Uses Groq LLM to rewrite the meta description (max 155 chars) to be more click-driving
5. Updates `meta_description` in DB and resets `status = 'draft'` for re-deployment

#### `sync_gsc_analytics_all_tenants()`

Daily sweep that syncs `clicks`, `impressions`, `ctr`, `position` from GSC back into `published_articles` table for all tenants with GSC credentials.

#### `refresh_all_knowledge_graphs()`

Monthly re-research for all tenants with `monthly_refresh_enabled = TRUE` and `last_research_at < NOW() - INTERVAL '25 days'`. Runs `run_deep_research_agent()` for each eligible tenant and upserts new triplets with dedup protection.

#### `run_research_task(tenant_id, triggered_by)` 

Celery-wrapped version of `run_deep_research_agent()`. Used when the dashboard manually triggers a research refresh (`/api/tenants/{id}/research/refresh`). Runs in background, so the HTTP request returns immediately with `status: "accepted"`.

#### `billing_grant_monthly_credits()` / `billing_low_balance_sweep()`

See §9 — The Billing System.

#### `anchor_content_task_celery(brief_id, html_body)`

Runs blockchain content anchoring in the background via the `blockchain` adapter. Triggered after an article is deployed.

---

### 4.11 `gsc.py` — Google Search Console OAuth

**File:** `src/gsc.py` (~115 lines)

Handles the full Google OAuth2 flow for Search Console access.

#### OAuth Flow
1. `generate_auth_url(tenant_id)` — builds the Google consent URL with `state=tenant_id` for attribution
2. User clicks the link, grants access, Google redirects to `/api/tenants/gsc/callback`
3. `exchange_code(code)` — exchanges the authorization code for refresh/access tokens
4. Tokens stored in `public.tenants.gsc_credentials` as JSONB

#### `fetch_underperforming_articles(credentials_dict, site_url)`

Queries the GSC Search Analytics API for the last 28 days (with 2-day delay for GSC data availability) and filters for articles where:
- **Position ≤ 10.5** (Page 1 of Google)
- **CTR < 2%** (visible but not compelling enough to click)
- **Impressions > 100** (statistically significant — avoids noise)

This is the "Strata Threshold" — articles that rank but don't convert represent the highest-ROI rewriting opportunity.

---

### 4.12 `admin_logger.py` — Instrumentation Layer

**File:** `src/admin_logger.py` (~209 lines)

Fire-and-forget logging layer. Every write is dispatched in a daemon background thread — zero latency impact on the main engine.

Writes to three Supabase tables:

| Table | Trigger | Key Fields |
|---|---|---|
| `admin_token_logs` | Every `llm.generate()` call | provider, model, prompt_tokens, completion_tokens, estimated_cost_usd, task_type |
| `admin_activity_log` | Key task milestones | event_type (RESEARCH/WRITE/DEPLOY/CRAWL/LINK/HEAL/ERROR), message, severity, payload |
| `deployment_logs` | Every CMS push | adapter_type, success, article_url, brief_id, status_code |

The activity log is what populates the "Live Activity Feed" in the dashboard.

#### Cost Rate Table

```python
COST_RATES = {
    ("groq",    "llama3-70b-8192"):       (0.59,  0.79),   # ($/1M input, $/1M output)
    ("gemini",  "gemini-1.5-pro"):        (1.25,  5.00),
    ("mistral", "mistral-large-latest"):  (2.00,  6.00),
    ("openai",  "gpt-4o"):                (2.50, 10.00),
}
```
Cost is estimated at log time. This gives the admin dashboard a real-time cost breakdown per task type and per tenant.

---

### 4.13 `agents/editor.py` — The Editor Agent

**File:** `src/agents/editor.py` (~107 lines)

An automated quality gate between the Writer Agent and the Deployment Router.

`EditorAgent.critique(title, content, primary_entity, lsi_keywords, brand_voice, negative_keywords)` sends the generated article to the LLM for evaluation against:
1. **Authority** — factual depth, no generic SEO fluff
2. **Structure** — proper markdown hierarchy, no TBD placeholders
3. **Keyword Adherence** — LSI keywords naturally present
4. **Brand Compliance** — follows brand_voice, no banned keywords
5. **Zero-Click capture** — structured definitions and explanations

Returns `{"approved": bool, "feedback": str}`.

**If rejected:** the feedback is saved back to the brief's `editor_feedback` column and re-injected into the next write call under `PREVIOUS EDITOR REJECTION FEEDBACK (You MUST address these numbered corrections)`.

**Safe fallback:** If the LLM or JSON parsing fails, the editor defaults to `approved: True` so the pipeline is never permanently blocked by an infrastructure error.

---

### 4.14 `services/billing.py` — Credit Ledger

**File:** `src/services/billing.py` (~304 lines)

See §9 for full billing documentation.

---

## 5. Adapters — CMS Delivery Layer

All adapters extend `adapters/base.py` which defines the required `deploy(payload, credentials) -> bool` interface.

### 5.1 WordPress Adapter

**File:** `src/adapters/wordpress.py`

- Uses the **WordPress REST API** with HTTP Basic Auth (username + Application Password)
- Creates posts as `status: 'pending'` — **never auto-publishes**, preserving the Human-in-the-Loop review step
- Calls `_push_seo_meta()` to write Yoast SEO and RankMath meta fields (`_yoast_wpseo_metadesc`, `rank_math_description`, etc.)
- Stores the JSON-LD schema in `_strata_schema_markup` post meta
- `test_connection()` validates credentials before onboarding completes

### 5.2 Webflow Adapter

**File:** `src/adapters/webflow.py`

- Uses the Webflow CMS API v2
- Creates new CMS items in the target collection
- Requires: `api_token`, `collection_id`

### 5.3 Sanity Adapter

**File:** `src/adapters/sanity.py`

- Uses the Sanity Mutations API
- Creates draft documents in the configured Sanity dataset
- Supports structured portable text conversion from HTML

### 5.4 TinaCMS Adapter

**File:** `src/adapters/tina.py`

- Writes directly to the TinaCMS GraphQL API
- Creates Markdown files in the configured content path

### 5.5 Blockchain Adapter

**File:** `src/adapters/blockchain.py`

- Anchors article content hash on-chain for content provenance / intellectual property verification
- Called via Celery background task after deployment (`anchor_content_task_celery`)
- Cost: 20 credits per anchor

---

## 6. The Knowledge Graph — Data Model

The Knowledge Graph is stored in two PostgreSQL tables: `entities` and `relationships`.

### `entities`

| Column | Type | Description |
|---|---|---|
| `id` | BIGINT PK | Auto-increment |
| `project_id` | BIGINT | Tenant isolation — every entity belongs to one project |
| `name` | TEXT | Entity name (e.g., "Vee Clothing", "Corporate Identity Apparel", "Lagos") |
| `proprietary_facts` | TEXT | Semicolon-separated factual claims unique to this entity |

### `relationships`

| Column | Type | Description |
|---|---|---|
| `id` | BIGINT PK | Auto-increment |
| `project_id` | BIGINT | Tenant isolation |
| `subject_id` | BIGINT FK → entities | The "from" node |
| `predicate` | TEXT | Relationship type (from ALLOWED_PREDICATES whitelist) |
| `object_id` | BIGINT FK → entities | The "to" node |
| `weight` | FLOAT | Importance score (0.1–1.0) |
| `confidence` | FLOAT | LLM confidence × uniqueness multiplier |
| `source` | TEXT | Which research layer produced this: `site_crawl`, `search_expansion`, `registry`, `vampire`, `fallback` |
| `dedup_hash` | TEXT | 16-char SHA-256 hash of `subject|predicate|object` — unique per project for ON CONFLICT upsert |
| `last_refreshed_at` | TIMESTAMPTZ | Updated on every upsert — used by `graph_health` view for freshness tracking |

### Semantic Triplet Example

```
(Vee Clothing) --[solves_friction]--> (Unbranded corporate uniforms for mid-market Lagos firms)
(Vee Clothing) --[targets_market_segment]--> (SME corporate HR departments in Lagos Island)
(Vee Clothing) --[competitive_alternative_to]--> (Foreign fast-fashion bulk order suppliers)
(Vee Clothing) --[located_in]--> (Lagos, Nigeria)
```

### `graph_health` View

A PostgreSQL view that reports `total_triplets`, `fresh_triplets` (refreshed in the last 60 days), and `freshness_pct` per project. Used by the dashboard graph health widget.

---

## 7. The Full Pipeline — End-to-End Flow

```
User fills onboarding form
         │
         ▼
POST /api/tenants/onboard
         │
         ├─► [Step 0] Validate CMS credentials (WordPress connection test)
         │
         ├─► [Step 1] Create project + tenant record (status: 'researching')
         │            Open research_runs audit row (status: 'running')
         │
         ├─► [Step 2] run_deep_research_agent() ← BLOCKING
         │              │
         │              ├─► Layer 1: Site crawl (blocking)
         │              │     └─► _infer_industry() → inject into Layer 2 queries
         │              │
         │              ├─► Concurrent (ThreadPoolExecutor):
         │              │     ├─► Layer 2: Google CSE / DuckDuckGo
         │              │     ├─► Layer 3: OpenCorporates registry
         │              │     └─► Layer 4: Twitter/X API (or mock)
         │              │
         │              ├─► synthesize_triplets() → LLM → JSON array
         │              ├─► embed_and_store_research_results() → pgvector
         │              └─► _apply_uniqueness_scores() → confidence adjustment
         │
         ├─► [Step 3] Bulk-insert triplets with ON CONFLICT dedup
         │            Update tenant status: 'ready'
         │            Update research_runs: 'complete'
         │
         └─► Return: {tenant_id, project_id, knowledge_graph stats}

         ▼

Dashboard: User triggers strategy generation
         │
         ▼
POST /api/strategy/generate (or per-project endpoint)
         │
         ├─► strategist.get_power_nodes() → top 3 entities by degree centrality
         ├─► strategist.generate_briefs() → LLM → 3 briefs per pillar
         └─► strategist.save_briefs() → INSERT into content_briefs (status: 'draft')

         ▼

Dashboard: User triggers article writing
         │
         ▼
POST /api/write (or Celery task)
         │
         ├─► writer.get_next_brief() → fetch oldest 'draft' brief
         ├─► writer.retrieve_rag_context() → pgvector cosine search → 4 chunks
         ├─► writer.generate_article() → LLM → Markdown + JSON-LD
         │     (system prompt includes AEO structure, tone, brand voice,
         │      negative keywords, RAG context, editor feedback if rewrite)
         └─► writer.save_article() → status: 'completed', write to published/

         ▼

Optional: Editor review (agents/editor.py)
         │
         ├─► EditorAgent.critique() → LLM → {approved: bool, feedback: str}
         ├─► If rejected: save feedback, reset to 'draft', rewrite loop
         └─► If approved: status → 'approved'

         ▼

POST /api/route (or Celery task)
         │
         ├─► router.get_completed_briefs() → fetch 'approved' or 'completed' briefs
         ├─► router.split_aeo_payload() → separate body from JSON-LD schema
         ├─► router.inject_attribution_breadcrumb() → ?ref_article={id} in all hrefs
         ├─► adapter.deploy(payload, credentials) → CMS API push
         │     └─► WordPress: status: 'pending' (Human-in-the-Loop)
         └─► status → 'published', log to deployment_logs

         ▼

Ongoing (automated by Celery Beat):
         │
         ├─► Daily 04:00 UTC: GSC sync → self-healing rewrites
         ├─► Daily 06:00 UTC: Billing low-balance sweep → Paystack top-ups
         ├─► 1st of month 00:00: heal_link_graph → inject internal links
         ├─► 1st of month 01:00: billing_grant_monthly_credits → reset wallets
         └─► 1st of month 02:00: refresh_all_knowledge_graphs → re-research all tenants
```

---

## 8. Autonomous Maintenance Loops

The engine has **three self-correcting loops** that run without user input:

### Loop 1 — GSC Self-Healing (Daily)

**Trigger:** `sync_gsc_analytics_all_tenants` Celery task at 04:00 UTC  
**Target:** Articles with Position ≤ 10, CTR < 2%, Impressions > 100  
**Action:** LLM rewrites meta description → status reset to 'draft' → re-deployed to CMS  
**Logic:** An article that ranks on Page 1 but gets low clicks has a compelling title problem, not a ranking problem. The fix is a better meta description, not a full rewrite.

### Loop 2 — Link Wheel Healing (Monthly)

**Trigger:** `heal_link_graph` Celery task at 00:00 UTC on the 1st  
**Target:** All completed articles with `is_linked = FALSE`  
**Action:** Inject up to 4 internal links pointing to pillar pages by matching entity names  
**Logic:** New pillar content is published after supporting articles. Without the monthly heal, old articles would never point to new pillars, leaving authority orphaned.

### Loop 3 — Knowledge Graph Refresh (Monthly)

**Trigger:** `refresh_all_knowledge_graphs` at 02:00 UTC on the 1st  
**Target:** Tenants with `monthly_refresh_enabled = TRUE` and no research in the last 25 days  
**Action:** Full 4-layer deep research re-run → upsert triplets with dedup hash  
**Logic:** Markets change. A company's positioning, competitors, and service offerings evolve. The 25-day grace window prevents double-runs if onboarding happened mid-month.

---

## 9. The Billing System

**File:** `src/services/billing.py`

A hybrid credit system using Redis for fast balance checks and PostgreSQL as the immutable ledger.

### Plan Tiers

| Plan | Internal Name | Monthly Credits | Notes |
|---|---|---|---|
| Foundation Node | `operator` | 35,000 | ~15 full deployments/month |
| Growth Architect | `authority` | 150,000 | ~50 deployments + crawls; auto top-up enabled |
| Master Architect | `echelon` | Unlimited | No enforcement; wallet not checked |

### Credit Cost Table

| Operation | Credits |
|---|---|
| `article_generation` | 400 |
| `deep_research` | 1,500 |
| `competitor_crawl` | 3,000 |
| `editor_revision` | 200 |
| `blockchain_anchor` | 20 |

**Full deployment cost:** `deep_research (1,500) + article_generation (400) + editor_revision (200) + blockchain_anchor (20)` = **2,120 credits per article**

### Balance Check Architecture

```
check_balance() called
         │
         ├─► Redis GET strata:wallet:{tenant_id} → hit? return int immediately
         │
         └─► Redis miss or unavailable?
               └─► PostgreSQL SELECT current_balance FROM customer_wallets WHERE tenant_id = :tid
                     └─► Warm Redis cache (TTL: 5 min)
```

### Debit Flow

`debit(tenant_id, operation, engine)` calls the PostgreSQL stored function `public.debit_credits(:tid, :amt, :meta::jsonb)` which is atomic — it checks balance and debits in a single transaction, preventing race conditions. After success, the Redis cache is updated. If balance falls below the `low_balance_threshold`, `_check_auto_topup()` triggers a Paystack charge.

### Paystack Auto Top-Up

For `authority` plan tenants with `auto_topup_enabled = TRUE` and a saved `paystack_auth_code`:
1. Paystack `charge_authorization` API is called with the saved card token
2. On success: `grant_credits()` is called to add the purchased credit pack
3. The Redis cache is busted so the next balance check reflects the new balance

---

## 10. The Tone Library (17 Tones)

All 17 tones are defined in `prompts.py:TONE_CONFIG`. They are organized into 4 categories:

### Category A — Analytical & Authority
| Tone | Register | Target Word Count |
|---|---|---|
| `informational` | Academic, layered sentences, data-anchored | 700 |
| `academic` | Peer-review, hedged language, citations implied | 900 |
| `investigative` | Long-form journalism, builds tension | 750 |
| `thought_leadership` | Bold thesis, challenges consensus | 600 |

### Category B — Conversion & Persuasion
| Tone | Register | Target Word Count |
|---|---|---|
| `sales` | High-velocity, transformation-led, firm CTA | 550 |
| `urgency` | FOMO-adjacent, scarcity and consequence | 450 |
| `proof` | Metrics-first, opens with outcome | 650 |
| `problem_solution` | PAS framework (Problem → Agitate → Solution) | 600 |

### Category C — Brand & Voice
| Tone | Register | Target Word Count |
|---|---|---|
| `deluxe` | Minimalist luxury, unhurried, precise | 600 |
| `clinical_luxury` | Clinical precision + institutional calm | 600 |
| `challenger` | Contrarian, names the incumbent it rejects | 500 |
| `empathetic` | Warm, acknowledges difficulty first | 600 |
| `narrative` | Cinematic, character-driven, scene-opening | 750 |
| `conversational` | Friendly, contractions OK, smart-friend register | 550 |

### Category D — Industry-Grade
| Tone | Register | Target Word Count |
|---|---|---|
| `educational` | Explanatory, analogies, short topic sentences | 650 |
| `technical` | Precise, dry, code-adjacent, no marketing | 700 |
| `clinical` | Evidence-based, hedged, anatomical vocabulary | 700 |
| `financial` | Fiduciary, risk-aware, no speculative framing | 700 |
| `legal` | Structured, defined terms on first use | 750 |

### Dynamic Tone Calibration

The dashboard's `/api/tones/calibrate` endpoint accepts a `reference_url`, crawls it, and calls the LLM to extract style signatures from a sample URL. The result is stored in the `tone_configs` Supabase table and loaded into `_RUNTIME_OVERRIDES` on every server boot. This means you can create custom tones via the dashboard without touching code.

---

## 11. API Endpoint Reference

### Tenant Management
| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/tenants/onboard` | Full onboarding: validates CMS, runs 4-layer research, builds knowledge graph |
| `GET` | `/api/tenants` | List all tenants |
| `PUT` | `/api/tenants/{id}/cms` | Update CMS credentials |
| `GET` | `/api/tenants/{id}/research/status` | Poll research run status |
| `GET` | `/api/tenants/{id}/research/stream` | SSE stream for real-time research progress |
| `POST` | `/api/tenants/{id}/research/refresh` | Manually trigger deep research re-run (background) |
| `GET` | `/api/tenants/{id}/graph/summary` | Knowledge graph health stats |

### GSC & Self-Healing
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/tenants/{id}/gsc/auth` | Generate Google OAuth2 consent URL |
| `GET` | `/api/tenants/gsc/callback` | OAuth callback (redirects to dashboard) |
| `POST` | `/api/tenants/{id}/heal` | Manually trigger GSC self-healing loop |

### Content Operations
| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/strategy/generate` | Generate content briefs from knowledge graph |
| `POST` | `/api/write` | Generate article from next draft brief |
| `POST` | `/api/route` | Deploy completed/approved articles to CMS |
| `POST` | `/api/vampire` | Trigger Vampire competitor analysis (background) |
| `GET` | `/api/briefs` | List all content briefs |
| `GET` | `/api/briefs/{id}` | Get single brief with full content |
| `PUT` | `/api/briefs/{id}/approve` | Mark brief as approved for deployment |
| `PUT` | `/api/briefs/{id}/tone` | Update brief tone before writing |

### Tone Management
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/tones` | List all available tones |
| `POST` | `/api/tones/calibrate` | Auto-calibrate tone from reference URL |
| `POST` | `/api/tones/calibrate-from-text` | Calibrate from pasted text |
| `PUT` | `/api/tones/{name}` | Manually update tone style_guide and few_shot |

### Project Settings & Billing
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/projects/{id}/settings` | Get project settings (LLM, CMS, thresholds) |
| `PUT` | `/api/projects/{id}/settings` | Update project settings |
| `GET` | `/api/billing/wallet` | Get tenant wallet balance |
| `POST` | `/api/billing/topup` | Purchase a credit pack via Paystack |
| `GET` | `/api/billing/history` | Credit transaction history |

### Admin & Monitoring
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Liveness probe |
| `GET` | `/api/admin/activity` | Live activity log feed |
| `GET` | `/api/admin/tokens` | Token usage and cost analytics |
| `GET` | `/api/admin/deployments` | Deployment success/failure log |

---

## 12. Environment Variables

### Required for Production

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Full Supabase PostgreSQL connection string (pooler URL) |
| `DB_HOST` | Supabase host (alternative to DATABASE_URL) |
| `DB_PORT` | Supabase port (default: 6543 for pooler) |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `REDIS_URL` | Redis broker URL (Render auto-sets this) |
| `GROQ_API_KEY` | Groq API key (default LLM for speed) |

### LLM Providers (at least one required)

| Variable | Provider |
|---|---|
| `GROQ_API_KEY` | Groq (llama-3.3-70b) |
| `GEMINI_API_KEY` | Google Gemini 2.5 Flash |
| `MISTRAL_API_KEY` | Mistral Large |
| `OPENAI_API_KEY` | OpenAI GPT-4o + embeddings |

### Research Enrichment (optional, graceful fallback)

| Variable | Purpose |
|---|---|
| `GOOGLE_CSE_API_KEY` | Google Custom Search API key |
| `GOOGLE_CSE_CX` | Custom Search Engine ID |
| `OPENCORPORATES_API_KEY` | OpenCorporates registry API key |
| `TWITTER_BEARER_TOKEN` | Twitter/X API bearer token |
| `DEEP_RESEARCH_ENABLED` | `true`/`false` — disables layers 2-4 (default: `true`) |
| `DEEP_RESEARCH_MAX_SEARCH_RESULTS` | Results per search query (default: 5) |

### Integrations

| Variable | Purpose |
|---|---|
| `GOOGLE_CLIENT_ID` | Google OAuth2 client ID for GSC |
| `GOOGLE_CLIENT_SECRET` | Google OAuth2 client secret |
| `GSC_REDIRECT_URI` | OAuth callback URL (must match Google Console) |
| `PAYSTACK_SECRET_KEY` | Paystack secret key for billing |
| `SENTRY_DSN` | Sentry error tracking DSN (optional) |
| `DEFAULT_LLM_PROVIDER` | Override default LLM provider (default: `groq`) |

---

## 13. Database Tables

### Core Engine Tables

| Table | Purpose |
|---|---|
| `projects` | One per tenant; stores `name`, `target_location`, `brand_voice`, `buyer_persona`, `cms_type`, etc. |
| `tenants` | Extended profile: `business_name`, `site_url`, `cms_credentials`, `gsc_credentials`, `status`, `monthly_refresh_enabled` |
| `entities` | Knowledge graph nodes: `project_id`, `name`, `proprietary_facts` |
| `relationships` | Knowledge graph edges: `subject_id`, `predicate`, `object_id`, `weight`, `confidence`, `source`, `dedup_hash`, `last_refreshed_at` |
| `content_briefs` | The content queue: `title`, `location`, `intent`, `lsi_keywords`, `tone`, `status`, `markdown_content`, `meta_description`, `editor_feedback`, `cms_target`, `is_linked` |
| `published_articles` | Record of deployed articles: `brief_id`, `url`, `clicks`, `impressions`, `ctr`, `position` |

### Research & Audit Tables

| Table | Purpose |
|---|---|
| `research_runs` | Audit log of every research job: `tenant_id`, `status`, `layers_hit`, `triplets_inserted`, `triggered_by`, `error_message` |
| `knowledge_graph_embeddings` | pgvector RAG store: `tenant_id`, `chunk_content`, `embedding` (vector 1536), `entity_name` |

### Admin & Billing Tables

| Table | Purpose |
|---|---|
| `admin_token_logs` | LLM token usage: per call, per task type, per project |
| `admin_activity_log` | Live activity feed: event_type, message, severity, payload |
| `deployment_logs` | CMS push outcomes: adapter_type, success, article_url |
| `customer_wallets` | Credit balances: `tenant_id`, `plan_tier`, `current_balance`, `paystack_auth_code`, `auto_topup_enabled` |
| `credit_transactions` | Immutable ledger: every debit and grant recorded |
| `credit_packs` | Available top-up packages: `credits`, `price_usd_cents`, `is_active` |
| `tone_configs` | Dashboard-saved tone calibrations: `tone_name`, `style_guide`, `few_shot`, `word_count` |
| `project_settings` | Per-project LLM/CMS config: `default_llm`, API keys, `auto_deploy`, `min_accuracy_threshold` |

### Views

| View | Purpose |
|---|---|
| `graph_health` | Per-project stats: `total_triplets`, `fresh_triplets` (last 60 days), `freshness_pct` |

### Stored Functions

| Function | Purpose |
|---|---|
| `public.debit_credits(tid, amt, meta)` | Atomic credit debit with balance guard — raises exception on insufficient funds |
| `public.grant_credits(tid, amt, type, meta)` | Credit grant with ledger insert |
| `public.get_triplet_uniqueness(object, predicate)` | Returns a 0–1 score measuring how rare this triplet is across all tenants |

---

## 14. Design Decisions & Intentional Trade-offs

### Why is onboarding synchronous (blocking)?

The `/api/tenants/onboard` endpoint blocks until the full 4-layer research pipeline completes. This was an explicit design decision — it guarantees that when the API returns, the Knowledge Graph is fully populated and ready for strategy/writing. An async onboarding that returns immediately would require the frontend to poll until research is "ready" before strategy can be triggered, creating a stateful UX problem. The SSE stream (`/research/stream`) provides real-time feedback to the UI during the wait.

### Why does the Vampire Pipeline run as a Celery task?

Competitor crawling is externally-dependent (network requests, LLM calls) and can take 10–30 seconds. Making it synchronous would hold a FastAPI worker thread hostage. The Celery task runs in a separate worker process, freeing the API server immediately.

### Why the predicate whitelist?

Without a whitelist, the LLM invents its own predicate vocabulary on every run. On run 1 it might say `offers_service`, on run 2 `provides`, on run 3 `sells`. The knowledge graph becomes fragmented and degree centrality calculations become meaningless because the same semantic relationship is represented by multiple disconnected predicates. The whitelist enforces a consistent schema.

### Why SQLite in local dev?

To eliminate the requirement to have a PostgreSQL server or Supabase account just to run and test the engine locally. The `get_db_conn()` and `get_sqla_engine()` functions in `main.py` auto-detect which database to use based on which environment variables are set. WAL mode is enabled on SQLite to allow concurrent reads.

### Why store tones in the DB and restore on startup?

Tone calibrations made through the dashboard are stored in `tone_configs` and loaded into `_RUNTIME_OVERRIDES` at server boot. Without this, a server restart (e.g., Render's daily restart cycle) would wipe all custom tones, reverting to hardcoded defaults. The DB is the persistent source of truth; memory is just a fast cache.

### Why Groq as the default LLM?

Groq's hardware (LPU inference chips) is 5–10× faster than OpenAI for the same model class. Speed matters most for tasks that block user-facing flows (onboarding research, strategy generation). For complex writing, Gemini or Mistral is routed explicitly.

### Why `status: 'pending'` in WordPress and not auto-publish?

The WordPress adapter creates posts as `pending` (not `publish`) by design. This enforces Human-in-the-Loop review for all AI-generated content before it goes live. An auto-publish flow would create legal and brand risk. The human approves in the WordPress admin; only then does the post go live.

### Why are admin log writes in background threads?

`threading.Thread(target=_write, daemon=True).start()` — every DB write in `admin_logger.py` is fire-and-forget. If the logging call took 20ms blocking, and every LLM call logs tokens, that's 20ms latency added to every operation. With daemon threads, the write is queued and proceeds without blocking the engine. If the server shuts down before the thread completes, the log entry is lost — this is acceptable for analytics data.

---

*This document was generated from a full read of all source files in `src/` on 2026-06-07. Update it whenever a new module is added or a significant architectural change is made.*
