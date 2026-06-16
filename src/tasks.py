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
from deep_research import _triplet_hash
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
        llm = get_llm(provider="router-fast")  # Use fast router for high-speed analysis
        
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

        # 3.5 Competitor Differential Graph
        # Inject the gap topic as a competitive alternative back into our graph
        if USE_POSTGRES:
            try:
                with conn:
                    with conn.cursor() as cur:
                        for gap in gap_topics[:3]:
                            # Fetch the host's primary entity id based on project_id
                            cur.execute("SELECT id FROM entities WHERE project_id = %s ORDER BY id ASC LIMIT 1", (project_id,))
                            host_row = cur.fetchone()
                            if not host_row:
                                continue
                            host_sid = host_row[0]
                            
                            cur.execute("INSERT INTO entities (project_id, name) VALUES (%s, %s) ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id", (project_id, gap))
                            gap_oid_row = cur.fetchone()
                            if gap_oid_row:
                                gap_oid = gap_oid_row[0]
                                h = _triplet_hash("host_business_placeholder", "competitive_alternative_to", gap) # The exact subject string doesn't strictly matter for the hash if we just need uniqueness
                                cur.execute("""
                                    INSERT INTO relationships (project_id, subject_id, predicate, object_id, weight, source, confidence, dedup_hash)
                                    VALUES (%s, %s, 'competitive_alternative_to', %s, 0.7, 'vampire', 0.7, %s)
                                    ON CONFLICT (project_id, dedup_hash) DO NOTHING
                                """, (project_id, host_sid, gap_oid, h))
            except Exception as e:
                logging.error(f"Vampire Differential Graph insert failed: {e}")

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

        llm = get_llm(provider="router-fast")
        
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


@app.task
def sync_gsc_analytics_all_tenants():
    """
    Celery Beat periodic task: Runs daily.
    Synchronizes GSC clicks, impressions, and CTR back to the published_articles table,
    then triggers self-healing for tenants.
    """
    if not USE_POSTGRES:
        logging.info("[GSC-SYNC] Skipping GSC sync: no PostgreSQL configured.")
        return

    conn = get_db_conn()
    try:
        cur = conn.cursor()
        
        # 1. Fetch all tenants with GSC credentials
        cur.execute("SELECT id, site_url, gsc_credentials FROM public.tenants WHERE gsc_credentials IS NOT NULL")
        tenants = cur.fetchall()
        
        logging.info(f"[GSC-SYNC] Found {len(tenants)} tenants for daily GSC sync.")
        
        for tenant_id, site_url, creds_dict in tenants:
            if not creds_dict:
                continue
                
            logging.info(f"[GSC-SYNC] Syncing GSC data for tenant {tenant_id} ({site_url})...")
            
            try:
                # Dynamically ensure GSC columns exist in published_articles
                # to prevent errors if migrations haven't run
                try:
                    cur.execute("ALTER TABLE public.published_articles ADD COLUMN IF NOT EXISTS clicks INTEGER DEFAULT 0")
                    cur.execute("ALTER TABLE public.published_articles ADD COLUMN IF NOT EXISTS impressions INTEGER DEFAULT 0")
                    cur.execute("ALTER TABLE public.published_articles ADD COLUMN IF NOT EXISTS ctr NUMERIC DEFAULT 0")
                    cur.execute("ALTER TABLE public.published_articles ADD COLUMN IF NOT EXISTS position NUMERIC DEFAULT 0")
                    conn.commit()
                except Exception as col_err:
                    conn.rollback()
                    # SQLite or other engine where ADD COLUMN IF NOT EXISTS is not supported
                    try:
                        cur.execute("ALTER TABLE published_articles ADD COLUMN clicks INTEGER DEFAULT 0")
                        cur.execute("ALTER TABLE published_articles ADD COLUMN impressions INTEGER DEFAULT 0")
                        cur.execute("ALTER TABLE published_articles ADD COLUMN ctr NUMERIC DEFAULT 0")
                        cur.execute("ALTER TABLE published_articles ADD COLUMN position NUMERIC DEFAULT 0")
                        conn.commit()
                    except Exception:
                        conn.rollback()

                # Get the credentials dictionary
                if isinstance(creds_dict, str):
                    import json
                    creds_dict_parsed = json.loads(creds_dict)
                else:
                    creds_dict_parsed = creds_dict

                from gsc import fetch_underperforming_articles
                # Fetch articles
                underperforming = fetch_underperforming_articles(creds_dict_parsed, site_url)
                
                if not underperforming:
                    logging.info(f"[GSC-SYNC] No underperforming articles fetched for tenant {tenant_id}")
                    continue

                # Fetch all published articles for this tenant's project to sync
                # We can query published_articles that belong to this tenant's project
                cur.execute("""
                    SELECT pa.id, pa.url 
                    FROM public.published_articles pa
                    JOIN public.content_briefs cb ON pa.brief_id = cb.id
                    JOIN public.projects p ON cb.project_id = p.id
                    JOIN public.tenants t ON t.project_id = p.id
                    WHERE t.id = %s
                """, (tenant_id,))
                published_rows = cur.fetchall()
                
                # Create maps for fast lookup
                url_to_pa = {row[1]: row[0] for row in published_rows}
                
                # Update stats
                for item in underperforming:
                    url = item['url']
                    pa_id = url_to_pa.get(url)
                    if pa_id:
                        cur.execute("""
                            UPDATE public.published_articles 
                            SET clicks = %s, impressions = %s, ctr = %s, position = %s
                            WHERE id = %s
                        """, (item['clicks'], item['impressions'], item['ctr'], item['position'], pa_id))
                
                conn.commit()
                
                # Trigger self-healing if underperforming articles were found
                logging.info(f"[GSC-SYNC] Underperforming articles found. Triggering self_healing_gsc for tenant {tenant_id}...")
                self_healing_gsc.delay(tenant_id)
                    
            except Exception as tenant_err:
                conn.rollback()
                logging.error(f"[GSC-SYNC] Failed for tenant {tenant_id}: {tenant_err}")
                
    except Exception as e:
        logging.error(f"[GSC-SYNC] Fatal error in daily sweep: {e}")
    finally:
        conn.close()


