/**
 * app/api/ai/chat/route.ts — Server-side AI chat endpoint via Cencori.
 *
 * Supports both streaming and non-streaming modes:
 *   - POST { messages, model?, stream: true  } → text/event-stream (SSE)
 *   - POST { messages, model?, stream: false } → { content, usage }
 *
 * The model defaults to 'gemini-2.5-flash' to align with the engine's
 * existing default fast model for dashboard-facing operations.
 *
 * Security:
 *   - Route is server-side only. CENCORI_API_KEY never reaches the client.
 *   - Protected by the Supabase auth cookie check in src/middleware.ts
 *     when mounted under /admin. Public access for /api/ai/chat is
 *     intentional for the demo extract widget — add auth header checks
 *     here if this route needs to be restricted.
 */

import { NextRequest, NextResponse } from 'next/server'
import { cencoriClient } from '@/lib/cencori'

// ── Types ────────────────────────────────────────────────────────────────────

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface ChatRequestBody {
  messages: ChatMessage[]
  model?: string
  stream?: boolean
}

// Default model — fast, capable, matches engine's secondary LLM
const DEFAULT_MODEL = 'router-reasoning'

// ── Route Handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  // Parse body
  let body: ChatRequestBody
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const { messages, model = DEFAULT_MODEL, stream = false } = body

  // Validate
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: 'messages must be a non-empty array.' },
      { status: 400 }
    )
  }

  if (!process.env.CENCORI_API_KEY) {
    return NextResponse.json(
      { error: 'CENCORI_API_KEY is not configured on the server.' },
      { status: 503 }
    )
  }

  // ── Streaming path ────────────────────────────────────────────────────────
  if (stream) {
    try {
      const readable = new ReadableStream({
        async start(controller) {
          const encoder = new TextEncoder()
          try {
            const chatStream = cencoriClient.ai.chatStream({ model, messages })
            for await (const chunk of chatStream) {
              // SSE format: "data: <delta>\n\n"
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ delta: chunk.delta })}\n\n`)
              )
            }
            // Signal end-of-stream
            controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          } catch (err: any) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ error: err?.message ?? 'Stream error' })}\n\n`
              )
            )
          } finally {
            controller.close()
          }
        },
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        },
      })
    } catch (err: any) {
      return NextResponse.json(
        { error: err?.message ?? 'Streaming failed.' },
        { status: 500 }
      )
    }
  }

  // ── Non-streaming path ────────────────────────────────────────────────────
  try {
    const response = await cencoriClient.ai.chat({ model, messages })

    return NextResponse.json({
      content: response.content,
      model: response.model,
      usage: response.usage,
      finishReason: response.finishReason,
    })
  } catch (err: any) {
    const status = err?.status ?? 500
    return NextResponse.json(
      { error: err?.message ?? 'Chat request failed.' },
      { status }
    )
  }
}
