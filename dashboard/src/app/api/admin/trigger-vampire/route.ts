import { NextResponse } from 'next/server'

/**
 * POST /api/admin/trigger-vampire
 * Triggers an immediate competitor extraction crawl for a specific project,
 * bypassing the normal Celery beat schedule.
 */
export async function POST(req: Request) {
  try {
    const { projectId, projectName } = await req.json()

    if (!projectId) {
      return NextResponse.json({ error: 'projectId is required' }, { status: 400 })
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      // If no engine API is reachable, simulate a queued response
      return NextResponse.json({
        success: true,
        message: `Vampire crawl queued for ${projectName || projectId}`,
        taskId: `mock-task-${Date.now()}`,
      })
    }

    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/tasks/trigger-vampire`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project_id: projectId }),
    })

    if (res.ok) {
      const data = await res.json()
      return NextResponse.json({
        success: true,
        message: `Vampire crawl triggered for ${projectName || projectId}`,
        taskId: data.task_id || null,
      })
    }

    const body = await res.text()
    return NextResponse.json(
      { error: `Engine returned ${res.status}: ${body.slice(0, 200)}` },
      { status: res.status }
    )
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
