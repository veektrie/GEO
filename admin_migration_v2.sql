-- =============================================================
-- Strata Admin Command Center — Migration v2
-- Apply this in your Supabase SQL Editor
-- =============================================================

-- 1. Admin role column on users table
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'user';

-- 2. Admin check function (used by all RLS policies below)
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- 3. LLM token usage log (powers the Intelligence Monitor burn rate + model distribution)
CREATE TABLE IF NOT EXISTS public.admin_token_logs (
    id          SERIAL PRIMARY KEY,
    project_id  UUID REFERENCES public.projects(id) ON DELETE SET NULL,
    provider    TEXT NOT NULL,            -- 'groq' | 'gemini' | 'mistral' | 'openai'
    model       TEXT NOT NULL,
    prompt_tokens      INTEGER DEFAULT 0,
    completion_tokens  INTEGER DEFAULT 0,
    total_tokens       INTEGER DEFAULT 0,
    estimated_cost_usd NUMERIC(10,6) DEFAULT 0,
    task_type   TEXT,                     -- 'extract' | 'write' | 'triangulate' | 'strategize' | 'vampire'
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Engine activity log (powers the live feed in the Intelligence Monitor)
CREATE TABLE IF NOT EXISTS public.admin_activity_log (
    id          SERIAL PRIMARY KEY,
    project_id  UUID REFERENCES public.projects(id) ON DELETE SET NULL,
    event_type  TEXT NOT NULL,            -- 'EXTRACT' | 'WRITE' | 'DEPLOY' | 'VERIFY' | 'ERROR' | 'CRAWL' | 'LINK'
    message     TEXT NOT NULL,
    payload     JSONB,
    severity    TEXT DEFAULT 'info',      -- 'info' | 'warn' | 'error'
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Deployment log (every CMS push the Router Agent makes)
CREATE TABLE IF NOT EXISTS public.deployment_logs (
    id           SERIAL PRIMARY KEY,
    project_id   UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    brief_id     INTEGER REFERENCES public.content_briefs(id) ON DELETE SET NULL,
    adapter_type TEXT NOT NULL,           -- 'wordpress' | 'webflow' | 'github'
    status_code  INTEGER,
    response_body TEXT,
    article_url  TEXT,
    commit_sha   TEXT,
    success      BOOLEAN DEFAULT FALSE,
    created_at   TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Hallucination flags (triangulation failures queued for review)
CREATE TABLE IF NOT EXISTS public.hallucination_flags (
    id                 SERIAL PRIMARY KEY,
    relationship_id    INTEGER REFERENCES public.relationships(id) ON DELETE CASCADE,
    model_a_claim      TEXT,
    model_b_claim      TEXT,
    model_a_provider   TEXT,
    model_b_provider   TEXT,
    status             TEXT DEFAULT 'pending',  -- 'pending' | 'approved_a' | 'approved_b' | 'deleted'
    reviewed_at        TIMESTAMP WITH TIME ZONE,
    created_at         TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Linker queue (orphan nodes flagged for the Linker Agent)
CREATE TABLE IF NOT EXISTS public.linker_queue (
    id         SERIAL PRIMARY KEY,
    entity_id  INTEGER REFERENCES public.entities(id) ON DELETE CASCADE,
    reason     TEXT DEFAULT 'orphan',
    status     TEXT DEFAULT 'pending',    -- 'pending' | 'processed' | 'failed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. GSC OAuth tokens per project
CREATE TABLE IF NOT EXISTS public.gsc_tokens (
    id           SERIAL PRIMARY KEY,
    project_id   UUID REFERENCES public.projects(id) ON DELETE CASCADE UNIQUE,
    access_token  TEXT,
    refresh_token TEXT,
    token_expiry  TIMESTAMP WITH TIME ZONE,
    last_sync     TIMESTAMP WITH TIME ZONE,
    status        TEXT DEFAULT 'valid'    -- 'valid' | 'expiring' | 'expired'
);

-- 9. Blockchain content anchors
CREATE TABLE IF NOT EXISTS public.blockchain_anchors (
    id           SERIAL PRIMARY KEY,
    article_id   INTEGER REFERENCES public.published_articles(id) ON DELETE CASCADE,
    content_hash TEXT NOT NULL,
    txid         TEXT UNIQUE,
    chain        TEXT DEFAULT 'polygon',
    block_number BIGINT,
    status       TEXT DEFAULT 'pending',  -- 'pending' | 'confirmed'
    anchored_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Predicate taxonomy (canonical predicate set for the graph)
CREATE TABLE IF NOT EXISTS public.predicate_taxonomy (
    id             SERIAL PRIMARY KEY,
    predicate      TEXT UNIQUE NOT NULL,
    canonical_form TEXT,
    usage_count    INTEGER DEFAULT 0,
    created_at     TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.admin_token_logs     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_activity_log   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deployment_logs      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hallucination_flags  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.linker_queue         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gsc_tokens           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blockchain_anchors   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.predicate_taxonomy   ENABLE ROW LEVEL SECURITY;

-- All admin tables: admins only
CREATE POLICY "Admins only" ON public.admin_token_logs    FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.admin_activity_log  FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.deployment_logs     FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.hallucination_flags FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.linker_queue        FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.gsc_tokens          FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.blockchain_anchors  FOR ALL USING (is_admin());
CREATE POLICY "Admins only" ON public.predicate_taxonomy  FOR ALL USING (is_admin());

-- Expand existing policies so admins can see all tenant data
CREATE POLICY "Admins see all projects"      ON public.projects        FOR SELECT USING (is_admin() OR user_id = auth.uid());
CREATE POLICY "Admins see all briefs"        ON public.content_briefs  FOR SELECT USING (is_admin() OR project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));
CREATE POLICY "Admins see all articles"      ON public.published_articles FOR SELECT USING (is_admin() OR brief_id IN (SELECT id FROM public.content_briefs WHERE project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid())));
CREATE POLICY "Admins see all entities"      ON public.entities         FOR SELECT USING (is_admin() OR project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));
CREATE POLICY "Admins see all relationships" ON public.relationships    FOR SELECT USING (is_admin() OR project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));

-- ============================================================
-- Per-provider cost rates (USD per 1M tokens) for cost calc
-- ============================================================
CREATE TABLE IF NOT EXISTS public.llm_cost_rates (
    provider TEXT NOT NULL,
    model    TEXT NOT NULL,
    input_cost_per_1m  NUMERIC(10,4) DEFAULT 0,
    output_cost_per_1m NUMERIC(10,4) DEFAULT 0,
    PRIMARY KEY (provider, model)
);

ALTER TABLE public.llm_cost_rates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins only" ON public.llm_cost_rates FOR ALL USING (is_admin());

-- Seed default rates
INSERT INTO public.llm_cost_rates (provider, model, input_cost_per_1m, output_cost_per_1m) VALUES
    ('groq',    'llama3-70b-8192',       0.59,   0.79),
    ('gemini',  'gemini-1.5-pro',        1.25,   5.00),
    ('mistral', 'mistral-large-latest',  2.00,   6.00),
    ('openai',  'gpt-4o',               2.50,   10.00)
ON CONFLICT DO NOTHING;
