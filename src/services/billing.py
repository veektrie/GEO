"""
Strata Billing Service — Hybrid Credit Token System
====================================================
Architecture:
  - Redis cache: sub-millisecond balance check during hot execution paths.
  - PostgreSQL ledger: immutable, append-only source of truth.
  - Paystack: webhook handler for subscription grant & auto top-up charges.

Plan Credit Allocations:
  operator  (Foundation Node)   →  35,000 credits / billing cycle
  authority (Growth Architect)  → 150,000 credits / billing cycle
  echelon   (Master Architect)  → Custom / unlimited (no wallet enforcement)

Credit Cost Table:
  article_generation   →   400 credits
  deep_research        → 1,500 credits
  competitor_crawl     → 3,000 credits
  editor_revision      →   200 credits
  blockchain_anchor    →    20 credits
"""

import os
import json
import logging
import requests
from sqlalchemy import text

logger = logging.getLogger(__name__)

# ─── Plan Definitions ────────────────────────────────────────────────────────

PLAN_CREDIT_GRANTS: dict[str, int | None] = {
    "operator":  35_000,    # Foundation Node  — covers ~15 full deployments
    "authority": 150_000,   # Growth Architect — covers ~50 deployments + vampire crawls
    "echelon":   None,      # Master Architect — unlimited, no enforcement
}

# Credits consumed per operation type (calibrated to real compute cost)
CREDIT_COSTS: dict[str, int] = {
    "article_generation": 400,    # Long-form generation ~2k tokens output
    "deep_research":      1_500,  # 4-layer research pipeline: crawl + 4 LLM calls
    "competitor_crawl":   3_000,  # Full domain vampire extraction via headless browser
    "editor_revision":    200,    # Adversarial critique pass per revision loop
    "blockchain_anchor":  20,     # Base L2 gas + ledger write
}

# Full autonomous deployment cost breakdown:
#   deep_research (1500) + article_generation (400) + editor_revision (200) + blockchain_anchor (20)
#   = 2,120 credits per deployment
#   Foundation Node:  15 × 2,120 = 31,800 → 35,000 allocation gives ~10% buffer
#   Growth Architect: 50 × 2,120 = 106,000 + 10 crawls (30,000) = 136,000 → 150,000 allocation

# Auto top-up threshold as a fraction of plan allocation
AUTO_TOPUP_THRESHOLD_PCT = 0.10  # Trigger when balance < 10% of plan allocation


# ─── Redis Helper (optional, graceful fallback) ───────────────────────────────

def _get_redis():
    """Returns a Redis client or None if Redis is unavailable."""
    try:
        import redis
        r = redis.from_url(os.environ.get("REDIS_URL", "redis://localhost:6379/0"), decode_responses=True)
        r.ping()
        return r
    except Exception:
        return None


def _cache_key(tenant_id: str) -> str:
    return f"strata:wallet:{tenant_id}"


# ─── BillingService ──────────────────────────────────────────────────────────

