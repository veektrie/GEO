import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  if (!apiUrl) {
    // Fallback SQLite/demo mock response
    const { text, tone } = await req.json()
    return NextResponse.json({
      original: text,
      transformed: `[Simulated ${tone.toUpperCase()} transformation]: The asset targets real estate compliance anchors in the State of Delaware. Verification structures are securely anchored to the decentralized ledger.`,
      shift_score: 88,
      tone
    })
  }

  try {
    const payload = await req.json()
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/tones/simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      return NextResponse.json(await res.json())
    }

    const body = await res.text()
    return NextResponse.json(
      { message: `Engine returned ${res.status}: ${body.slice(0, 200)}` },
      { status: res.status }
    )
  } catch (err: any) {
    return NextResponse.json(
      { message: `Could not reach engine: ${err.message}` },
      { status: 502 }
    )
  }
}
