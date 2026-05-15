import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

/** GET /api/admin/predicates — all predicates with usage counts */
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('relationships')
      .select('predicate, project_id')

    if (error) throw error

    // Aggregate locally
    const freq: Record<string, { count: number; projects: Set<string> }> = {}
    data?.forEach(r => {
      if (!r.predicate) return
      if (!freq[r.predicate]) freq[r.predicate] = { count: 0, projects: new Set() }
      freq[r.predicate].count++
      if (r.project_id) freq[r.predicate].projects.add(r.project_id)
    })

    const predicates = Object.entries(freq)
      .map(([predicate, { count, projects }]) => ({
        predicate,
        count,
        tenantCount: projects.size,
      }))
      .sort((a, b) => b.count - a.count)

    return NextResponse.json({ predicates })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/** POST /api/admin/predicates/merge — rename all instances of one predicate to another */
export async function POST(req: Request) {
  try {
    const { from: fromPred, to: toPred } = await req.json()
    if (!fromPred || !toPred) return NextResponse.json({ error: 'from and to required' }, { status: 400 })

    const { error, count } = await supabase
      .from('relationships')
      .update({ predicate: toPred })
      .eq('predicate', fromPred)

    if (error) throw error
    return NextResponse.json({ success: true, updated: count })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
