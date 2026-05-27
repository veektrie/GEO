import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const applicantName = formData.get('applicantName') as string | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Only PDF and Word documents are accepted.' }, { status: 400 })
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File must be under 5MB.' }, { status: 400 })
    }

    const timestamp = Date.now()
    const safeName = (applicantName || 'applicant').replace(/[^a-z0-9]/gi, '-').toLowerCase()
    const ext = file.name.split('.').pop()
    const path = `${safeName}-${timestamp}.${ext}`

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const { data, error } = await supabase.storage
      .from('cvs')
      .upload(path, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) throw error

    // Generate a signed URL valid for 7 days (for admin review)
    const { data: signedData } = await supabase.storage
      .from('cvs')
      .createSignedUrl(data.path, 60 * 60 * 24 * 7)

    return NextResponse.json({
      success: true,
      path: data.path,
      url: signedData?.signedUrl || '',
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
