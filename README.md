# GEO: The Strata Engine

A multi-tenant AI content production and deployment system. Python core, Next.js dashboard, built by Victory Adugbo at Strata.

## What it does

GEO is the engine behind Strata's authority content work. It takes a business from raw web presence to published, maintained articles without a human stitching the steps together:

1. **Research.** A multi-layer research pipeline crawls the business's own site, expands into search results, company registry data and social signals, then synthesizes the findings into semantic triplets: subject, predicate, object.
2. **Knowledge graph.** Those triplets are stored as entities and relationships in PostgreSQL, deduplicated by hash, scored for confidence and uniqueness, and embedded with pgvector for retrieval.
3. **Briefs.** The strategist finds the most connected entities in the graph by degree centrality and generates location-targeted, high-intent content briefs from them.
4. **Writing.** The writer pulls retrieval context from the graph, applies a tone from the tone library and brand voice settings, and produces AEO-structured articles with JSON-LD schema. AEO here means answer engine optimisation: content structured so AI answer engines can extract and cite it.
5. **Editorial gate.** An editor agent critiques drafts before deployment. Rejected drafts go back with feedback for a rewrite. WordPress deployments land as pending, not published, so a human approves before anything goes live.
6. **Deployment.** A router dispatches finished articles to the tenant's CMS through adapters for WordPress, Webflow, Sanity and TinaCMS, with attribution parameters injected into internal links.
7. **Maintenance.** Scheduled loops keep the system current: daily Google Search Console sync rewrites meta descriptions for pages that rank but do not get clicked, monthly link healing connects orphaned articles to new pillar pages, and monthly graph refresh re-runs research so positioning changes are captured.

Around that pipeline sit the commercial systems a real product needs: multi-tenant onboarding, a credit billing ledger with Paystack top-ups, admin instrumentation for token usage and deployment outcomes, and a dashboard for operating the whole thing.

This is a content authority engine. It is not an outbound or cold email system, and this README does not claim otherwise. It is one system inside Strata's GTM practice, and it exists to prove a point about how I work: pipeline problems get engineered systems, not one-off effort.

## Architecture

```
Next.js dashboard (dashboard/)
        |  HTTP and SSE
        v
FastAPI gateway (src/main.py, 31 routes)
        |
        +-- deep_research.py   research pipeline, triplet synthesis
        +-- strategist.py      brief generation from graph centrality
        +-- writer.py          article generation with RAG context
        +-- agents/editor.py   editorial critique gate
        +-- router.py          CMS dispatch and attribution
        +-- linker.py          internal link wheel
        |
        +-- PostgreSQL (Supabase)   graph, briefs, tenants, billing, logs
        +-- pgvector                embeddings for retrieval
        +-- Redis                   balance cache, research progress
        +-- Celery + Beat           scheduled maintenance and billing loops
```

Local development falls back to SQLite when no database credentials are set, so the engine can be run and tested without a Supabase project. Production uses PostgreSQL through Supabase.

## Module map

| Module | Role |
|---|---|
| `src/main.py` | FastAPI gateway. Tenant onboarding, research status and SSE streaming, strategy, writing, routing, tones, billing, admin endpoints. |
| `src/deep_research.py` | Multi-layer research agent: site crawl, search expansion, registry and social layers, triplet synthesis, embedding and uniqueness scoring. |
| `src/strategist.py` | Finds power nodes in the knowledge graph and generates content briefs. |
| `src/writer.py` | Generates articles from briefs with pgvector retrieval context, tone and brand voice. |
| `src/prompts.py` | Prompt factory and tone library: 14 built-in tones, with runtime overrides calibrated from the dashboard and persisted in the database. |
| `src/agents/editor.py` | Editor agent. Approves drafts or returns feedback for rewrite. |
| `src/router.py` | Deployment router. Splits article body from JSON-LD, injects attribution, dispatches to CMS adapters. |
| `src/adapters/` | CMS delivery layer behind one interface: `wordpress.py`, `webflow.py`, `sanity.py`, `tina.py`, plus an optional `blockchain.py` anchoring adapter. |
| `src/linker.py` | Internal link wheel: connects supporting articles to pillar pages by entity matching. |
| `src/llm_provider.py` | LLM access layer. Chat completions route through the Cencori gateway with one API key; embeddings go directly to OpenAI. |
| `src/celery_app.py`, `src/tasks.py` | Background workers and Beat schedule: GSC self-healing, link healing, graph refresh, billing sweeps, competitor analysis. |
| `src/gsc.py` | Google Search Console OAuth and analytics sync. |
| `src/services/billing.py` | Credit system: Redis fast-path balance checks, PostgreSQL append-only ledger, atomic debit stored function, Paystack auto top-up. |
| `src/services/cencori_analytics.py` | LLM usage analytics integration. |
| `src/admin_logger.py` | Fire-and-forget instrumentation: token logs, activity feed, deployment logs, written off the request path. |
| `src/extract.py`, `src/ingest.py`, `src/distiller.py`, `src/graph_init.py` | Extraction, ingestion, page distillation and graph initialisation utilities. |
| `dashboard/` | Next.js and TypeScript operator dashboard with Sanity as the marketing CMS layer, Supabase client, admin views for jobs, graph health, tenants and billing. |
| `ENGINE_REFERENCE.md` | Full internal reference manual: module detail, pipeline flow, endpoint reference, database tables and design decisions. |

## Pipeline flow

