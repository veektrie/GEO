import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const { error } = await supabase
      .from('waitlist')
      .upsert({ email, source: 'blog_newsletter' }, { onConflict: 'email', ignoreDuplicates: true })

    // Forward to Web3Forms
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY || 'db2f6226-2184-4663-a0a1-da0fcf4c7b3f',
          subject: `[Strata Newsletter] New Subscriber: ${email}`,
          from_name: 'Strata Insights Newsletter',
          email: email.trim().toLowerCase(),
          message: `New newsletter subscription: ${email}`,
        }),
      })
    } catch (w3Err) {
      console.warn('[newsletter] Web3Forms notification failed:', w3Err)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[newsletter] Unexpected error:', err)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
