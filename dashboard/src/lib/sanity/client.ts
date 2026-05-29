import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const isValidProjectId = projectId && /^[a-z0-9-]+$/.test(projectId) && projectId !== 'your_sanity_project_id'

export const client = createClient({
  projectId: isValidProjectId ? projectId : 'mock-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-05-01',
  useCdn: process.env.NODE_ENV === 'production',
  stega: {
    enabled: false,
    studioUrl: '/studio',
  },
})

// Override fetch on the client instance directly to avoid build-time crashes when Sanity is not configured yet
const originalFetch = client.fetch.bind(client)

client.fetch = (async function safeFetch<R>(query: string, params: any = {}, options: any = {}): Promise<R> {
  if (!isValidProjectId) {
    console.warn(`[Sanity Client] Sanity project ID is not configured or is a placeholder. Skipping query: ${query.substring(0, 60)}...`)
    const trimmed = query.trim()
    const isSingle = trimmed.endsWith('[0]') || (trimmed.includes('[0]') && !trimmed.includes('| order'))
    return (isSingle ? null : []) as unknown as R
  }
  try {
    return await originalFetch(query, params, options)
  } catch (error) {
    console.error('[Sanity Client] Fetch failed:', error)
    const trimmed = query.trim()
    const isSingle = trimmed.endsWith('[0]') || (trimmed.includes('[0]') && !trimmed.includes('| order'))
    return (isSingle ? null : []) as unknown as R
  }
}) as any
