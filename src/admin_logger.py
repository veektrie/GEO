"""
admin_logger.py — Shared instrumentation utility for the Strata GEO Engine.

Writes to Supabase tables:
  - admin_token_logs    (after every LLM call — token counts + Cencori request ID)
  - admin_activity_log  (at key Celery task milestones)
  - deployment_logs     (after every CMS push)

All writes are fire-and-forget via a background thread to ensure zero
performance impact on the main engine pipeline.

Cost tracking:
  USD cost is no longer estimated in-process. Cencori's dashboard tracks
  real per-request cost automatically. Rows in admin_token_logs can be
  cross-referenced to Cencori logs via the cencori_request_id column.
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


# ── Public API ───────────────────────────────────────────────────────────────

def log_token_usage(
    provider: str,
    model: str,
    prompt_tokens: int,
    completion_tokens: int,
    task_type: str = "unknown",
    project_id: Optional[str] = None,
    cencori_request_id: Optional[str] = None,
):
    """
    Fire-and-forget: record LLM token usage after every generate() call.

    Token counts are written to admin_token_logs for internal credit
    deduction via services/billing.py. USD cost is tracked by Cencori's
    dashboard and can be cross-referenced using cencori_request_id.

    Args:
        provider:            LLM provider alias ('groq', 'gemini', 'mistral', 'openai')
        model:               Model identifier string (e.g. 'llama-3.3-70b-versatile')
        prompt_tokens:       Token count for the input/system prompt
        completion_tokens:   Token count for the model's output
        task_type:           Engine task label ('extract' | 'write' | 'strategize' |
                             'vampire' | 'triangulate' | 'unknown')
        project_id:          UUID of the associated project/tenant (optional)
        cencori_request_id:  Cencori gateway request ID from 'x-cencori-request-id'
                             response header. Cross-references this row with the
                             Cencori dashboard log. Optional — logged without it
                             if the header is absent.
    """
    total = prompt_tokens + completion_tokens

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
                             task_type, cencori_request_id)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                    """, (
                        project_id, provider, model,
                        prompt_tokens, completion_tokens, total,
                        task_type, cencori_request_id
                    ))
        except Exception as e:
            logger.warning(f"[AdminLogger] log_token_usage failed: {e}")
        finally:
            conn.close()

    threading.Thread(target=_write, daemon=True).start()
    logger.debug(
        f"[AdminLogger] Token log queued — {provider}/{model} "
        f"{total} tokens [{task_type}]"
        + (f" cencori_req={cencori_request_id}" if cencori_request_id else "")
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
