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

export async function runVampire(target_url: string, location: string) {
  const res = await fetch(`${API_BASE}/api/vampire/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_url, location }),
  })
  return res.json()
}

export async function healthCheck() {
  const res = await fetch(`${API_BASE}/health`)
  return res.json()
}
