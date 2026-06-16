/**
 * lib/cencori.ts — Shared Cencori SDK client for the GEO dashboard.
 *
 * This file is server-only. Never import it from client components.
 * The CENCORI_API_KEY is a server-side secret (no NEXT_PUBLIC_ prefix).
 *
 * Usage:
 *   import { cencoriClient } from '@/lib/cencori'
 *   const response = await cencoriClient.ai.chat({ model: 'gpt-4o', messages })
 */

import { Cencori } from 'cencori'

if (!process.env.CENCORI_API_KEY) {
  // Warn at module load time so it surfaces in server logs immediately.
  // Does not throw — lets the app boot and fail gracefully at request time.
  console.warn(
    '[cencori] CENCORI_API_KEY is not set. ' +
    'Add it to .env.local: CENCORI_API_KEY=csk_...'
  )
}

/**
 * Singleton Cencori client.
 * Initialised once at module load; reused across all server-side requests.
 */
export const cencoriClient = new Cencori({
  apiKey: process.env.CENCORI_API_KEY || 'csk_build_dummy',
})