```
Onboard tenant
  -> validate CMS credentials
  -> 4-layer research (crawl, search, registry, social)
  -> triplet synthesis with predicate whitelist
  -> knowledge graph stored, embedded, scored
Generate strategy
  -> power nodes by degree centrality
  -> briefs per pillar, saved as draft
Write
  -> next draft brief, RAG context from graph
  -> article plus JSON-LD, tone and brand voice applied
Editor gate
  -> approve, or feedback and rewrite
Deploy
  -> router splits body and schema, injects attribution
  -> CMS adapter push (WordPress lands as pending for human approval)
Maintain (Celery Beat)
  -> daily GSC self-healing, daily billing sweep
  -> monthly link healing, credit grants, graph refresh
```

## Stack

- **Backend:** Python, FastAPI, Pydantic, SQLAlchemy text queries, psycopg2
- **Jobs:** Celery and Celery Beat, Redis broker in production, SQLite fallback locally
- **Data:** PostgreSQL via Supabase, pgvector embeddings, Redis cache
- **LLM:** Cencori gateway for chat completions, OpenAI embeddings
- **Research:** requests, BeautifulSoup, html2text, Playwright where needed
- **Integrations:** Google Search Console API, Paystack, Sentry, WordPress, Webflow, Sanity and TinaCMS APIs
- **Frontend:** Next.js, React 19, TypeScript, Sanity, Supabase JS client
- **Deployment shape:** `Procfile` runs the API with uvicorn; the dashboard carries its own `vercel.json`

## Running locally

You need Python 3, Node.js for the dashboard, and your own API keys. Nothing in this repo ships with credentials.

```bash
pip install -r requirements.txt
uvicorn src.main:app --reload
```

Background workers and the scheduler:

```bash
celery -A src.celery_app worker --loglevel=info
celery -A src.celery_app beat --loglevel=info
```

Dashboard:

```bash
cd dashboard
npm install
npm run dev
```

Environment variables are read from the environment, never hardcoded. The main ones:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` or `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | PostgreSQL connection. Omit for local SQLite fallback. |
| `REDIS_URL`, `CELERY_BROKER_URL`, `CELERY_RESULT_BACKEND` | Broker and cache. Omit for local SQLite fallback. |
| `CENCORI_API_KEY` | LLM gateway access for chat completions. |
| `OPENAI_API_KEY` | Embeddings for pgvector retrieval. |
| `GOOGLE_CSE_API_KEY`, `GOOGLE_CSE_CX` | Search expansion layer, optional with graceful fallback. |
| `OPENCORPORATES_API_KEY` | Company registry layer, optional. |
| `TWITTER_BEARER_TOKEN` | Social signal layer, optional. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GSC_REDIRECT_URI` | Google Search Console OAuth. |
| `PAYSTACK_SECRET_KEY`, `PAYSTACK_PLAN_OPERATOR`, `PAYSTACK_PLAN_AUTHORITY`, `PAYSTACK_PLAN_ECHELON` | Billing and plan configuration. |
| `DEEP_RESEARCH_ENABLED`, `DEEP_RESEARCH_MAX_SEARCH_RESULTS` | Research pipeline switches. |
| `SENTRY_DSN` | Optional error tracking. |
| `BASE_RPC_URL`, `STRATA_WALLET_PRIVATE_KEY` | Optional blockchain anchoring adapter. Treat the wallet key as a production secret. |

Database schema lives in the SQL files at the repo root, including `supabase_schema.sql`, `supabase_migration_v1.sql`, billing, admin, vector and tone migrations. Apply them to your own Supabase project before running against PostgreSQL.

## Tests

The `tests/` directory holds 83 test functions across five files:

- `tests/test_engine.py`: the main suite, covering onboarding, strategy, writer, router, tones, all four CMS adapters, Paystack webhooks, deep research layers, billing, Celery tasks and vector retrieval.
- `tests/test_endpoints.py`: API endpoint tests against an in-memory SQLite database.
- `tests/test_llm_provider.py`: provider selection and fallback behaviour.
- `tests/test_webhooks.py`: Paystack signature validation.
- `tests/test_scale_simulation.py`: concurrent load simulation against a WAL-mode SQLite database.

```bash
pytest tests/
```

Some tests mock external services; live API checks are separate in `test_live_apis.py` and need real keys.

## Design decisions

- **Predicate whitelist.** Without one, the LLM invents a new relationship vocabulary every run and degree centrality becomes meaningless. The whitelist keeps the graph schema consistent.
- **Blocking onboarding, streamed progress.** Onboarding returns only when the knowledge graph is populated and ready, with an SSE stream reporting progress during the wait. The alternative forces every client into polling state management.
- **Human in the loop at publish.** WordPress posts are created as pending and Webflow items as drafts. AI content does not go live unreviewed.
- **Ledger, not a balance column.** Credits are an append-only PostgreSQL ledger with an atomic debit function, so concurrent jobs cannot double-spend. Redis is only a fast-path cache in front of it.
- **Instrumentation off the request path.** Admin and token logs write in background threads. Losing an analytics row on shutdown is acceptable; adding latency to every LLM call is not.
- **Graceful degradation.** Missing research API keys disable individual layers instead of failing onboarding. Missing database credentials fall back to SQLite for local work.
- **Tones persist in the database.** Dashboard calibrations are stored and restored on startup, so a restart does not wipe custom voice settings.

## Status and limits

This is a working internal system built for Strata, published as proof of engineering depth. It is not a packaged product and there is no hosted demo. Running it end to end requires your own Supabase project, LLM keys and CMS credentials. `ENGINE_REFERENCE.md` documents the system in depth but is an internal manual, so parts of it lag the code; where they differ, the code is the truth. The blockchain anchoring adapter is optional and off the main path. Expect sharp edges: this repo was built to run a business process, not to onboard strangers.

## Author

Victory Adugbo, GTM Engineer at Strata. I build pipeline systems for B2B SaaS and fintech: signal-based outbound, enrichment and deliverability infrastructure, RevOps, and the AI systems underneath them. This engine is the content authority side of that practice.

Strata: https://aeostrata.com
