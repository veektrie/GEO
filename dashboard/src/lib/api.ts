const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'

/** Shared helper: parse JSON and throw a structured error on non-2xx */
async function apiFetch<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(input, init)
  } catch (networkErr: any) {
    throw new Error(`Network error — cannot reach engine. ${networkErr?.message ?? ''}`.trim())
  }
  let data: any
  try {
    data = await res.json()
  } catch {
    data = {}
  }
  if (!res.ok) {
    const msg = data?.error || data?.detail || data?.message || `Request failed (${res.status})`
    throw new Error(msg)
  }
  return data as T
}

export async function generateStrategy(location: string, provider = 'router-fast', project_id?: number) {
  return apiFetch<any>(`${API_BASE}/api/strategy/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location, provider, project_id }),
  })
}

export async function generateArticle(provider = 'router-reasoning', brief_id?: number, project_id?: number) {
  return apiFetch<any>(`${API_BASE}/api/writer/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, brief_id, project_id }),
  })
}

export async function deployArticles(target_cms = 'wordpress', project_id?: number) {
  return apiFetch<any>(`${API_BASE}/api/router/deploy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_cms, project_id }),
  })
}

export async function setBriefTone(brief_id: number, tone: string, project_id?: number) {
  return apiFetch<any>(`${API_BASE}/api/writer/set-tone`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brief_id, tone, project_id }),
  })
}

export async function rejectBrief(id: number) {
  return apiFetch<any>(`${API_BASE}/api/briefs/${id}`, { method: 'DELETE' })
}

export async function runVampire(target_url: string, location: string) {
  return apiFetch<any>(`${API_BASE}/api/vampire/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_url, location }),
  })
}

export async function healthCheck() {
  return apiFetch<any>(`/api/health`, { cache: 'no-store' })
}

export async function initializeProject(tenantName: string, targetLocation: string, targetDomain: string, provider = 'router-fast') {
  return apiFetch<any>(`/api/initialize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tenant_name: tenantName, target_location: targetLocation, target_domain: targetDomain, provider }),
  })
}

export async function listTones() {
  return apiFetch<any>(`${API_BASE}/api/tones`)
}

export async function calibrateTone(tone_name: string, reference_url: string, word_count = 650, provider = 'router-fast') {
  return apiFetch<any>(`${API_BASE}/api/tones/calibrate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tone_name, reference_url, word_count, provider }),
  })
}

export async function updateToneManually(tone_name: string, style_guide: string, few_shot: string, word_count: number) {
  return apiFetch<any>(`${API_BASE}/api/tones/${encodeURIComponent(tone_name)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ style_guide, few_shot, word_count }),
  })
}

export async function calibrateToneFromText(tone_name: string, article_text: string, word_count = 650, provider = 'router-fast') {
  return apiFetch<any>(`${API_BASE}/api/tones/calibrate-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tone_name, article_text, word_count, provider }),
  })
}
