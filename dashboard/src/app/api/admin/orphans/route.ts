import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

/** GET /api/admin/orphans — entities with zero relationships */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const tenant = searchParams.get('tenant') || ''

  try {
    // Entities that have no matching row in relationships (as subject or object)
    let query = supabase
      .from('entities')
      .select('id, name, type, project_id, created_at, projects(name)')
      .order('created_at', { ascending: false })
      .limit(100)

    if (tenant) query = query.eq('project_id', tenant)

    const { data: entities, error: entErr } = await query
    if (entErr) throw entErr
    if (!entities?.length) return NextResponse.json({ orphans: [] })

    // Check which have relationships
    const { data: linked } = await supabase
      .from('relationships')
      .select('subject, object')

    const linkedNames = new Set<string>()
    linked?.forEach(r => {
      linkedNames.add(r.subject?.toLowerCase())
      linkedNames.add(r.object?.toLowerCase())
    })

    const orphans = entities.filter(e => !linkedNames.has(e.name?.toLowerCase()))

    return NextResponse.json({ orphans })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/** POST /api/admin/orphans — queue for linker or manually link */
export async function POST(req: Request) {
  try {
    const { entityId, action, subject, predicate, object: obj, projectId } = await req.json()

    if (action === 'queue') {
      // Add to linker queue
      const { error } = await supabase
        .from('linker_queue')
        .upsert({ entity_id: entityId, reason: 'orphan', status: 'pending' })
      if (error) throw error
      return NextResponse.json({ success: true, action: 'queued' })
    }

    if (action === 'link') {
      // Create manual relationship
      const { error } = await supabase
        .from('relationships')
        .insert({ subject, predicate, object: obj, project_id: projectId, weight: 0.8, status: 'verified' })
      if (error) throw error
      return NextResponse.json({ success: true, action: 'linked' })
    }

    if (action === 'delete') {
      const { error } = await supabase.from('entities').delete().eq('id', entityId)
      if (error) throw error
      return NextResponse.json({ success: true, action: 'deleted' })
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
