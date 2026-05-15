import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

/** GET /api/admin/hallucinations — flagged facts that failed triangulation */
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('hallucination_flags')
      .select(`
        id, model_a_claim, model_b_claim,
        model_a_provider, model_b_provider,
        status, created_at,
        relationship_id,
        relationships(subject, predicate, object, project_id, projects(name))
      `)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) throw error
    return NextResponse.json({ flags: data || [] })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/** POST /api/admin/hallucinations — resolve a flag */
export async function POST(req: Request) {
  try {
    const { id, action, relId } = await req.json()
    // action: 'approve_a' | 'approve_b' | 'delete_both'

    if (action === 'delete_both') {
      await Promise.all([
        supabase.from('hallucination_flags').update({ status: 'deleted' }).eq('id', id),
        relId ? supabase.from('relationships').delete().eq('id', relId) : Promise.resolve(),
      ])
    } else {
      await supabase
        .from('hallucination_flags')
        .update({ status: action, reviewed_at: new Date().toISOString() })
        .eq('id', id)

      if (relId) {
        await supabase
          .from('relationships')
          .update({ status: 'verified' })
          .eq('id', relId)
      }
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
