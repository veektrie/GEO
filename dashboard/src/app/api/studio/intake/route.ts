import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const WEB3FORMS_KEY = process.env.WEB3FORMS_ACCESS_KEY || 'db2f6226-2184-4663-a0a1-da0fcf4c7b3f'

const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      name,
      email,
      company,
      stage,
      pillars = [],
      platforms = [],
      timeline,
      budget,
      brief,
      link,
      whatsapp,
    } = body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
    }

    if (!name || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 })
    }

    // ── 1. Submit to Web3Forms ────────────────────────────────────────────────
    const formattedMessage = `
========================================
NEW STRATA LAUNCH STUDIO FOUNDER BRIEF
========================================

FOUNDER DETAILS:
- Name: ${name}
- Email: ${email}
- Company / Project: ${company || 'Not specified'}
- WhatsApp / Phone: ${whatsapp || 'Not provided'}
- Deck / Figma / URL: ${link || 'None provided'}

PROJECT SPECIFICATIONS:
- Stage: ${stage || 'Idea Stage'}
- Target Delivery Window: ${timeline || 'Flexible'}
- Estimated Budget Range: ${budget || 'To be scoped'}
- Requested Service Pillars: ${pillars.length > 0 ? pillars.join(', ') : 'All Studio Pillars'}
- Target Technology Stack: ${platforms.length > 0 ? platforms.join(', ') : 'Full Stack'}

CONCEPT & BRIEF OVERVIEW:
${brief || 'No additional notes provided.'}

========================================
Submitted via aeostrata.com/services/launch-studio
`

    let web3FormsSuccess = false
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Launch Studio Brief] ${company ? company : name} (${stage || 'Idea'})`,
          from_name: 'Strata Launch Studio',
          name: name.trim(),
          email: email.trim().toLowerCase(),
          message: formattedMessage,
          company: company || '',
          project_stage: stage || '',
          target_timeline: timeline || '',
          pillars: Array.isArray(pillars) ? pillars.join(', ') : '',
          tech_stack: Array.isArray(platforms) ? platforms.join(', ') : '',
          brief: brief || '',
          url_or_deck: link || '',
        }),
      })

      const w3Data = await w3Res.json()
      if (w3Data.success) {
        web3FormsSuccess = true
      } else {
        console.warn('[studio-intake] Web3Forms response error:', w3Data)
      }
    } catch (w3Err) {
      console.error('[studio-intake] Web3Forms fetch error:', w3Err)
    }

    // ── 2. Redundant database record in Supabase ──────────────────────────────
    if (supabase) {
      try {
        await supabase
          .from('waitlist')
          .upsert(
            {
              email: email.trim().toLowerCase(),
              name: name.trim(),
              company: company ? company.trim() : null,
              website: link ? link.trim() : null,
              whatsapp: whatsapp ? whatsapp.trim() : null,
              source: `launch_studio_${stage || 'brief'}`,
            },
            { onConflict: 'email' }
          )
      } catch (dbErr) {
        console.error('[studio-intake] Supabase logging error:', dbErr)
      }
    }

    return NextResponse.json({
      success: true,
      web3FormsDelivered: web3FormsSuccess,
      message: 'Founder brief received. Our team will review your scope and get back to you within 24 hours.',
    })
  } catch (err) {
    console.error('[studio-intake] Unexpected error:', err)
    return NextResponse.json({ error: 'Failed to process brief submission. Please try again.' }, { status: 500 })
  }
}
