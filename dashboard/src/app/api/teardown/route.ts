import { NextRequest, NextResponse } from 'next/server'
import { isCompanyEmail, emailDomain, PERSONAL_INBOX_MESSAGE } from '@/lib/companyEmail'

// Server-side teardown intake. The Web3Forms key lives only in the
// WEB3FORMS_ACCESS_KEY environment variable, never in client code.
// Victory: rotate the previously exposed key and set the new one in the
// hosting environment before this goes live.

const MOTIONS = ['Outbound running', 'Founder-led sales', 'Inbound led', 'None yet']
const LEAKS = ['Wrong accounts', 'Unverified data', 'Broken sending', 'Replies not converting', 'CRM mess', 'Not sure yet']

// In-memory dedupe note: same email plus domain inside 30 days is treated as
// already logged. This resets on redeploy; move to the lead store when wired.
const seen = new Map<string, number>()
const DEDUPE_MS = 30 * 24 * 60 * 60 * 1000
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) return NextResponse.json({ error: 'Too many requests. Try again shortly.' }, { status: 429 })

  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }

  // Honeypot: real visitors never fill this. Drop silently.
  if (typeof body.company_fax === 'string' && body.company_fax.trim() !== '') {
    return NextResponse.json({ ok: true, status: 'logged' })
  }
  // Minimum fill time, set by the client on mount.
  if (typeof body.started_at === 'number' && Date.now() - body.started_at < 3000) {
    return NextResponse.json({ ok: true, status: 'logged' })
  }

  const website = String(body.website ?? '').trim()
  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim().toLowerCase()
  const motion = String(body.motion ?? '')
  const leak = String(body.leak ?? '')
  const context = String(body.context ?? '').trim().slice(0, 2000)

  if (!/^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(website)) {
    return NextResponse.json({ error: 'Enter your company website, for example yourcompany.com.', field: 'website' }, { status: 422 })
  }
  if (name.length < 2) return NextResponse.json({ error: 'Enter your full name.', field: 'name' }, { status: 422 })
  if (!isCompanyEmail(email)) return NextResponse.json({ error: PERSONAL_INBOX_MESSAGE, field: 'email' }, { status: 422 })
  if (!MOTIONS.includes(motion)) return NextResponse.json({ error: 'Pick your current pipeline motion.', field: 'motion' }, { status: 422 })
  if (!LEAKS.includes(leak)) return NextResponse.json({ error: 'Pick where pipeline leaks most.', field: 'leak' }, { status: 422 })

  const qualified = motion !== 'None yet'
  const dedupeKey = `${email}|${emailDomain(email)}`
  const last = seen.get(dedupeKey)
  if (last && Date.now() - last < DEDUPE_MS) {
    return NextResponse.json({ ok: true, status: 'already-logged', qualified })
  }
  seen.set(dedupeKey, Date.now())

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY
  if (!accessKey) {
    // Placeholder until Victory sets the rotated key in the environment.
    console.error('WEB3FORMS_ACCESS_KEY is not set. Teardown lead not emailed:', { website, email, motion, leak, qualified })
    return NextResponse.json({ error: 'Intake is being configured. Please try again shortly.' }, { status: 503 })
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `GTM teardown request: ${website}`,
      from_name: 'Strata website',
      website, name, email, motion, leak, context,
      qualified: qualified ? 'yes' : 'no, route to articles',
      source: 'aeostrata.com teardown form',
    }),
  })
  if (!res.ok) return NextResponse.json({ error: 'Submission failed. Please try again.' }, { status: 502 })

  return NextResponse.json({ ok: true, status: 'logged', qualified })
}
