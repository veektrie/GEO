import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Instantiate Supabase with Service Role key to bypass RLS for insertions
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, domain, company, preferredContact, contactValue, source } = body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    if (!name || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 })
    }

    if (!domain || domain.trim().length === 0) {
      return NextResponse.json({ error: 'Website URL is required.' }, { status: 400 })
    }

    const cleanDomain = domain.replace(/https?:\/\//, '').replace(/\/$/, '').trim()

    // Prepare table payload
    const payload: any = {
      email: email.trim().toLowerCase(),
      name: name.trim(),
      company: company ? company.trim() : null,
      preferred_contact: preferredContact || 'none',
      website: cleanDomain,
      source: source || 'direct_waitlist'
    }

    // Assign contact info based on selected method
    if (preferredContact === 'whatsapp' && contactValue) {
      payload.whatsapp = contactValue.trim()
      payload.imessage = null
    } else if (preferredContact === 'imessage' && contactValue) {
      payload.imessage = contactValue.trim()
      payload.whatsapp = null
    } else {
      payload.whatsapp = null
      payload.imessage = null
      payload.preferred_contact = 'none'
    }

    const { error } = await supabase
      .from('waitlist')
      .upsert(payload, { onConflict: 'email' })

    // Forward to Web3Forms for direct notification
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY || 'db2f6226-2184-4663-a0a1-da0fcf4c7b3f',
          subject: `[Strata Waitlist / Lead] ${company || name} (${cleanDomain})`,
          from_name: 'Strata Platform Lead',
          name: name.trim(),
          email: email.trim().toLowerCase(),
          website: cleanDomain,
          company: company || '',
          preferred_contact: preferredContact,
          contact_value: contactValue || '',
          source: source || 'direct_waitlist',
        }),
      })
    } catch (w3Err) {
      console.warn('[waitlist-api] Web3Forms notification failed:', w3Err)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[waitlist-api] Unexpected error:', err)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
