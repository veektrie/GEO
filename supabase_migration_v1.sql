-- Migration: Expansion of GEO Engine Schema
-- Date: 2026-05-13

-- 1. Competitor Vampire (Research Data)
CREATE TABLE IF NOT EXISTS public.competitor_research (
    id SERIAL PRIMARY KEY,
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    competitor_url TEXT NOT NULL,
    top_keywords TEXT[],
    content_gaps TEXT,
    last_analyzed TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Authority Dashboard (Performance Tracking)
CREATE TABLE IF NOT EXISTS public.performance_metrics (
    id SERIAL PRIMARY KEY,
    article_id INTEGER REFERENCES public.published_articles(id) ON DELETE CASCADE,
    date DATE DEFAULT CURRENT_DATE,
    impressions INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    avg_position FLOAT,
    UNIQUE(article_id, date)
);

-- 3. Secure Onboarding Submissions
CREATE TABLE IF NOT EXISTS public.onboarding_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    form_data JSONB NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Recruitment Applications
CREATE TABLE IF NOT EXISTS public.recruitment_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    applicant_name TEXT NOT NULL,
    email TEXT NOT NULL,
    resume_url TEXT,
    payment_method TEXT DEFAULT 'ACH',
    status TEXT DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Enhanced Content Briefs (AEO Support)
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'content_briefs' AND COLUMN_NAME = 'faq_json_ld') THEN
        ALTER TABLE public.content_briefs ADD COLUMN faq_json_ld JSONB;
    END IF;
END $$;

-- 6. Row Level Security (RLS)
ALTER TABLE public.competitor_research ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recruitment_applications ENABLE ROW LEVEL SECURITY;

-- 7. RLS Policies

-- Competitor Research: Users can only view/manage research for their own projects
CREATE POLICY "Users can manage their own competitor research" ON public.competitor_research
    FOR ALL USING (project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));

-- Performance Metrics: Users can only view metrics for their own articles
CREATE POLICY "Users can view their own performance metrics" ON public.performance_metrics
    FOR SELECT USING (article_id IN (
        SELECT pa.id FROM public.published_articles pa
        JOIN public.content_briefs cb ON pa.brief_id = cb.id
        WHERE cb.project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid())
    ));

-- Onboarding: Users can manage their own submissions
CREATE POLICY "Users can manage their own onboarding submissions" ON public.onboarding_submissions
    FOR ALL USING (project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));

-- Recruitment: Admin policy (assuming a role-based or specific logic, but for now simple restricted view)
-- Note: In a real app, you'd likely have a 'recruiter' role.
CREATE POLICY "Users can view their own applications" ON public.recruitment_applications
    FOR SELECT USING (email = (SELECT email FROM public.users WHERE id = auth.uid()));
