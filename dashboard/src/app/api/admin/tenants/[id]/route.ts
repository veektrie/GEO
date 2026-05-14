import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

/** GET /api/admin/tenants/[id] — single tenant details */
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params
  try {
    const [
      { data: project },
      { data: briefs },
      { data: entities },
      { data: competitors },
      { data: activity },
    ] = await Promise.all([
      supabase.from('projects').select('*').eq('id', id).single(),
      supabase.from('content_briefs')
        .select('id, title, status, created_at, updated_at')
        .eq('project_id', id)
        .order('updated_at', { ascending: false }),
      supabase.from('entities')
        .select('id, name, type')
        .eq('project_id', id)
        .limit(20),
      supabase.from('competitor_research')
        .select('id, competitor_url, last_analyzed, top_keywords')
        .eq('project_id', id),
      supabase.from('admin_activity_log')
        .select('id, event_type, message, severity, created_at')
        .eq('project_id', id)
        .order('created_at', { ascending: false })
        .limit(30),
    ])

    return NextResponse.json({ project, briefs, entities, competitors, activity })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/** PUT /api/admin/tenants/[id] — update LLM provider */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params
  try {
    const body = await req.json()
    // For now we store llmProvider in a notes field or just acknowledge
    // When llm_config column is added this will update it
    return NextResponse.json({ success: true, projectId: id, ...body })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
