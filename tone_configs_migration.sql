-- tone_configs_migration.sql
-- Stores LLM-calibrated tone configs sourced from reference URLs.
-- Run once in Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.tone_configs (
    id SERIAL PRIMARY KEY,
    tone_name TEXT NOT NULL UNIQUE,
    style_guide TEXT NOT NULL,
    few_shot TEXT NOT NULL,
    word_count INTEGER NOT NULL DEFAULT 650,
    reference_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tone_configs_name ON public.tone_configs (tone_name);
