-- =============================================================
-- Strata — Vector DB / pgvector RAG Migration
-- Apply this in your Supabase SQL Editor for Phase 2
-- =============================================================

-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create knowledge_graph_embeddings table
CREATE TABLE IF NOT EXISTS public.knowledge_graph_embeddings (
    id                SERIAL PRIMARY KEY,
    project_id        UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    tenant_id         UUID REFERENCES public.tenants(id) ON DELETE CASCADE,
    entity_name       TEXT NOT NULL,
    chunk_content     TEXT NOT NULL,
    embedding         VECTOR(1536), -- 1536 dimensions for OpenAI text-embedding-3-small
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast cosine similarity search
CREATE INDEX IF NOT EXISTS knowledge_graph_embeddings_vector_idx
    ON public.knowledge_graph_embeddings
    USING hnsw (embedding vector_cosine_ops);

-- Enable RLS
ALTER TABLE public.knowledge_graph_embeddings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users see their own embeddings"
    ON public.knowledge_graph_embeddings FOR ALL
    USING (
        project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid())
    );

CREATE POLICY "Admins see all embeddings"
    ON public.knowledge_graph_embeddings FOR SELECT USING (is_admin());
