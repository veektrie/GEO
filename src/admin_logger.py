"""
admin_logger.py — Shared instrumentation utility for the Strata GEO Engine.

Writes to Supabase tables:
  - admin_token_logs    (after every LLM call)
  - admin_activity_log  (at key Celery task milestones)
  - deployment_logs     (after every CMS push)

All writes are fire-and-forget via a background thread to ensure zero
performance impact on the main engine pipeline.
"""

import os
import logging
import json
import threading
from datetime import datetime, timezone
from typing import Optional

import psycopg2
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# ── Cost rates (USD per 1M tokens) ──────────────────────────────────────────
# Kept in-code as a fast fallback; the DB table is the authoritative source.
COST_RATES = {
    ("groq",    "llama3-70b-8192"):          (0.59,   0.79),
    ("gemini",  "gemini-1.5-pro"):           (1.25,   5.00),
    ("mistral", "mistral-large-latest"):     (2.00,   6.00),
    ("openai",  "gpt-4o"):                   (2.50,  10.00),
}


def _get_db_conn():
    """Return a fresh psycopg2 connection or None if DATABASE_URL is absent."""
    db_url = os.environ.get("DATABASE_URL")
    if not db_url:
        return None
    try:
        return psycopg2.connect(db_url)
    except Exception as e:
        logger.warning(f"[AdminLogger] Could not connect to DB: {e}")
        return None


def _estimate_cost(provider: str, model: str,
                   prompt_tokens: int, completion_tokens: int) -> float:
    """Calculate estimated USD cost from token counts."""
    key = (provider.lower(), model.lower())
    rates = COST_RATES.get(key, (0, 0))
    input_rate, output_rate = rates
    return round(
        (prompt_tokens / 1_000_000) * input_rate +
        (completion_tokens / 1_000_000) * output_rate,
        6
    )


# ── Public API ───────────────────────────────────────────────────────────────

def log_token_usage(
    provider: str,
    model: str,
    prompt_tokens: int,
    completion_tokens: int,
    task_type: str = "unknown",
    project_id: Optional[str] = None,
):
    """
    Fire-and-forget: record LLM token usage after every generate() call.

    Args:
        provider:          LLM provider name ('groq', 'gemini', 'mistral', 'openai')
        model:             Model identifier string
        prompt_tokens:     Token count for the input/system prompt
        completion_tokens: Token count for the model's output
        task_type:         What the engine was doing ('extract', 'write', 'strategize', 'vampire')
        project_id:        UUID of the associated project/tenant (optional)
    """
    total = prompt_tokens + completion_tokens
    cost = _estimate_cost(provider, model, prompt_tokens, completion_tokens)

    def _write():
        conn = _get_db_conn()
        if not conn:
            return
        try:
            with conn:
                with conn.cursor() as cur:
                    cur.execute("""
                        INSERT INTO public.admin_token_logs
                            (project_id, provider, model, prompt_tokens,
                             completion_tokens, total_tokens,
                             estimated_cost_usd, task_type)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                    """, (
                        project_id, provider, model,
                        prompt_tokens, completion_tokens, total,
                        cost, task_type
                    ))
        except Exception as e:
            logger.warning(f"[AdminLogger] log_token_usage failed: {e}")
        finally:
            conn.close()

    threading.Thread(target=_write, daemon=True).start()
    logger.debug(
        f"[AdminLogger] Token log queued — {provider}/{model} "
        f"{total} tokens (~${cost:.6f}) [{task_type}]"
    )


def log_activity(
    event_type: str,
    message: str,
    severity: str = "info",
    project_id: Optional[str] = None,
    payload: Optional[dict] = None,
):
    """
    Fire-and-forget: push an event to the live activity feed.

    Args:
        event_type:  One of 'EXTRACT' | 'WRITE' | 'DEPLOY' | 'VERIFY' |
                     'ERROR' | 'CRAWL' | 'LINK' | 'STRATEGY'
        message:     Human-readable description of the event
        severity:    'info' | 'warn' | 'error'
        project_id:  UUID of the associated project/tenant (optional)
        payload:     Any extra JSON data to attach for drill-down
    """
    payload_json = json.dumps(payload) if payload else None

    def _write():
        conn = _get_db_conn()
        if not conn:
            return
        try:
            with conn:
                with conn.cursor() as cur:
                    cur.execute("""
                        INSERT INTO public.admin_activity_log
                            (project_id, event_type, message, payload, severity)
                        VALUES (%s, %s, %s, %s, %s)
                    """, (project_id, event_type, message, payload_json, severity))
        except Exception as e:
            logger.warning(f"[AdminLogger] log_activity failed: {e}")
        finally:
            conn.close()

    threading.Thread(target=_write, daemon=True).start()
    logger.debug(f"[AdminLogger] Activity queued — [{event_type}] {message}")


def log_deployment(
    adapter_type: str,
    success: bool,
    project_id: Optional[str] = None,
    brief_id: Optional[int] = None,
    status_code: Optional[int] = None,
    article_url: Optional[str] = None,
    commit_sha: Optional[str] = None,
    response_body: Optional[str] = None,
):
    """
    Fire-and-forget: record every Router Agent CMS push outcome.

    Args:
        adapter_type:   'wordpress' | 'webflow' | 'github'
        success:        Whether the push returned a 2xx response
        project_id:     UUID of the associated project/tenant
        brief_id:       ID of the content brief that was deployed
        status_code:    HTTP status code from the CMS API
        article_url:    Live URL of the published article
        commit_sha:     Git commit SHA (for GitHub adapter)
        response_body:  Raw response text (truncated to 500 chars)
    """
    truncated_body = (response_body or "")[:500]

    def _write():
        conn = _get_db_conn()
        if not conn:
            return
        try:
            with conn:
                with conn.cursor() as cur:
                    cur.execute("""
                        INSERT INTO public.deployment_logs
                            (project_id, brief_id, adapter_type, status_code,
                             response_body, article_url, commit_sha, success)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                    """, (
                        project_id, brief_id, adapter_type, status_code,
                        truncated_body, article_url, commit_sha, success
                    ))
        except Exception as e:
            logger.warning(f"[AdminLogger] log_deployment failed: {e}")
        finally:
            conn.close()

    threading.Thread(target=_write, daemon=True).start()
    status_str = "✅ SUCCESS" if success else "❌ FAILED"
    logger.debug(
        f"[AdminLogger] Deployment queued — {status_str} "
        f"{adapter_type} brief#{brief_id} [{status_code}]"
    )
