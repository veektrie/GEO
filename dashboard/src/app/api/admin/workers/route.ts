import { NextResponse } from 'next/server'

const PYTHON_API_URL = process.env.PYTHON_API_URL || 'http://127.0.0.1:8000'

export async function GET() {
  try {
    const res = await fetch(`${PYTHON_API_URL}/api/admin/workers`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) {
      return NextResponse.json({ workerCount: 0, error: 'Backend returned error' }, { status: res.status })
    }
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err: any) {
    // Backend unreachable — return graceful zero rather than 500
    return NextResponse.json({ workerCount: 0, error: 'Backend offline' }, { status: 200 })
  }
}
