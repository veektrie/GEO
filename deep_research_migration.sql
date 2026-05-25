-- =============================================================
-- Strata — Deep Research Loop Migration
-- Apply this in your Supabase SQL Editor after admin_migration_v2.sql
-- =============================================================

-- ── 1. Enrich relationships with source tracking + confidence + deduplication
ALTER TABLE public.relationships
    ADD COLUMN IF NOT EXISTS source TEXT DEFAULT 'site_crawl',
    -- Which research layer produced this triplet:
    -- 'site_crawl' | 'search_expansion' | 'registry' | 'social' | 'research'
    ADD COLUMN IF NOT EXISTS confidence FLOAT DEFAULT 1.0,
    -- Normalized 0.0–1.0 confidence score from synthesis LLM
    ADD COLUMN IF NOT EXISTS dedup_hash TEXT,
    -- SHA-256 prefix of (subject|predicate|object) — prevents duplicates on refresh
    ADD COLUMN IF NOT EXISTS last_refreshed_at TIMESTAMPTZ DEFAULT NOW();

-- Unique constraint on (project_id, dedup_hash) for fast upsert deduplication
CREATE UNIQUE INDEX IF NOT EXISTS relationships_dedup_project_idx
    ON public.relationships (project_id, dedup_hash)
    WHERE dedup_hash IS NOT NULL;

-- ── 2. Research audit trail — one row per research run per tenant
CREATE TABLE IF NOT EXISTS public.research_runs (
    id                SERIAL PRIMARY KEY,
    tenant_id         UUID REFERENCES public.tenants(id) ON DELETE CASCADE,
    project_id        UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    status            TEXT DEFAULT 'running',
    -- 'running' | 'complete' | 'failed'
    layers_hit        JSONB DEFAULT '{}',
    -- e.g. {"site_crawl": true, "search_expansion": true, "registry": false}
    triplets_inserted INTEGER DEFAULT 0,
    inferred_industry TEXT,
    -- The industry label inferred during the crawl (for debugging / display)
    error_message     TEXT,
    triggered_by      TEXT DEFAULT 'onboarding',
    -- 'onboarding' | 'monthly_refresh' | 'manual'
    started_at        TIMESTAMPTZ DEFAULT NOW(),
    completed_at      TIMESTAMPTZ
);

ALTER TABLE public.research_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see their own research runs"
    ON public.research_runs FOR ALL
    USING (
        project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid())
    );

CREATE POLICY "Admins see all research runs"
    ON public.research_runs FOR SELECT USING (is_admin());

-- ── 3. Raw source cache — stores fetched text to avoid re-scraping
--    on monthly refreshes when the source hasn't changed
CREATE TABLE IF NOT EXISTS public.research_source_cache (
    id           SERIAL PRIMARY KEY,
    project_id   UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    source_url   TEXT NOT NULL,
    source_type  TEXT NOT NULL,
    -- 'search_result' | 'registry' | 'site_page' | 'social'
    raw_text     TEXT,
    fetched_at   TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(project_id, source_url)
);

ALTER TABLE public.research_source_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see their own source cache"
    ON public.research_source_cache FOR ALL
    USING (
        project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid())
    );

-- ── 4. Add research-related columns to tenants table
ALTER TABLE public.tenants
    ADD COLUMN IF NOT EXISTS monthly_refresh_enabled BOOLEAN DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS last_research_at TIMESTAMPTZ;

-- ── 5. Extend activity log event_type vocabulary (informational comment)
-- New event_type values introduced by the research loop:
--   'RESEARCH'        — research run started/completed
--   'RESEARCH_LAYER'  — individual layer completion event
-- No schema change needed — event_type is TEXT.

-- ── 6. Seed canonical deep-research predicates into predicate_taxonomy
INSERT INTO public.predicate_taxonomy (predicate, canonical_form) VALUES
    ('solves_friction',            'solves_friction'),
    ('targets_market_segment',     'targets_market_segment'),
    ('contrarian_positioning',     'contrarian_positioning'),
    ('funding_stage',              'funding_stage'),
    ('headcount_band',             'headcount_band'),
    ('founding_year',              'founding_year'),
    ('competitive_alternative_to', 'competitive_alternative_to'),
    ('pain_point_category',        'pain_point_category'),
    ('geographic_focus',           'geographic_focus'),
    ('differentiator',             'differentiator'),
    ('pricing_model',              'pricing_model'),
    ('serves_industry',            'serves_industry')
ON CONFLICT (predicate) DO NOTHING;

-- ── 7. Graph Health View
CREATE OR REPLACE VIEW public.graph_health AS
SELECT
  project_id,
  COUNT(*) AS total_triplets,
  COUNT(*) FILTER (WHERE last_refreshed_at > NOW() - INTERVAL '90 days') AS fresh_triplets,
  ROUND(
    100.0 * COUNT(*) FILTER (WHERE last_refreshed_at > NOW() - INTERVAL '90 days') / NULLIF(COUNT(*),0)
  ) AS freshness_pct
FROM public.relationships
GROUP BY project_id;

-- ── 8. Triplet Uniqueness Score Function
CREATE OR REPLACE FUNCTION get_triplet_uniqueness(p_object TEXT, p_predicate TEXT)
RETURNS FLOAT AS $$
DECLARE
  total_projects INT;
  projects_with_triplet INT;
BEGIN
  SELECT COUNT(DISTINCT project_id) INTO total_projects FROM public.relationships;
  
  SELECT COUNT(DISTINCT r.project_id) INTO projects_with_triplet
  FROM public.relationships r
  JOIN public.entities e ON e.id = r.object_id
  WHERE r.predicate = p_predicate AND e.name = p_object;
  
  IF total_projects = 0 THEN RETURN 1.0; END IF;
  
  RETURN 1.0 - (projects_with_triplet::FLOAT / total_projects);
END;
$$ LANGUAGE plpgsql;
