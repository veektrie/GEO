"""
services/cencori_analytics.py — Cencori cost reconciliation service.

Pulls per-request cost data from the Cencori dashboard API and writes
actual_cost_usd back to admin_token_logs, matched on cencori_request_id.

This runs once daily via the sync_cencori_costs Celery beat task (05:00 UTC).
It is entirely optional — the engine operates normally without it. Its only
purpose is to backfill actual_cost_usd so the admin dashboard can show
real provider costs instead of NULL.

API surface used:
  Native Cencori endpoint — see https://cencori.com/docs
  Base: https://cencori.com
  Auth: CENCORI_API_KEY header (not Authorization: Bearer)

Endpoint assumed:
  GET https://cencori.com/api/v1/usage
  Query params: since=<ISO-8601 datetime>
  Response: { "data": [ { "request_id", "model", "prompt_tokens",
                           "completion_tokens", "cost_usd", "created_at" } ] }

If Cencori has not yet published a usage endpoint, this service no-ops
gracefully. Enable it by setting CENCORI_ANALYTICS_ENABLED=true in .env
once you have confirmed the endpoint is available for your account tier.
"""

import os
import logging
import requests
from datetime import datetime, timedelta, timezone
from typing import Optional

logger = logging.getLogger(__name__)

# ── Config ────────────────────────────────────────────────────────────────────

CENCORI_BASE        = "https://cencori.com"
USAGE_ENDPOINT      = f"{CENCORI_BASE}/api/v1/usage"
REQUEST_TIMEOUT_SEC = 20

# Feature flag — set CENCORI_ANALYTICS_ENABLED=true in .env to activate.
# Defaults OFF so the task no-ops until you have confirmed endpoint access.
_ANALYTICS_ENABLED = os.environ.get("CENCORI_ANALYTICS_ENABLED", "false").lower() == "true"


# ── Fetch ─────────────────────────────────────────────────────────────────────

def fetch_cencori_usage(since_hours: int = 25) -> list[dict]:
    """
    Fetch usage records from Cencori for the last N hours.

    Returns a list of dicts with at least:
        { request_id, model, prompt_tokens, completion_tokens,
          cost_usd, created_at }

    Returns an empty list on any error or if the feature flag is off.
    Errors are logged as warnings — never raised — so the Celery task
    continues to completion even if the analytics call fails.

    Args:
        since_hours: How far back to fetch records (default 25h provides
                     a 1h overlap window to catch any late-arriving records
                     from the previous daily run).
    """
    if not _ANALYTICS_ENABLED:
        logger.debug(
            "[CencoriAnalytics] CENCORI_ANALYTICS_ENABLED is not set to 'true'. "
            "Skipping usage fetch. Set it in .env once you have confirmed "
            "endpoint access for your account tier."
        )
        return []

    api_key = os.environ.get("CENCORI_API_KEY")
    if not api_key:
        logger.warning("[CencoriAnalytics] CENCORI_API_KEY not set. Cannot fetch usage.")
        return []

    since = (
        datetime.now(timezone.utc) - timedelta(hours=since_hours)
    ).isoformat()

    try:
        resp = requests.get(
            USAGE_ENDPOINT,
            headers={
                # Native Cencori endpoints use CENCORI_API_KEY header directly
                # (not Authorization: Bearer — that's the OpenAI-compat endpoint)
                "CENCORI_API_KEY": api_key,
                "Content-Type":   "application/json",
                "Accept":         "application/json",
            },
            params={"since": since},
            timeout=REQUEST_TIMEOUT_SEC,
        )

        if resp.status_code == 404:
            logger.warning(
                "[CencoriAnalytics] Usage endpoint returned 404. "
                "This endpoint may not yet be available for your Cencori plan. "
                "Disable CENCORI_ANALYTICS_ENABLED until confirmed available."
            )
            return []

        if resp.status_code == 401:
            logger.warning(
                "[CencoriAnalytics] Usage endpoint returned 401 Unauthorized. "
                "Verify CENCORI_API_KEY is correct and has analytics read permission."
            )
            return []

        resp.raise_for_status()
        data = resp.json()
        records = data.get("data", [])
        logger.info(
            f"[CencoriAnalytics] Fetched {len(records)} usage records "
            f"(since {since})."
        )
        return records

    except requests.exceptions.Timeout:
        logger.warning(
            f"[CencoriAnalytics] Usage fetch timed out after {REQUEST_TIMEOUT_SEC}s."
        )
        return []
    except requests.exceptions.ConnectionError as e:
        logger.warning(f"[CencoriAnalytics] Connection error fetching usage: {e}")
        return []
    except Exception as e:
        logger.warning(f"[CencoriAnalytics] Unexpected error fetching usage: {e}")
        return []


# ── Reconcile ─────────────────────────────────────────────────────────────────

def reconcile_actual_costs(db_conn) -> int:
    """
    Match Cencori usage records to admin_token_logs rows by cencori_request_id
    and write back the actual_cost_usd from Cencori.

    Only updates rows where:
      - cencori_request_id matches a Cencori usage record
      - actual_cost_usd IS NULL (skips already-reconciled rows)

    Args:
        db_conn: A live psycopg2 connection. Caller is responsible for
                 opening and closing it. The function commits after writing.

    Returns:
        int: Number of rows updated (0 if analytics is disabled or no matches).
    """
    records = fetch_cencori_usage()
    if not records:
        return 0

    updated = 0
    try:
        with db_conn.cursor() as cur:
            for record in records:
                req_id   = record.get("request_id")
                cost_usd = record.get("cost_usd")

                if not req_id or cost_usd is None:
                    continue

                cur.execute(
                    """
                    UPDATE public.admin_token_logs
                       SET actual_cost_usd = %s
                     WHERE cencori_request_id = %s
                       AND actual_cost_usd IS NULL
                    """,
                    (cost_usd, req_id),
                )
                updated += cur.rowcount

        db_conn.commit()
        logger.info(
            f"[CencoriAnalytics] Reconciled actual_cost_usd for {updated} rows."
        )
    except Exception as e:
        logger.warning(f"[CencoriAnalytics] reconcile_actual_costs DB write failed: {e}")
        try:
            db_conn.rollback()
        except Exception:
            pass

    return updated
