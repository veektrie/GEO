-- Migration: Add Name, Contact Info, Website, and Company Fields to Waitlist
-- Date: 2026-06-16

CREATE TABLE IF NOT EXISTS public.waitlist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    company TEXT,
    whatsapp TEXT,
    imessage TEXT,
    preferred_contact TEXT,
    website TEXT,
    source TEXT DEFAULT 'direct_waitlist',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- In case the table already exists, ensure all columns exist:
ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS company TEXT;
ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS whatsapp TEXT;
ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS imessage TEXT;
ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS preferred_contact TEXT;
ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS website TEXT;
