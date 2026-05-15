import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const page     = parseInt(searchParams.get('page')   || '1')
  const pageSize = parseInt(searchParams.get('size')   || '50')
  const search   = searchParams.get('q')   || ''
  const status   = searchParams.get('status') || ''
  const tenant   = searchParams.get('tenant') || ''

  const from = (page - 1) * pageSize
  const to   = from + pageSize - 1

  try {
    let query = supabase
      .from('relationships')
      .select(`
        id,
        subject,
        predicate,
        object,
        weight,
        status,
        project_id,
        created_at,
        projects(name)
      `, { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to)

    if (search) {
      query = query.or(
        `subject.ilike.%${search}%,predicate.ilike.%${search}%,object.ilike.%${search}%`
      )
    }
    if (status) query = query.eq('status', status)
    if (tenant) query = query.eq('project_id', tenant)

    const { data, error, count } = await query
    if (error) throw error

    return NextResponse.json({
      triplets: data || [],
      total: count || 0,
      page,
      pageSize,
      pages: Math.ceil((count || 0) / pageSize),
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status: newStatus } = await req.json()
    if (!id || !newStatus) return NextResponse.json({ error: 'id and status required' }, { status: 400 })

    const { error } = await supabase
      .from('relationships')
      .update({ status: newStatus })
      .eq('id', id)

    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })

    const { error } = await supabase.from('relationships').delete().eq('id', id)
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