# ─── MONTHLY KNOWLEDGE GRAPH REFRESH ────────────────────────────────────────

@app.task
def refresh_all_knowledge_graphs():
    """
    Monthly Celery Beat Task: Knowledge Graph Refresh

    Runs at midnight on the 1st day of each month for every tenant that has
    monthly_refresh_enabled=TRUE and has not had a research run in the last
    25 days (grace window to avoid double-runs).

    For each eligible tenant, this task:
      1. Checks the tenant's plan token allocation (skips if exhausted)
      2. Runs run_deep_research_agent() — the full 3-layer research pipeline
      3. Upserts new/updated triplets with dedup protection
      4. Logs the refresh in research_runs with triggered_by='monthly_refresh'

    Token cost is attributed to each tenant's project_id for plan enforcement.
    """
    if not USE_POSTGRES:
        logging.warning("[REFRESH] Monthly graph refresh requires Supabase PostgreSQL.")
        return

    from sqlalchemy import create_engine
    from sqlalchemy import text as sqla_text

    DB_HOST = os.environ.get("DB_HOST")
    DB_PORT = int(os.environ.get("DB_PORT", "6543"))
    DB_NAME = os.environ.get("DB_NAME", "postgres")
    DB_USER = os.environ.get("DB_USER")
    DB_PASS = os.environ.get("DB_PASSWORD")
    DB_URL  = os.environ.get("DATABASE_URL")

    def _get_engine():
        if DB_HOST and DB_USER and DB_PASS:
            def creator():
                return psycopg2.connect(
                    host=DB_HOST, port=DB_PORT, dbname=DB_NAME,
                    user=DB_USER, password=DB_PASS, sslmode="require"
                )
            return create_engine("postgresql+psycopg2://", creator=creator)
        return create_engine(DB_URL)

    engine = _get_engine()

    try:
        import json as _json
        from deep_research import run_deep_research_agent

        with engine.begin() as conn:
            # Fetch all tenants eligible for monthly refresh:
            # - monthly_refresh_enabled is TRUE
            # - last research run was > 25 days ago (or never)
            rows = conn.execute(sqla_text(
                """SELECT t.id, t.business_name, t.site_url, t.target_location,
                          p.id AS project_id
                   FROM public.tenants t
                   JOIN public.projects p ON p.id = t.project_id
                   WHERE t.monthly_refresh_enabled = TRUE
                     AND (
                       t.last_research_at IS NULL
                       OR t.last_research_at < NOW() - INTERVAL '25 days'
                     )
                   ORDER BY t.last_research_at ASC NULLS FIRST"""
            )).fetchall()

        if not rows:
            logging.info("[REFRESH] No tenants eligible for monthly refresh.")
            return

        logging.info(f"[REFRESH] Monthly refresh: {len(rows)} tenant(s) eligible.")
        llm = get_llm()

        for tenant in rows:
            tenant_id   = str(tenant[0])
            biz_name    = tenant[1]
            site_url    = tenant[2]
            location    = tenant[3]
            project_id  = tenant[4]

            logging.info(f"[REFRESH] Starting refresh for '{biz_name}' ({tenant_id})")

            run_id = None
            try:
                with engine.begin() as conn:
                    run_id = conn.execute(sqla_text(
                        """INSERT INTO public.research_runs
                           (tenant_id, project_id, status, triggered_by)
                           VALUES (:tid, :pid, 'running', 'monthly_refresh')
                           RETURNING id"""
                    ), {"tid": tenant_id, "pid": project_id}).scalar()

                triplets, layers_hit = run_deep_research_agent(
                    business_name=biz_name,
                    site_url=site_url,
                    target_location=location,
                    project_id=project_id,
                    tenant_id=tenant_id,
                    llm=llm,
                    engine=engine,
                )

                inserted_count = 0
                with engine.begin() as conn:
                    for t in triplets:
                        subj  = t.get("subject", biz_name)
                        obj   = t.get("object", "Service")
                        pred  = t.get("predicate", "provides_service")
                        wt    = float(t.get("weight", 1.0))
                        src   = t.get("source", "site_crawl")
                        conf  = float(t.get("confidence", wt))
                        dhash = t.get("dedup_hash")

                        sid = conn.execute(sqla_text(
                            "INSERT INTO entities (project_id, name) VALUES (:p, :n) "
                            "ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"
                        ), {"p": project_id, "n": subj}).scalar()

                        oid = conn.execute(sqla_text(
                            "INSERT INTO entities (project_id, name) VALUES (:p, :n) "
                            "ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"
                        ), {"p": project_id, "n": obj}).scalar()

                        conn.execute(sqla_text(
                            """INSERT INTO relationships
                               (project_id, subject_id, predicate, object_id, weight,
                                source, confidence, dedup_hash, last_refreshed_at)
                               VALUES (:p, :s, :pr, :o, :w, :src, :conf, :hash, NOW())
                               ON CONFLICT (project_id, dedup_hash)
                               DO UPDATE SET
                                 weight=EXCLUDED.weight,
                                 confidence=EXCLUDED.confidence,
                                 last_refreshed_at=NOW()
                               WHERE relationships.dedup_hash IS NOT NULL
                            """
                        ), {
                            "p": project_id, "s": sid, "pr": pred, "o": oid,
                            "w": wt, "src": src, "conf": conf, "hash": dhash,
                        })
                        inserted_count += 1

                    conn.execute(sqla_text(
                        "UPDATE public.tenants SET last_research_at=NOW() WHERE id=:tid"
                    ), {"tid": tenant_id})

                    conn.execute(sqla_text(
                        """UPDATE public.research_runs
                           SET status='complete', layers_hit=:layers,
                               triplets_inserted=:count, completed_at=NOW()
                           WHERE id=:rid"""
                    ), {
                        "layers": _json.dumps(layers_hit),
                        "count": inserted_count,
                        "rid": run_id,
                    })

                log_activity(
                    "RESEARCH",
                    f"Monthly refresh complete for '{biz_name}': {inserted_count} triplets",
                    project_id=str(project_id),
                    payload={"triplets": inserted_count, "layers": layers_hit},
                )
                logging.info(
                    f"[REFRESH] '{biz_name}' done: {inserted_count} triplets, "
                    f"layers={layers_hit}"
                )

            except Exception as tenant_err:
                logging.error(
                    f"[REFRESH] Failed for tenant '{biz_name}' ({tenant_id}): {tenant_err}"
                )
                if run_id:
                    try:
                        with engine.begin() as conn:
                            conn.execute(sqla_text(
                                "UPDATE public.research_runs "
                                "SET status='failed', error_message=:err, completed_at=NOW() "
                                "WHERE id=:rid"
                            ), {"err": str(tenant_err)[:500], "rid": run_id})
                    except Exception:
                        pass
                # Continue to next tenant even if this one fails
                continue

        logging.info("[REFRESH] Monthly knowledge graph refresh cycle complete.")

    except Exception as e:
        logging.error(f"[REFRESH] Fatal error in monthly refresh job: {e}")


