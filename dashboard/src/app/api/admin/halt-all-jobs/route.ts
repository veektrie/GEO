import { NextResponse } from 'next/server'

/**
 * POST /api/admin/halt-all-jobs
 * Sends a broadcast revoke to the GEO Engine's Celery cluster via
 * the Render API URL so all active tasks are stopped immediately.
 */
export async function POST() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  if (!apiUrl) {
    return NextResponse.json({ message: 'ENGINE_API_URL not configured.' }, { status: 503 })
  }

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/admin/halt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })

    if (res.ok) {
      return NextResponse.json({ message: '⛔ All active Celery tasks have been revoked.' })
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
