import { NextResponse } from 'next/server'

export async function GET() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  if (!apiUrl) {
    // Fallback SQLite/demo mock response
    return NextResponse.json({
      total_tokens: 1250000,
      total_cost_usd: 18.75,
      providers: {
        groq: 850000,
        gemini: 300000,
        openai: 100000
      },
      tasks: {
        extract: 250000,
        write: 750000,
        strategize: 150000,
        vampire: 100000
      }
    })
  }

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/admin/token-burn-stats`, {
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
