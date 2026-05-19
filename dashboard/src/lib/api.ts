const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'

export async function generateStrategy(location: string, provider = 'groq', project_id?: number) {
  const res = await fetch(`${API_BASE}/api/strategy/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location, provider, project_id }),
  })
  return res.json()
}

export async function generateArticle(provider = 'gemini', brief_id?: number, project_id?: number) {
  const res = await fetch(`${API_BASE}/api/writer/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, brief_id, project_id }),
  })
  return res.json()
}

export async function deployArticles(target_cms = 'wordpress', project_id?: number) {
  const res = await fetch(`${API_BASE}/api/router/deploy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_cms, project_id }),
  })
  return res.json()
}

export async function setBriefTone(brief_id: number, tone: string, project_id?: number) {
  const res = await fetch(`${API_BASE}/api/writer/set-tone`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brief_id, tone, project_id }),
  })
  return res.json()
}

export async function rejectBrief(id: number) {
  const res = await fetch(`${API_BASE}/api/briefs/${id}`, {
    method: 'DELETE',
  })
  return res.json()
}

export async function runVampire(target_url: string, location: string) {
  const res = await fetch(`${API_BASE}/api/vampire/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_url, location }),
  })
  return res.json()
}

export async function healthCheck() {
  const res = await fetch(`/api/health`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Engine offline')
  return res.json()
}

export async function initializeProject(tenantName: string, targetLocation: string, targetDomain: string, provider = 'groq') {
  const res = await fetch(`/api/initialize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tenant_name: tenantName, target_location: targetLocation, target_domain: targetDomain, provider }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || `Request failed with status ${res.status}`)
  return data
}

export async function listTones() {
  const res = await fetch(`${API_BASE}/api/tones`)
  return res.json()
}

export async function calibrateTone(tone_name: string, reference_url: string, word_count = 650, provider = 'groq') {
  const res = await fetch(`${API_BASE}/api/tones/calibrate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tone_name, reference_url, word_count, provider }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || 'Calibration failed')
  return data
}

export async function updateToneManually(tone_name: string, style_guide: string, few_shot: string, word_count: number) {
  const res = await fetch(`${API_BASE}/api/tones/${encodeURIComponent(tone_name)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ style_guide, few_shot, word_count }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || 'Update failed')
  return data
}

export async function calibrateToneFromText(tone_name: string, article_text: string, word_count = 650, provider = 'groq') {
  const res = await fetch(`${API_BASE}/api/tones/calibrate-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tone_name, article_text, word_count, provider }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || 'Calibration failed')
  return data
}
