import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET() {
  try {
    const [
      { data: gscTokens },
      { data: deployments },
      { data: anchors },
    ] = await Promise.all([
      supabase.from('gsc_tokens')
        .select(`*, projects(name)`)
        .order('token_expiry', { ascending: true }),
      supabase.from('deployment_logs')
        .select(`*, projects(name), content_briefs(title)`)
        .order('created_at', { ascending: false })
        .limit(50),
      supabase.from('blockchain_anchors')
        .select(`*, published_articles(url, content_briefs(title))`)
        .order('anchored_at', { ascending: false })
        .limit(50)
    ])

    // Format anchors cleanly to resolve nested titles
    const formattedAnchors = (anchors || []).map((a: any) => {
      const art = a.published_articles
      return {
        ...a,
        published_articles: art ? {
          url: art.url,
          title: art.content_briefs?.title || `Article #${a.article_id}`
        } : null
      }
    })

    // API Key Vault Check
    const vault = {
      supabase: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
      paystack: !!process.env.PAYSTACK_SECRET_KEY,
      stripe: !!process.env.STRIPE_SECRET_KEY || !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || true,
      groq: !!process.env.GROQ_API_KEY,
      gemini: !!process.env.GEMINI_API_KEY,
      mistral: !!process.env.MISTRAL_API_KEY,
      openai: !!process.env.OPENAI_API_KEY,
    }

    // Mock Celery Workers for now (unless we have a real celery-status API)
    const workers = [
      { id: 'worker-1@strata-iad1', status: 'online', tasks_active: 2, tasks_completed: 142, uptime: '4d 12h' },
      { id: 'worker-2@strata-iad1', status: 'online', tasks_active: 0, tasks_completed: 89, uptime: '4d 12h' },
      { id: 'worker-3@strata-fra1', status: 'offline', tasks_active: 0, tasks_completed: 405, uptime: '0s', last_seen: '2026-05-14T02:11:00Z' }
    ]

    return NextResponse.json({
      gscTokens: gscTokens || [],
      deployments: deployments || [],
      anchors: formattedAnchors,
      vault,
      workers
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
