-- tone_migration.sql
-- Run this on your Supabase dashboard to upgrade the live database.

ALTER TABLE public.content_briefs
  ADD COLUMN IF NOT EXISTS tone TEXT
    NOT NULL DEFAULT 'informational';

ALTER TABLE public.content_briefs
  DROP CONSTRAINT IF EXISTS content_briefs_tone_check;

ALTER TABLE public.content_briefs
  ADD CONSTRAINT content_briefs_tone_check
  CHECK (tone IN (
    'informational', 'academic', 'investigative', 'thought_leadership',
    'sales', 'urgency', 'proof', 'problem_solution',
    'deluxe', 'challenger', 'empathetic', 'narrative', 'conversational',
    'educational', 'technical', 'clinical', 'financial', 'legal'
  ));

CREATE INDEX IF NOT EXISTS idx_briefs_tone ON public.content_briefs (tone);
