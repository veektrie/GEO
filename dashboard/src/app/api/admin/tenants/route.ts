import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET() {
  try {
    // 1. All projects (tenants)
    const { data: projects, error: projErr } = await supabase
      .from('projects')
      .select('id, name, target_location, created_at, user_id')
      .order('created_at', { ascending: false })

    if (projErr) throw projErr
    if (!projects || projects.length === 0) {
      return NextResponse.json({ tenants: [] })
    }

    const projectIds = projects.map(p => p.id)

    // 2. Entity count per project (graph density)
    const { data: entities } = await supabase
      .from('entities')
      .select('project_id')
      .in('project_id', projectIds)

    const entityCount: Record<string, number> = {}
    entities?.forEach(e => {
      entityCount[e.project_id] = (entityCount[e.project_id] || 0) + 1
    })

    // 3. Relationship count per project
    const { data: relationships } = await supabase
      .from('relationships')
      .select('project_id')
      .in('project_id', projectIds)

    const relCount: Record<string, number> = {}
    relationships?.forEach(r => {
      relCount[r.project_id] = (relCount[r.project_id] || 0) + 1
    })

    // 4. Content brief status counts per project
    const { data: briefs } = await supabase
      .from('content_briefs')
      .select('project_id, status')
      .in('project_id', projectIds)

    const queueStatus: Record<string, Record<string, number>> = {}
    briefs?.forEach(b => {
      if (!queueStatus[b.project_id]) queueStatus[b.project_id] = {}
      queueStatus[b.project_id][b.status] = (queueStatus[b.project_id][b.status] || 0) + 1
    })

    // 5. Published articles per project (via brief → article join)
    const { data: briefIds } = await supabase
      .from('content_briefs')
      .select('id, project_id')
      .in('project_id', projectIds)

    const briefProjectMap: Record<number, string> = {}
    briefIds?.forEach(b => { briefProjectMap[b.id] = b.project_id })

    const allBriefIds = briefIds?.map(b => b.id) || []
    let publishedCount: Record<string, number> = {}

    if (allBriefIds.length > 0) {
      const { data: articles } = await supabase
        .from('published_articles')
        .select('brief_id')
        .in('brief_id', allBriefIds)

      articles?.forEach(a => {
        const pid = briefProjectMap[a.brief_id]
        if (pid) publishedCount[pid] = (publishedCount[pid] || 0) + 1
      })
    }

    // 6. Last activity per project
    const { data: activity } = await supabase
      .from('admin_activity_log')
      .select('project_id, created_at')
      .in('project_id', projectIds)
      .order('created_at', { ascending: false })

    const lastActivity: Record<string, string> = {}
    activity?.forEach(a => {
      if (a.project_id && !lastActivity[a.project_id]) {
        lastActivity[a.project_id] = a.created_at
      }
    })

    // 7. GSC token status per project
    const { data: gscTokens } = await supabase
      .from('gsc_tokens')
      .select('project_id, status, token_expiry')
      .in('project_id', projectIds)

    const gscStatus: Record<string, { status: string; expiry: string | null }> = {}
    gscTokens?.forEach(t => {
      gscStatus[t.project_id] = { status: t.status, expiry: t.token_expiry }
    })

    // 8. Competitor research count per project
    const { data: competitors } = await supabase
      .from('competitor_research')
      .select('project_id')
      .in('project_id', projectIds)

    const compCount: Record<string, number> = {}
    competitors?.forEach(c => {
      compCount[c.project_id] = (compCount[c.project_id] || 0) + 1
    })

    // 9. Build tenant objects with Authority Score
    const tenants = projects.map(p => {
      const pid = p.id
      const graphDensity = relCount[pid] || 0
      const published = publishedCount[pid] || 0
      const queue = queueStatus[pid] || {}
      const totalBriefs = Object.values(queue).reduce((s, v) => s + v, 0)

      // Authority Score formula (0–100)
      const authorityScore = Math.min(100, Math.round(
        (published * 8) +
        (Math.min(graphDensity, 100) * 0.4) +
        (Math.min(entityCount[pid] || 0, 50) * 0.2)
      ))

      return {
        id: pid,
        name: p.name,
        domain: p.target_location || '—',
        createdAt: p.created_at,
        graphDensity,
        entityCount: entityCount[pid] || 0,
        queue: {
          draft:     queue['draft']     || 0,
          writing:   queue['writing']   || 0,
          completed: queue['completed'] || 0,
          published: queue['published'] || 0,
          total: totalBriefs,
        },
        publishedCount: published,
        authorityScore,
        gsc: gscStatus[pid] || { status: 'none', expiry: null },
        lastActivity: lastActivity[pid] || null,
        competitorCount: compCount[pid] || 0,
        llmProvider: 'groq', // default — will expand with llm_config column
      }
    })

    return NextResponse.json({ tenants })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
