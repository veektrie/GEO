-- cencori_migration.sql
-- Phase 2: Add Cencori cross-reference columns to admin_token_logs
--
-- Run this once against your Supabase database before deploying the
-- Phase 2 engine changes. Both statements are idempotent (IF NOT EXISTS).
--
-- How to run:
--   Option A — Supabase SQL Editor:
--     Paste this file into https://supabase.com/dashboard/project/<project-id>/editor
--     and click Run.
--
--   Option B — psql:
--     psql $DATABASE_URL -f cencori_migration.sql
--
-- ─────────────────────────────────────────────────────────────────────────────

-- 1. cencori_request_id
--    Populated from the 'x-cencori-request-id' response header on every
--    LLM call. Use this to cross-reference a DB row with the matching
--    entry in the Cencori dashboard → Logs view.
ALTER TABLE public.admin_token_logs
  ADD COLUMN IF NOT EXISTS cencori_request_id TEXT;

COMMENT ON COLUMN public.admin_token_logs.cencori_request_id IS
  'Cencori gateway request ID (x-cencori-request-id header). '
  'Cross-references this row with the Cencori dashboard Logs entry. '
  'NULL for rows logged before Phase 2 or when the header was absent.';


-- 2. actual_cost_usd
--    Reserved for Phase 4 (daily cost reconciliation from Cencori Analytics API).
--    Adding now so the column exists and dashboard queries can reference it
--    without a second migration later.
ALTER TABLE public.admin_token_logs
  ADD COLUMN IF NOT EXISTS actual_cost_usd NUMERIC(10, 8);

COMMENT ON COLUMN public.admin_token_logs.actual_cost_usd IS
  'Actual USD cost confirmed by Cencori analytics reconciliation. '
  'Populated by the sync_cencori_costs Celery task (Phase 4). '
  'NULL until reconciliation runs for the row.';


-- 3. Drop estimated_cost_usd (no longer written by the engine)
--    Phase 2 removes the COST_RATES estimation from admin_logger.py.
--    The column is dropped here so the schema stays consistent.
--    If you need to keep historical estimates, comment this block out.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name   = 'admin_token_logs'
      AND column_name  = 'estimated_cost_usd'
  ) THEN
    ALTER TABLE public.admin_token_logs DROP COLUMN estimated_cost_usd;
  END IF;
END
$$;


-- ─── Verification query ───────────────────────────────────────────────────────
-- Run this after migration to confirm the schema:
--
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'admin_token_logs'
-- ORDER BY ordinal_position;