# ─── BILLING TASKS ────────────────────────────────────────────────────────────

@app.task
def billing_grant_monthly_credits():
    """
    Celery Beat Task: Runs on the 1st of every month.
    Resets/re-grants all active tenant wallets with their plan's monthly credit allocation.
    """
    if not USE_POSTGRES:
        logging.info("[BILLING-TASK] Skipping monthly grant: no PostgreSQL configured.")
        return

    from services.billing import billing, PLAN_CREDIT_GRANTS
    from sqlalchemy import create_engine, text

    engine = create_engine(DB_URL)
    try:
        with engine.connect() as conn:
            wallets = conn.execute(
                text("SELECT tenant_id, plan_tier FROM customer_wallets WHERE plan_tier != 'echelon'")
            ).fetchall()

        for tenant_id, plan_tier in wallets:
            credits = PLAN_CREDIT_GRANTS.get(plan_tier)
            if credits:
                try:
                    billing.grant_credits(
                        tenant_id=tenant_id,
                        amount=credits,
                        transaction_type="GRANT",
                        metadata={"source": "monthly_cycle"},
                        engine=engine
                    )
                    logging.info(f"[BILLING-TASK] Granted {credits} credits to {tenant_id} ({plan_tier})")
                except Exception as e:
                    logging.error(f"[BILLING-TASK] Grant failed for {tenant_id}: {e}")

        logging.info(f"[BILLING-TASK] Monthly credit cycle complete for {len(wallets)} wallets.")
    except Exception as e:
        logging.error(f"[BILLING-TASK] billing_grant_monthly_credits fatal error: {e}")


