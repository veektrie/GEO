-- Supabase PostgreSQL Schema Initialization

-- Users Table (Leveraging Supabase Auth implicitly or storing app-specific profile data)
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT auth.uid(),
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects Table
CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    target_location TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Entities Table (for Knowledge Graph)
CREATE TABLE public.entities (
    id SERIAL PRIMARY KEY,
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type TEXT,
    proprietary_facts TEXT,
    UNIQUE(project_id, name)
);

-- Relationships Table (for Knowledge Graph)
CREATE TABLE public.relationships (
    id SERIAL PRIMARY KEY,
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    subject_id INTEGER REFERENCES public.entities(id) ON DELETE CASCADE,
    predicate TEXT NOT NULL,
    object_id INTEGER REFERENCES public.entities(id) ON DELETE CASCADE,
    weight FLOAT DEFAULT 1.0,
    UNIQUE(subject_id, predicate, object_id)
);

-- Content Briefs Table
CREATE TABLE public.content_briefs (
    id SERIAL PRIMARY KEY,
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    primary_entity_id INTEGER REFERENCES public.entities(id),
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    intent TEXT NOT NULL,
    lsi_keywords TEXT,
    information_gain TEXT,
    tone TEXT NOT NULL DEFAULT 'informational' CHECK (tone IN ('informational', 'academic', 'investigative', 'thought_leadership', 'sales', 'urgency', 'proof', 'problem_solution', 'deluxe', 'challenger', 'empathetic', 'narrative', 'conversational', 'educational', 'technical', 'clinical', 'financial', 'legal')),
    status TEXT DEFAULT 'draft',
    markdown_content TEXT,
    cms_target TEXT,
    cms_credentials TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Published Articles Table
CREATE TABLE public.published_articles (
    id SERIAL PRIMARY KEY,
    brief_id INTEGER REFERENCES public.content_briefs(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    total_revenue NUMERIC DEFAULT 0
);

-- Row Level Security (RLS) setup
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_briefs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.published_articles ENABLE ROW LEVEL SECURITY;

-- Allow users to only see their own data
CREATE POLICY "Users can view their own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can view their own projects" ON public.projects FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own entities" ON public.entities FOR ALL USING (project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));
CREATE POLICY "Users can view their own relationships" ON public.relationships FOR ALL USING (project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));
CREATE POLICY "Users can view their own content briefs" ON public.content_briefs FOR ALL USING (project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid()));
CREATE POLICY "Users can view their own published articles" ON public.published_articles FOR ALL USING (brief_id IN (SELECT id FROM public.content_briefs WHERE project_id IN (SELECT id FROM public.projects WHERE user_id = auth.uid())));
