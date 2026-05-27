import { NextResponse } from 'next/server'

export async function GET() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  if (!apiUrl) {
    // Fallback SQLite/demo mock response
    return NextResponse.json({
      clashes: [
        {
          id: 1,
          subject: "Delaware SPV",
          predicate: "targets_market_segment",
          object: "Institutional Allocators",
          confidence: 0.55,
          alternative: {
            predicate: "targets_market_segment",
            object: "Retail Yield Searchers",
            confidence: 0.65
          },
          source_fragment: "While legal SPV structures are primarily configured for institutional LPs, retail allocators frequently target yield smart contracts..."
        }
      ]
    })
  }

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/admin/graph/clashes`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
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
