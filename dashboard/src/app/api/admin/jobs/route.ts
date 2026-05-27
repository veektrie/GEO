import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// GET — all jobs (admin view, includes inactive)
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('job_openings')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return NextResponse.json({ jobs: data || [] })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST — create a new job opening
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { title, department, location, salary, employment_type, summary, about, responsibilities, requirements } = body

    if (!title || !department || !salary || !summary) {
      return NextResponse.json({ error: 'Title, department, salary and summary are required.' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('job_openings')
      .insert({
        title,
        department,
        location: location || 'Remote',
        salary,
        employment_type: employment_type || 'Full-Time',
        summary,
        about: about || '',
        responsibilities: responsibilities || [],
        requirements: requirements || [],
        is_active: true,
      })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, job: data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// PUT — update or toggle a job opening
export async function PUT(req: Request) {
  try {
    const body = await req.json()
    const { id, ...updates } = body

    if (!id) return NextResponse.json({ error: 'Job ID is required.' }, { status: 400 })

    const { data, error } = await supabase
      .from('job_openings')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, job: data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// DELETE — remove a job opening
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: 'Job ID is required.' }, { status: 400 })

    const { error } = await supabase
      .from('job_openings')
      .delete()
      .eq('id', id)

    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
