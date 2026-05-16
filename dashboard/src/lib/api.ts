const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'

export async function generateStrategy(location: string, provider = 'groq') {
  const res = await fetch(`${API_BASE}/api/strategy/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location, provider }),
  })
  return res.json()
}

export async function generateArticle(provider = 'gemini') {
  const res = await fetch(`${API_BASE}/api/writer/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider }),
  })
  return res.json()
}

export async function deployArticles(target_cms = 'wordpress') {
  const res = await fetch(`${API_BASE}/api/router/deploy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_cms }),
  })
  return res.json()
}

export async function setBriefTone(brief_id: number, tone: string) {
  const res = await fetch(`${API_BASE}/api/writer/set-tone`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brief_id, tone }),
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

function adminHeaders(adminKey: string): Record<string, string> {
  return { 'Content-Type': 'application/json', 'X-Admin-Key': adminKey }
}

export async function listTones(adminKey: string) {
  const res = await fetch(`${API_BASE}/api/tones`, { headers: { 'X-Admin-Key': adminKey } })
  if (res.status === 403) throw new Error('forbidden')
  return res.json()
}

export async function calibrateTone(adminKey: string, tone_name: string, reference_url: string, word_count = 650, provider = 'groq') {
  const res = await fetch(`${API_BASE}/api/tones/calibrate`, {
    method: 'POST',
    headers: adminHeaders(adminKey),
    body: JSON.stringify({ tone_name, reference_url, word_count, provider }),
  })
  const data = await res.json()
  if (res.status === 403) throw new Error('forbidden')
  if (!res.ok) throw new Error(data.detail || 'Calibration failed')
  return data
}

export async function updateToneManually(adminKey: string, tone_name: string, style_guide: string, few_shot: string, word_count: number) {
  const res = await fetch(`${API_BASE}/api/tones/${encodeURIComponent(tone_name)}`, {
    method: 'PUT',
    headers: adminHeaders(adminKey),
    body: JSON.stringify({ style_guide, few_shot, word_count }),
  })
  const data = await res.json()
  if (res.status === 403) throw new Error('forbidden')
  if (!res.ok) throw new Error(data.detail || 'Update failed')
  return data
}

export async function calibrateToneFromText(adminKey: string, tone_name: string, article_text: string, word_count = 650, provider = 'groq') {
  const res = await fetch(`${API_BASE}/api/tones/calibrate-text`, {
    method: 'POST',
    headers: adminHeaders(adminKey),
    body: JSON.stringify({ tone_name, article_text, word_count, provider }),
  })
  const data = await res.json()
  if (res.status === 403) throw new Error('forbidden')
  if (!res.ok) throw new Error(data.detail || 'Calibration failed')
  return data
}