@app.task
def billing_low_balance_sweep():
    """
    Celery Beat Task: Runs daily at 06:00 UTC.
    Scans all Growth Architect (authority) wallets with auto_topup_enabled=TRUE
    that are below their low_balance_threshold and triggers Paystack charges.
    """
    if not USE_POSTGRES:
        logging.info("[BILLING-TASK] Skipping low-balance sweep: no PostgreSQL configured.")
        return

    from services.billing import billing
    from sqlalchemy import create_engine, text

    engine = create_engine(DB_URL)
    try:
        with engine.connect() as conn:
            candidates = conn.execute(text("""
                SELECT cw.tenant_id, cw.current_balance, cw.paystack_auth_code,
                       cw.low_balance_threshold,
                       cp.credits AS pack_credits, cp.price_usd_cents
                FROM customer_wallets cw
                LEFT JOIN credit_packs cp ON cp.id = cw.auto_topup_pack_id
                WHERE cw.plan_tier = 'authority'
                  AND cw.auto_topup_enabled = TRUE
                  AND cw.current_balance <= cw.low_balance_threshold
                  AND cp.is_active = TRUE
            """)).fetchall()

        logging.info(f"[BILLING-TASK] Low-balance sweep: found {len(candidates)} wallets eligible for auto top-up.")

        for row in candidates:
            tenant_id, balance, auth_code, threshold, pack_credits, price_cents = row
            if not auth_code or not pack_credits:
                continue
            try:
                billing.trigger_auto_topup(
                    tenant_id=tenant_id,
                    auth_code=auth_code,
                    credits=pack_credits,
                    price_cents=price_cents,
                    engine=engine
                )
            except Exception as e:
                logging.error(f"[BILLING-TASK] Auto top-up failed for {tenant_id}: {e}")

    except Exception as e:
        logging.error(f"[BILLING-TASK] billing_low_balance_sweep fatal error: {e}")


