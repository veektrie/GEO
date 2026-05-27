import { NextResponse } from 'next/server'

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  if (!apiUrl) {
    return NextResponse.json({
      status: 'success',
      latency_ms: 620,
      cms_platform: 'wordpress',
      slug: 'simulated-delaware-spv-custody',
      headers: {
        'Content-Type': 'application/json',
        'X-Strata-Integrity-Signature': 'sha256-42acb...'
      },
      payload: {
        title: 'Delaware SPV RWA Custody Framework',
        status: 'draft',
        categories: ['Securities Compliance', 'Web3 Infrastructure']
      }
    })
  }

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/tenants/${id}/cms-test`, {
      method: 'POST',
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
