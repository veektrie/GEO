-- ============================================================
-- Careers Module Migration
-- Run this in your Supabase SQL Editor
-- ============================================================

-- 1. Job Openings table (managed from admin dashboard)
CREATE TABLE IF NOT EXISTS public.job_openings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'Remote',
  salary TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'Full-Time',
  summary TEXT NOT NULL,
  about TEXT,
  responsibilities TEXT[] DEFAULT '{}',
  requirements TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Add role & department columns to recruitment_applications
ALTER TABLE public.recruitment_applications
  ADD COLUMN IF NOT EXISTS role_applied TEXT,
  ADD COLUMN IF NOT EXISTS department TEXT,
  ADD COLUMN IF NOT EXISTS expected_salary TEXT,
  ADD COLUMN IF NOT EXISTS cv_url TEXT,
  ADD COLUMN IF NOT EXISTS is_open_application BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS notes TEXT;

-- 3. RLS for job_openings (public read, service role write)
ALTER TABLE public.job_openings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active job openings" ON public.job_openings
  FOR SELECT USING (is_active = true);

CREATE POLICY "Service role can manage job openings" ON public.job_openings
  FOR ALL USING (auth.role() = 'service_role');

-- 4. Supabase Storage bucket for CVs
-- Run this in the Storage section OR via the Supabase dashboard:
-- Bucket name: cvs | Public: false
INSERT INTO storage.buckets (id, name, public)
VALUES ('cvs', 'cvs', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: allow public uploads (careers page), service role to read
CREATE POLICY "Anyone can upload CVs" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'cvs');

CREATE POLICY "Service role can read CVs" ON storage.objects
  FOR SELECT USING (bucket_id = 'cvs' AND auth.role() = 'service_role');