# ─── ASYNC TASK QUEUES MIGRATION (Phase 1) ────────────────────────────────────

@app.task
def anchor_content_task_celery(brief_id, html_body):
    """
    Celery task to run blockchain anchoring in background.
    """
    logging.info(f"[CELERY-ANCHOR] Anchoring content for brief {brief_id}...")
    from adapters.blockchain import anchor_content_task
    from main import get_sqla_engine
    engine = get_sqla_engine()
    anchor_content_task(brief_id, html_body, engine)


@app.task
def run_research_task(tenant_id, triggered_by='manual'):
    """
    Celery task to run deep research for a single tenant (manual refresh or onboarding).
    """
    from sqlalchemy import create_engine, text as sqla_text
    import json as _json
    from deep_research import run_deep_research_agent
    import os
    import psycopg2

    logging.info(f"[CELERY-RESEARCH] Starting research refresh for tenant {tenant_id} triggered by {triggered_by}...")

    # Setup DB engine
    DB_HOST = os.environ.get("DB_HOST")
    DB_PORT = int(os.environ.get("DB_PORT", "6543"))
    DB_NAME = os.environ.get("DB_NAME", "postgres")
    DB_USER = os.environ.get("DB_USER")
    DB_PASS = os.environ.get("DB_PASSWORD")
    DB_URL  = os.environ.get("DATABASE_URL")

    try:
        if DB_HOST and DB_USER and DB_PASS:
            def creator():
                return psycopg2.connect(
                    host=DB_HOST, port=DB_PORT, dbname=DB_NAME,
                    user=DB_USER, password=DB_PASS, sslmode="require"
                )
            engine = create_engine("postgresql+psycopg2://", creator=creator)
        elif DB_URL:
            engine = create_engine(DB_URL)
        else:
            logging.error(f"[CELERY-RESEARCH] Tenant {tenant_id} not found.")
            return
    except Exception as engine_err:
        logging.error(f"[CELERY-RESEARCH] Tenant {tenant_id} not found.")
        return

    tenant = None
    try:
        with engine.begin() as conn:
            tenant = conn.execute(sqla_text(
                """SELECT t.business_name, t.site_url, t.target_location,
                          p.id as project_id
                   FROM public.tenants t
                   JOIN public.projects p ON p.id = t.project_id
                   WHERE t.id = :tid"""
            ), {"tid": tenant_id}).fetchone()
    except Exception as query_err:
        logging.error(f"[CELERY-RESEARCH] Database query error for tenant {tenant_id}: {query_err}")

    if not tenant:
        logging.error(f"[CELERY-RESEARCH] Tenant {tenant_id} not found.")
        return

    with engine.begin() as conn:
        run_id = conn.execute(sqla_text(
            """INSERT INTO public.research_runs
               (tenant_id, project_id, status, triggered_by)
               VALUES (:tid, :pid, 'running', :trigger)
               RETURNING id"""
        ), {"tid": tenant_id, "pid": tenant.project_id, "trigger": triggered_by}).scalar()

    try:
        llm = get_llm()
        triplets, layers_hit = run_deep_research_agent(
            business_name=tenant.business_name,
            site_url=tenant.site_url,
            target_location=tenant.target_location,
            project_id=tenant.project_id,
            tenant_id=tenant_id,
            llm=llm,
            engine=engine,
        )

        inserted_count = 0
        with engine.begin() as conn:
            for t in triplets:
                subj = t.get("subject", tenant.business_name)
                obj  = t.get("object", "Service")
                pred = t.get("predicate", "provides_service")
                wt   = float(t.get("weight", 1.0))
                source = t.get("source", "site_crawl")
                confidence = float(t.get("confidence", wt))
                dedup_hash = t.get("dedup_hash")

                sid = conn.execute(sqla_text(
                    "INSERT INTO entities (project_id, name) VALUES (:p, :n) "
                    "ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"
                ), {"p": tenant.project_id, "n": subj}).scalar()

                oid = conn.execute(sqla_text(
                    "INSERT INTO entities (project_id, name) VALUES (:p, :n) "
                    "ON CONFLICT (project_id, name) DO UPDATE SET name=EXCLUDED.name RETURNING id"
                ), {"p": tenant.project_id, "n": obj}).scalar()

                conn.execute(sqla_text(
                    """INSERT INTO relationships
                       (project_id, subject_id, predicate, object_id, weight,
                        source, confidence, dedup_hash, last_refreshed_at)
                       VALUES (:p, :s, :pr, :o, :w, :src, :conf, :hash, NOW())
                       ON CONFLICT (project_id, dedup_hash)
                       DO UPDATE SET
                         weight=EXCLUDED.weight,
                         confidence=EXCLUDED.confidence,
                         last_refreshed_at=NOW()
                       WHERE relationships.dedup_hash IS NOT NULL
                    """
                ), {
                    "p": tenant.project_id, "s": sid, "pr": pred, "o": oid,
                    "w": wt, "src": source, "conf": confidence, "hash": dedup_hash,
                })
                inserted_count += 1

            conn.execute(sqla_text(
                "UPDATE public.tenants SET last_research_at=NOW(), status='ready' WHERE id=:tid"
            ), {"tid": tenant_id})

            conn.execute(sqla_text(
                """UPDATE public.research_runs
                   SET status='complete', layers_hit=:layers,
                       triplets_inserted=:count, completed_at=NOW()
                   WHERE id=:rid"""
            ), {
                "layers": _json.dumps(layers_hit),
                "count": inserted_count, "rid": run_id,
            })

        log_activity(
            "RESEARCH",
            f"Celery refresh complete for '{tenant.business_name}': {inserted_count} triplets",
            project_id=str(tenant.project_id),
            payload={"triplets": inserted_count, "layers": layers_hit},
        )

    except Exception as ex:
        logging.error(f"[CELERY-RESEARCH] Celery refresh failed for tenant {tenant_id}: {ex}")
        try:
            with engine.begin() as conn:
                conn.execute(sqla_text(
                    "UPDATE public.research_runs "
                    "SET status='failed', error_message=:err, completed_at=NOW() "
                    "WHERE id=:rid"
                ), {"err": str(ex)[:500], "rid": run_id})
                conn.execute(sqla_text(
                    "UPDATE public.tenants SET status='failed' WHERE id=:tid"
                ), {"tid": tenant_id})
        except Exception:
            pass


