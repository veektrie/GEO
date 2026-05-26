-- ============================================================
-- Strata Phase 6: Hybrid Credit Token System Migration
-- Run this once on your Supabase PostgreSQL instance.
-- ============================================================

-- ─── 1. Credit Packs Catalog ─────────────────────────────────────────────────
-- Defines purchasable top-up bundles available to customers.

CREATE TABLE IF NOT EXISTS public.credit_packs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,
    credits         BIGINT NOT NULL,
    price_usd_cents INTEGER NOT NULL,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed default credit pack catalog
-- Priced so customers can top up meaningfully without replacing the plan
INSERT INTO public.credit_packs (name, credits, price_usd_cents) VALUES
    ('Starter Pack',   2500,   2500),  -- $25  →  2,500 credits (~1 full deployment)
    ('Builder Pack',   5500,   5000),  -- $50  →  5,500 credits (~2.5 deployments)
    ('Scale Pack',    15000,  12500),  -- $125 → 15,000 credits (~7 deployments)
    ('Agency Pack',   35000,  25000)   -- $250 → 35,000 credits (~16 deployments, = 1 Foundation Node cycle)
ON CONFLICT DO NOTHING;

-- ─── 2. Customer Wallets ─────────────────────────────────────────────────────
-- One wallet per tenant. The current_balance is a denormalized cache
-- kept in sync with the ledger by the debit_credits() function.

CREATE TABLE IF NOT EXISTS public.customer_wallets (
    wallet_id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id               TEXT UNIQUE NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    current_balance         BIGINT NOT NULL DEFAULT 0,
    plan_tier               TEXT NOT NULL DEFAULT 'operator',  -- 'operator' | 'authority' | 'echelon'
    low_balance_threshold   BIGINT NOT NULL DEFAULT 3500,      -- 10% of Foundation Node (35,000)
    auto_topup_enabled      BOOLEAN NOT NULL DEFAULT FALSE,
    auto_topup_pack_id      UUID REFERENCES public.credit_packs(id),
    paystack_customer_code  TEXT,
    paystack_auth_code      TEXT,   -- Reusable card authorization token for auto top-ups
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── 3. Credit Ledger ────────────────────────────────────────────────────────
-- Append-only, immutable transaction log. Never UPDATE or DELETE rows.
-- Positive amount = deposit. Negative amount = debit.

CREATE TYPE IF NOT EXISTS credit_transaction_type AS ENUM (
    'GRANT',        -- Monthly subscription credit grant
    'CONSUMPTION',  -- Usage by an automated task
    'PURCHASE',     -- Manual or auto top-up
    'EXPIRATION',   -- Monthly unused credit expiry (if enforced)
    'REFUND'        -- Manual refund issued by admin
);

CREATE TABLE IF NOT EXISTS public.credit_ledger (
    transaction_id  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wallet_id       UUID NOT NULL REFERENCES public.customer_wallets(wallet_id),
    tenant_id       TEXT NOT NULL,
    transaction_type credit_transaction_type NOT NULL,
    amount          BIGINT NOT NULL,    -- Positive for deposits, negative for consumption
    balance_after   BIGINT NOT NULL,    -- Snapshot of wallet balance after this transaction
    metadata        JSONB,              -- e.g. {"task": "article_generation", "brief_id": 42, "paystack_ref": "abc"}
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast per-tenant history lookups
CREATE INDEX IF NOT EXISTS idx_credit_ledger_tenant_id  ON public.credit_ledger(tenant_id);
CREATE INDEX IF NOT EXISTS idx_credit_ledger_wallet_id  ON public.credit_ledger(wallet_id);
CREATE INDEX IF NOT EXISTS idx_credit_ledger_created_at ON public.credit_ledger(created_at DESC);

-- ─── 4. Atomic Debit Function ────────────────────────────────────────────────
-- Atomically debits credits and writes the ledger row in a single transaction.
-- Returns the new balance. Raises an exception if insufficient funds.

CREATE OR REPLACE FUNCTION public.debit_credits(
    p_tenant_id     TEXT,
    p_amount        BIGINT,     -- Positive number representing credits to debit
    p_metadata      JSONB DEFAULT '{}'::JSONB
)
RETURNS BIGINT
LANGUAGE plpgsql
AS $$
DECLARE
    v_wallet        public.customer_wallets%ROWTYPE;
    v_new_balance   BIGINT;
BEGIN
    -- Lock the wallet row for this tenant to prevent race conditions
    SELECT * INTO v_wallet
    FROM public.customer_wallets
    WHERE tenant_id = p_tenant_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Wallet not found for tenant: %', p_tenant_id;
    END IF;

    IF v_wallet.current_balance < p_amount THEN
        RAISE EXCEPTION 'Insufficient credits. Balance: %, Required: %', v_wallet.current_balance, p_amount;
    END IF;

    v_new_balance := v_wallet.current_balance - p_amount;

    UPDATE public.customer_wallets
    SET current_balance = v_new_balance,
        updated_at = NOW()
    WHERE wallet_id = v_wallet.wallet_id;

    INSERT INTO public.credit_ledger
        (wallet_id, tenant_id, transaction_type, amount, balance_after, metadata)
    VALUES
        (v_wallet.wallet_id, p_tenant_id, 'CONSUMPTION', -p_amount, v_new_balance, p_metadata);

    RETURN v_new_balance;
END;
$$;

-- ─── 5. Credit Grant Function ────────────────────────────────────────────────
-- Used by webhook handler to grant subscription or top-up credits.

CREATE OR REPLACE FUNCTION public.grant_credits(
    p_tenant_id         TEXT,
    p_amount            BIGINT,
    p_transaction_type  credit_transaction_type DEFAULT 'GRANT',
    p_metadata          JSONB DEFAULT '{}'::JSONB
)
RETURNS BIGINT
LANGUAGE plpgsql
AS $$
DECLARE
    v_wallet        public.customer_wallets%ROWTYPE;
    v_new_balance   BIGINT;
BEGIN
    SELECT * INTO v_wallet
    FROM public.customer_wallets
    WHERE tenant_id = p_tenant_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Wallet not found for tenant: %', p_tenant_id;
    END IF;

    v_new_balance := v_wallet.current_balance + p_amount;

    UPDATE public.customer_wallets
    SET current_balance = v_new_balance,
        updated_at = NOW()
    WHERE wallet_id = v_wallet.wallet_id;

    INSERT INTO public.credit_ledger
        (wallet_id, tenant_id, transaction_type, amount, balance_after, metadata)
    VALUES
        (v_wallet.wallet_id, p_tenant_id, p_transaction_type, p_amount, v_new_balance, p_metadata);

    RETURN v_new_balance;
END;
$$;

-- ─── 6. RLS Policies ─────────────────────────────────────────────────────────
-- Service role (backend) has full access. Anon/authenticated see nothing by default.

ALTER TABLE public.customer_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_ledger    ENABLE ROW LEVEL SECURITY;

-- Allow service role full access (backend uses service role key)
CREATE POLICY "service_role_wallet_all" ON public.customer_wallets
    FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "service_role_ledger_all" ON public.credit_ledger
    FOR ALL USING (auth.role() = 'service_role');
