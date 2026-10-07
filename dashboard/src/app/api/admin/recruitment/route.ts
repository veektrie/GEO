import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET() {
  try {
    const [
      { data: onboarding },
      { data: applications }
    ] = await Promise.all([
      supabase.from('onboarding_submissions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100),
      supabase.from('recruitment_applications')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100)
    ])

    return NextResponse.json({
      onboarding: onboarding || [],
      applications: applications || []
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const { id, type, status } = await req.json()
    const table = type === 'onboarding' ? 'onboarding_submissions' : 'recruitment_applications'
    
    const { error } = await supabase
      .from(table)
      .update({ status })
      .eq('id', id)

    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, resumeUrl, roleApplied, department, expectedSalary, isOpenApplication } = body

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required fields.' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('recruitment_applications')
      .insert({
        applicant_name: name,
        email: email,
        resume_url: resumeUrl || '',
        cv_url: resumeUrl || '',
        role_applied: roleApplied || 'Open Application',
        department: department || 'General',
        expected_salary: expectedSalary || '',
        is_open_application: isOpenApplication || false,
        status: 'new'
      })
      .select()

    if (error) throw error

    // Mirror notification via Web3Forms using global key
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY || 'db2f6226-2184-4663-a0a1-da0fcf4c7b3f'
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Strata Careers] New Candidate Application: ${name} (${roleApplied || 'Open Role'})`,
          from_name: 'Strata Careers Portal',
          to_email: 'adugbovictory@aeostrata.com',
          name,
          email,
          role_applied: roleApplied || 'Open Application',
          department: department || 'General',
          expected_salary: expectedSalary || 'Not specified',
          resume_url: resumeUrl || 'None attached',
          is_open_application: isOpenApplication ? 'Yes' : 'No',
          submission_time: new Date().toISOString(),
        }),
      })
    } catch (notifyErr) {
      console.warn('Web3Forms career notification forward failed:', notifyErr)
    }

    return NextResponse.json({ success: true, data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