# ─── CENCORI COST RECONCILIATION ─────────────────────────────────────────────

@app.task(name="tasks.sync_cencori_costs")
def sync_cencori_costs():
    """
    Celery Beat Task: Runs daily at 05:00 UTC.

    Pulls actual per-request LLM cost data from the Cencori analytics API
    and writes it back to admin_token_logs.actual_cost_usd, matched on
    cencori_request_id.

    This task is a no-op if:
      - CENCORI_ANALYTICS_ENABLED is not set to 'true' in .env
      - CENCORI_API_KEY is missing
      - The Cencori usage endpoint returns 404 (not available for this tier)
      - DATABASE_URL is not configured (no Postgres)

    Enable by adding CENCORI_ANALYTICS_ENABLED=true to .env once you have
    confirmed the endpoint is available for your Cencori account tier.

    See: src/services/cencori_analytics.py for the full reconciliation logic.
    """
    if not USE_POSTGRES:
        logging.info(
            "[CENCORI-SYNC] Skipping cost reconciliation: no PostgreSQL configured."
        )
        return

    from services.cencori_analytics import reconcile_actual_costs

    logging.info("[CENCORI-SYNC] Starting daily Cencori cost reconciliation...")

    conn = get_db_conn()
    try:
        updated = reconcile_actual_costs(conn)
        logging.info(
            f"[CENCORI-SYNC] Daily cost reconciliation complete. "
            f"{updated} row(s) updated with actual_cost_usd."
        )
        if updated > 0:
            log_activity(
                "VERIFY",
                f"Cencori cost reconciliation: {updated} token log rows updated",
                severity="info",
                payload={"rows_updated": updated},
            )
    except Exception as e:
        logging.error(f"[CENCORI-SYNC] Cost reconciliation failed: {e}")
    finally:
        conn.close()