class BillingService:
    """
    Core credit ledger and wallet management service.
    Designed to be instantiated once as a module-level singleton.
    """

    def __init__(self):
        self.redis = _get_redis()
        if self.redis:
            logger.info("[BILLING] Redis connected — fast balance caching enabled.")
        else:
            logger.warning("[BILLING] Redis unavailable — falling back to DB-only balance checks.")

    # ── Balance Check ─────────────────────────────────────────────────────────

    def check_balance(self, tenant_id: str, engine) -> int | None:
        """
        Returns the current credit balance for a tenant.
        Checks Redis first (fast path), falls back to PostgreSQL.
        Returns None if the wallet does not exist (e.g. echelon / unlimited tier).
        """
        # Fast path: Redis
        if self.redis:
            cached = self.redis.get(_cache_key(tenant_id))
            if cached is not None:
                return int(cached)

        # Slow path: PostgreSQL
        try:
            with engine.connect() as conn:
                row = conn.execute(
                    text("SELECT current_balance, plan_tier FROM customer_wallets WHERE tenant_id = :tid"),
                    {"tid": tenant_id}
                ).fetchone()
                if not row:
                    return None
                balance, plan_tier = row
                if plan_tier == "echelon":
                    return None  # Unlimited — no enforcement

                # Warm the Redis cache
                if self.redis:
                    self.redis.set(_cache_key(tenant_id), str(balance), ex=300)  # 5 min TTL
                return int(balance)
        except Exception as e:
            logger.error(f"[BILLING] check_balance DB error for {tenant_id}: {e}")
            return None

    # ── Guard Check ───────────────────────────────────────────────────────────

    def has_sufficient_credits(self, tenant_id: str, operation: str, engine) -> bool:
        """
        Returns True if the tenant can afford the given operation.
        Echelon tenants always return True (unlimited).
        """
        cost = CREDIT_COSTS.get(operation, 0)
        if cost == 0:
            return True

        balance = self.check_balance(tenant_id, engine)
        if balance is None:
            return True  # Unlimited tier

        return balance >= cost

    # ── Debit Credits ─────────────────────────────────────────────────────────

    def debit(self, tenant_id: str, operation: str, engine, metadata: dict | None = None) -> bool:
        """
        Debits credits for the given operation.
        Uses the PostgreSQL debit_credits() function for atomicity.
        Updates Redis cache after successful debit.
        Returns True on success, False on failure (insufficient funds or DB error).
        """
        cost = CREDIT_COSTS.get(operation, 0)
        if cost == 0:
            return True

        balance = self.check_balance(tenant_id, engine)
        if balance is None:
            return True  # Unlimited tier

        meta = json.dumps(metadata or {})
        try:
            with engine.begin() as conn:
                row = conn.execute(
                    text("SELECT public.debit_credits(:tid, :amt, :meta::jsonb)"),
                    {"tid": tenant_id, "amt": cost, "meta": meta}
                ).scalar()
                new_balance = int(row)

            # Update Redis cache
            if self.redis:
                self.redis.set(_cache_key(tenant_id), str(new_balance), ex=300)

            logger.info(f"[BILLING] Debited {cost} credits from {tenant_id} for '{operation}'. New balance: {new_balance}")

            # Async: check if auto top-up is needed
            self._check_auto_topup(tenant_id, new_balance, engine)

            return True
        except Exception as e:
            if "Insufficient credits" in str(e):
                logger.warning(f"[BILLING] Insufficient credits for {tenant_id}: operation='{operation}', cost={cost}")
            else:
                logger.error(f"[BILLING] debit() error for {tenant_id}: {e}")
            return False

    # ── Grant Credits ─────────────────────────────────────────────────────────

    def grant_credits(self, tenant_id: str, amount: int, transaction_type: str = "GRANT",
                      metadata: dict | None = None, engine=None) -> bool:
        """
        Grants credits to a tenant wallet (called by Paystack webhook).
        transaction_type: 'GRANT' | 'PURCHASE' | 'REFUND'
        """
        meta = json.dumps(metadata or {})
        try:
            with engine.begin() as conn:
                row = conn.execute(
                    text("SELECT public.grant_credits(:tid, :amt, :tt::credit_transaction_type, :meta::jsonb)"),
                    {"tid": tenant_id, "amt": amount, "tt": transaction_type, "meta": meta}
                ).scalar()
                new_balance = int(row)

            # Bust Redis cache
            if self.redis:
                self.redis.set(_cache_key(tenant_id), str(new_balance), ex=300)

            logger.info(f"[BILLING] Granted {amount} credits ({transaction_type}) to {tenant_id}. Balance: {new_balance}")
            return True
        except Exception as e:
            logger.error(f"[BILLING] grant_credits() error for {tenant_id}: {e}")
            return False

    # ── Auto Top-Up ───────────────────────────────────────────────────────────

    def _check_auto_topup(self, tenant_id: str, current_balance: int, engine):
        """
        Checks if the tenant qualifies for an auto top-up and triggers it.
        Only Growth Architect (authority) tenants with auto_topup_enabled=True.
        """
        try:
            with engine.connect() as conn:
                row = conn.execute(
                    text("""
                        SELECT cw.auto_topup_enabled, cw.paystack_auth_code,
                               cw.auto_topup_pack_id, cw.low_balance_threshold,
                               cp.credits AS pack_credits, cp.price_usd_cents,
                               cw.plan_tier
                        FROM customer_wallets cw
                        LEFT JOIN credit_packs cp ON cp.id = cw.auto_topup_pack_id
                        WHERE cw.tenant_id = :tid
                    """),
                    {"tid": tenant_id}
                ).fetchone()

            if not row:
                return

            (auto_topup_enabled, auth_code, pack_id, threshold,
             pack_credits, price_cents, plan_tier) = row

            if plan_tier != "authority" or not auto_topup_enabled:
                return

            if current_balance > threshold:
                return

            if not auth_code or not pack_credits:
                logger.warning(f"[BILLING] Auto top-up configured for {tenant_id} but missing auth_code or pack.")
                return

            self.trigger_auto_topup(tenant_id, auth_code, pack_credits, price_cents, engine)
        except Exception as e:
            logger.error(f"[BILLING] _check_auto_topup error for {tenant_id}: {e}")

    def trigger_auto_topup(self, tenant_id: str, auth_code: str, credits: int,
                           price_cents: int, engine) -> bool:
        """
        Fires a Paystack recurring charge using a saved authorization code.
        On success, calls grant_credits() to add the purchased credits.
        """
        secret_key = os.environ.get("PAYSTACK_SECRET_KEY", "")
        if not secret_key:
            logger.error("[BILLING] PAYSTACK_SECRET_KEY not set — cannot trigger auto top-up.")
            return False

        payload = {
            "authorization_code": auth_code,
            "amount": price_cents,    # Paystack expects amount in kobo/cents
            "email": f"{tenant_id}@strata.internal",  # Placeholder; use real email in prod
            "metadata": {
                "tenant_id": tenant_id,
                "auto_topup": True,
                "credits": credits,
            }
        }

        try:
            resp = requests.post(
                "https://api.paystack.co/transaction/charge_authorization",
                json=payload,
                headers={"Authorization": f"Bearer {secret_key}"},
                timeout=15
            )
            data = resp.json()
            if data.get("status") and data.get("data", {}).get("status") == "success":
                ref = data["data"].get("reference", "")
                self.grant_credits(
                    tenant_id=tenant_id,
                    amount=credits,
                    transaction_type="PURCHASE",
                    metadata={"source": "auto_topup", "paystack_ref": ref},
                    engine=engine
                )
                logger.info(f"[BILLING] Auto top-up success for {tenant_id}: {credits} credits, ref={ref}")
                return True
            else:
                logger.error(f"[BILLING] Auto top-up Paystack response: {data}")
                return False
        except Exception as e:
            logger.error(f"[BILLING] trigger_auto_topup() HTTP error for {tenant_id}: {e}")
            return False


# ─── Module Singleton ─────────────────────────────────────────────────────────

billing = BillingService()
