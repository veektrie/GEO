'use client'
import { useState, useEffect, useCallback } from 'react'
import styles from '../admin.module.css'

// All 17 tones grouped exactly as in prompts.py
const TONE_CATEGORIES: Record<string, string[]> = {
  'Analytical & Authority': ['informational', 'academic', 'investigative', 'thought_leadership'],
  'Conversion & Persuasion': ['sales', 'urgency', 'proof', 'problem_solution'],
  'Brand & Voice':           ['deluxe', 'challenger', 'empathetic', 'narrative', 'conversational'],
  'Industry-Grade':          ['educational', 'technical', 'clinical', 'financial', 'legal'],
}
const ALL_TONES = Object.values(TONE_CATEGORIES).flat()

type ToneConfig = {
  tone: string
  source: string
  style_guide: string
  few_shot: string
  word_count: number
  builtin_style_guide?: string
  builtin_few_shot?: string
}

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

async function apiFetch(path: string, opts?: RequestInit) {
  const res = await fetch(`${API}${path}`, opts)
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || 'Request failed')
  return data
}

export default function AdminToneEnginePage() {
  const [tones, setTones] = useState<ToneConfig[]>([])
  const [selected, setSelected] = useState<ToneConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Edit fields
  const [editStyleGuide, setEditStyleGuide] = useState('')
  const [editFewShot, setEditFewShot]       = useState('')
  const [editWordCount, setEditWordCount]   = useState(650)

  // Calibration extras
  const [activeTab, setActiveTab] = useState<'edit' | 'url' | 'text' | 'simulate'>('edit')
  const [refUrl, setRefUrl]       = useState('')
  const [refText, setRefText]     = useState('')

  // Simulation Playground States
  const [simText, setSimText] = useState('')
  const [simResult, setSimResult] = useState<{ transformed: string; shift_score: number } | null>(null)
  const [simulating, setSimulating] = useState(false)

  const loadTones = useCallback(async () => {
    setLoading(true)
    try {
      const data = await apiFetch('/api/tones')
      const serverMap = new Map<string, ToneConfig>(data.tones.map((t: ToneConfig) => [t.tone, t]))
      // Merge server data with the known list so the full 17 always appear
      const merged: ToneConfig[] = ALL_TONES.map(name =>
        serverMap.get(name) ?? { tone: name, source: 'built-in', style_guide: '', few_shot: '', word_count: 650 }
      )
      // Append any custom tones from server not in the default list
      data.tones.forEach((t: ToneConfig) => {
        if (!ALL_TONES.includes(t.tone)) merged.push(t)
      })
      setTones(merged)
    } catch {
      // Engine offline — build the list from the known names with empty configs
      setTones(ALL_TONES.map(n => ({ tone: n, source: 'built-in', style_guide: '', few_shot: '', word_count: 650 })))
    }
    setLoading(false)
  }, [])

  useEffect(() => { loadTones() }, [loadTones])

  function pickTone(t: ToneConfig) {
    setSelected(t)
    setEditStyleGuide(t.style_guide)
    setEditFewShot(t.few_shot)
    setEditWordCount(t.word_count || 650)
    setMsg(null)
    setActiveTab('edit')
    setRefUrl('')
    setRefText('')
  }

  function patchLocalTone(updated: ToneConfig) {
    setTones(prev => prev.map(t => t.tone === updated.tone ? updated : t))
    setSelected(updated)
    setEditStyleGuide(updated.style_guide)
    setEditFewShot(updated.few_shot)
    setEditWordCount(updated.word_count)
  }

  async function handleSaveManual() {
    if (!selected) return
    setSaving(true); setMsg(null)
    try {
      await apiFetch(`/api/tones/${encodeURIComponent(selected.tone)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ style_guide: editStyleGuide, few_shot: editFewShot, word_count: editWordCount }),
      })
      const updated = { ...selected, source: 'overridden', style_guide: editStyleGuide, few_shot: editFewShot, word_count: editWordCount }
      patchLocalTone(updated)
      setMsg({ type: 'success', text: `"${selected.tone}" saved and live immediately.` })
    } catch (e: any) { setMsg({ type: 'error', text: e.message }) }
    setSaving(false)
  }

  async function handleCalibrateUrl() {
    if (!selected || !refUrl) return
    setSaving(true); setMsg(null)
    try {
      const data = await apiFetch('/api/tones/calibrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tone_name: selected.tone, reference_url: refUrl, word_count: editWordCount }),
      })
      const updated = { ...selected, source: 'overridden', style_guide: data.style_guide, few_shot: data.few_shot }
      patchLocalTone(updated)
      setMsg({ type: 'success', text: `"${selected.tone}" calibrated from URL and live.` })
    } catch (e: any) { setMsg({ type: 'error', text: e.message }) }
    setSaving(false)
  }

  async function handleCalibrateText() {
    if (!selected || refText.length < 200) return
    setSaving(true); setMsg(null)
    try {
      const data = await apiFetch('/api/tones/calibrate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tone_name: selected.tone, article_text: refText, word_count: editWordCount }),
      })
      const updated = { ...selected, source: 'overridden', style_guide: data.style_guide, few_shot: data.few_shot }
      patchLocalTone(updated)
      setMsg({ type: 'success', text: `"${selected.tone}" calibrated from text and live.` })
    } catch (e: any) { setMsg({ type: 'error', text: e.message }) }
    setSaving(false)
  }

  async function handleSimulate() {
    if (!selected || !simText) return
    setSimulating(true)
    setSimResult(null)
    try {
      const data = await apiFetch('/api/tones/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: simText, tone: selected.tone }),
      })
      setSimResult(data)
    } catch (e: any) {
      setMsg({ type: 'error', text: e.message || 'Simulation failed.' })
    }
    setSimulating(false)
  }

  async function handleReset() {
    if (!selected || !selected.builtin_style_guide) return
    setEditStyleGuide(selected.builtin_style_guide)
    setEditFewShot(selected.builtin_few_shot || '')
    setMsg({ type: 'success', text: 'Reverted to prompts.py default. Hit Save to apply.' })
  }

  const sourceColor: Record<string, string> = {
    'built-in':   '#6b7280',
    'overridden': '#7c3aed',
    'calibrated': '#059669',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, height: '100%' }}>
      {/* Page header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--text-secondary, #6b7280)', marginBottom: 6, textTransform: 'uppercase' }}>
          Admin / Tone Engine
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Tone Configuration</h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary, #6b7280)', lineHeight: 1.6 }}>
          Edit the <code style={{ fontSize: 12 }}>prompts.py</code> tone configs live from this panel. Changes are hot-loaded immediately and persisted to Supabase — no file edits or restarts required.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 20, flex: 1, minHeight: 560 }}>

        {/* ── LEFT: Tone List ── */}
        <div style={{ width: 240, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
          {loading ? (
            <div style={{ color: '#6b7280', fontSize: 13 }}>Loading tones...</div>
          ) : (
            Object.entries(TONE_CATEGORIES).map(([cat, names]) => (
              <div key={cat}>
                <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.12em', color: '#6b7280', textTransform: 'uppercase', marginBottom: 8, paddingLeft: 4 }}>
                  {cat}
                </div>
                {names.map(name => {
                  const t = tones.find(x => x.tone === name)
                  const isActive = selected?.tone === name
                  return (
                    <button
                      key={name}
                      onClick={() => pickTone(t ?? { tone: name, source: 'built-in', style_guide: '', few_shot: '', word_count: 650 })}
                      style={{
                        width: '100%', textAlign: 'left', padding: '9px 12px',
                        borderRadius: 6, marginBottom: 2, cursor: 'pointer',
                        background: isActive ? 'rgba(212,255,0,0.07)' : 'transparent',
                        border: `1px solid ${isActive ? 'rgba(212,255,0,0.35)' : 'transparent'}`,
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        transition: 'all 0.12s',
                      }}
                    >
                      <span style={{ fontSize: 13, color: isActive ? '#d4ff00' : '#e5e7eb', textTransform: 'capitalize' }}>
                        {name.replace(/_/g, ' ')}
                      </span>
                      {t && t.source !== 'built-in' && (
                        <span style={{
                          fontSize: 8, padding: '2px 5px', borderRadius: 3, fontWeight: 800, letterSpacing: '0.06em',
                          background: (sourceColor[t.source] ?? '#6b7280') + '25',
                          color: sourceColor[t.source] ?? '#6b7280',
                        }}>
                          {t.source === 'overridden' ? 'EDITED' : 'CALIBRATED'}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        {/* ── RIGHT: Editor ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {!selected ? (
            <div style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 10, color: '#6b7280', gap: 10,
            }}>
              <div style={{ fontSize: 28 }}>◎</div>
              <div style={{ fontSize: 14 }}>Select a tone to inspect or edit</div>
            </div>
          ) : (
            <div style={{
              display: 'flex', flexDirection: 'column', flex: 1,
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, overflow: 'hidden',
            }}>

              {/* Header */}
              <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, textTransform: 'capitalize' }}>
                    {selected.tone.replace(/_/g, ' ')}
                  </span>
                  <span style={{
                    fontSize: 9, padding: '2px 7px', borderRadius: 3, fontWeight: 800, letterSpacing: '0.07em',
                    background: (sourceColor[selected.source] ?? '#6b7280') + '20',
                    color: sourceColor[selected.source] ?? '#6b7280',
                    border: `1px solid ${(sourceColor[selected.source] ?? '#6b7280')}35`,
                  }}>
                    {selected.source.toUpperCase()}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {selected.builtin_style_guide && (
                    <button onClick={handleReset} style={{ fontSize: 11, color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                      ↺ Reset to prompts.py default
                    </button>
                  )}
                  <span style={{ fontSize: 12, color: '#6b7280' }}>{editWordCount}w</span>
                </div>
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                {([['edit','Direct Edit'], ['url','Calibrate URL'], ['text','Paste Text'], ['simulate','Simulate Playground']] as [typeof activeTab, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => { setActiveTab(key); setMsg(null) }}
                    style={{
                      padding: '11px 18px', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em',
                      cursor: 'pointer', background: 'transparent', border: 'none', textTransform: 'uppercase',
                      borderBottom: activeTab === key ? '2px solid #d4ff00' : '2px solid transparent',
                      color: activeTab === key ? '#d4ff00' : '#6b7280',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Tab body */}
              <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 18, overflowY: 'auto' }}>

                {/* Word count — always shown */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <label style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Word Count</label>
                  <input
                    type="number"
                    style={{ width: 100, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: '5px 8px', color: '#e5e7eb', fontSize: 13 }}
                    value={editWordCount}
                    onChange={e => setEditWordCount(Number(e.target.value))}
                    min={300} max={2000} step={50}
                  />
                </div>

                {/* ─── DIRECT EDIT TAB ─── */}
                {activeTab === 'edit' && (
                  <>
                    <div>
                      <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Style Guide</div>
                      <textarea
                        style={{
                          width: '100%', minHeight: 90, background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6,
                          padding: 12, color: '#e5e7eb', fontSize: 13, lineHeight: 1.6,
                          fontFamily: 'inherit', resize: 'vertical',
                        }}
                        value={editStyleGuide}
                        onChange={e => setEditStyleGuide(e.target.value)}
                        placeholder="Tone instructions for the LLM writer..."
                      />
                      {selected.builtin_style_guide && selected.builtin_style_guide !== editStyleGuide && (
                        <div style={{ marginTop: 6, padding: '8px 10px', background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.07)', borderRadius: 5, fontSize: 11, color: '#6b7280' }}>
                          <span style={{ fontWeight: 700, display: 'block', marginBottom: 3 }}>↓ prompts.py default</span>
                          {selected.builtin_style_guide}
                        </div>
                      )}
                    </div>

                    <div>
                      <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Few-Shot Example</div>
                      <textarea
                        style={{
                          width: '100%', minHeight: 90, background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6,
                          padding: 12, color: '#e5e7eb', fontSize: 13, lineHeight: 1.6,
                          fontFamily: 'inherit', fontStyle: 'italic', resize: 'vertical',
                        }}
                        value={editFewShot}
                        onChange={e => setEditFewShot(e.target.value)}
                        placeholder="Example opening that captures this tone's voice..."
                      />
                      {selected.builtin_few_shot && selected.builtin_few_shot !== editFewShot && (
                        <div style={{ marginTop: 6, padding: '8px 10px', background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.07)', borderRadius: 5, fontSize: 11, color: '#6b7280', fontStyle: 'italic' }}>
                          <span style={{ fontWeight: 700, display: 'block', marginBottom: 3, fontStyle: 'normal' }}>↓ prompts.py default</span>
                          {selected.builtin_few_shot}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleSaveManual}
                      disabled={saving || !editStyleGuide || !editFewShot}
                      style={{
                        alignSelf: 'flex-start', padding: '9px 20px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                        background: '#d4ff00', color: '#000', border: 'none', cursor: saving ? 'wait' : 'pointer',
                        letterSpacing: '0.05em', opacity: saving ? 0.7 : 1,
                      }}
                    >
                      {saving ? 'Saving...' : 'Save & Apply'}
                    </button>
                  </>
                )}

                {/* ─── CALIBRATE URL TAB ─── */}
                {activeTab === 'url' && (
                  <>
                    <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6, margin: 0 }}>
                      Paste an article URL. The engine scrapes it, runs LLM style analysis, and overwrites this tone's config automatically.
                    </p>
                    <div>
                      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 8 }}>Reference URL</div>
                      <input
                        style={{
                          width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: 6, padding: '9px 12px', color: '#e5e7eb', fontSize: 13,
                        }}
                        placeholder="https://example.com/article"
                        value={refUrl}
                        onChange={e => setRefUrl(e.target.value)}
                      />
                    </div>
                    <button
                      onClick={handleCalibrateUrl}
                      disabled={saving || !refUrl}
                      style={{
                        alignSelf: 'flex-start', padding: '9px 20px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                        background: '#d4ff00', color: '#000', border: 'none', cursor: saving ? 'wait' : 'pointer', opacity: saving ? 0.7 : 1,
                      }}
                    >
                      {saving ? 'Analysing...' : 'Calibrate from URL'}
                    </button>
                  </>
                )}

                {/* ─── CALIBRATE TEXT TAB ─── */}
                {activeTab === 'text' && (
                  <>
                    <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6, margin: 0 }}>
                      Paste raw article text (e.g. from a PDF or paywalled page). Same LLM analysis, no scraping needed.
                    </p>
                    <div>
                      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 8 }}>Article Text (min 200 chars)</div>
                      <textarea
                        style={{
                          width: '100%', minHeight: 160, background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6,
                          padding: 12, color: '#e5e7eb', fontSize: 13, lineHeight: 1.6, fontFamily: 'inherit', resize: 'vertical',
                        }}
                        placeholder="Paste the full article here..."
                        value={refText}
                        onChange={e => setRefText(e.target.value)}
                      />
                      <div style={{ fontSize: 11, color: refText.length < 200 ? '#ef4444' : '#6b7280', marginTop: 4 }}>
                        {refText.length} chars {refText.length < 200 ? `(${200 - refText.length} more needed)` : '✓'}
                      </div>
                    </div>
                    <button
                      onClick={handleCalibrateText}
                      disabled={saving || refText.length < 200}
                      style={{
                        alignSelf: 'flex-start', padding: '9px 20px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                        background: '#d4ff00', color: '#000', border: 'none', cursor: saving ? 'wait' : 'pointer', opacity: saving ? 0.7 : 1,
                      }}
                    >
                      {saving ? 'Analysing...' : 'Calibrate from Text'}
                    </button>
                  </>
                )}

                {activeTab === 'simulate' && (
                  <>
                    <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6, margin: 0 }}>
                      Test the active tone rules live. Input standard marketing copy and simulate its transformation to our minimal, high-authority style.
                    </p>
                    <div>
                      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 8 }}>Input Copy (Hype / Generic Content)</div>
                      <textarea
                        style={{
                          width: '100%', minHeight: 100, background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6,
                          padding: 12, color: '#e5e7eb', fontSize: 13, lineHeight: 1.6, fontFamily: 'inherit', resize: 'vertical',
                        }}
                        placeholder="e.g. We are the absolute best digital agency that guarantees immediate 100% flawless results perfectly tailored for your absolute custom needs..."
                        value={simText}
                        onChange={e => setSimText(e.target.value)}
                      />
                    </div>

                    <button
                      onClick={handleSimulate}
                      disabled={simulating || !simText}
                      style={{
                        alignSelf: 'flex-start', padding: '9px 20px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                        background: '#d4ff00', color: '#000', border: 'none', cursor: simulating ? 'wait' : 'pointer', opacity: simulating ? 0.7 : 1,
                      }}
                    >
                      {simulating ? 'Transforming...' : '⚡ Simulate Tone Translation'}
                    </button>

                    {simResult && (
                      <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(212,255,0,0.04)', border: '1px solid rgba(212,255,0,0.12)', borderRadius: 6, padding: '10px 14px' }}>
                          <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>SEMANTIC SHIFT VECTOR INDEX</span>
                          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{simResult.shift_score}/100</span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                          <div>
                            <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Original Copy</div>
                            <div style={{ fontSize: 12, background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 6, padding: 12, minHeight: 120, color: 'var(--text-secondary)' }}>
                              {simText}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Transformed Copy (Clinical Luxury)</div>
                            <div style={{ fontSize: 12, background: 'rgba(212,255,0,0.01)', border: '1px solid rgba(212,255,0,0.2)', borderRadius: 6, padding: 12, minHeight: 120, color: 'var(--text-primary)', fontWeight: 500 }}>
                              {simResult.transformed}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* Status */}
                {msg && (
                  <div style={{
                    padding: '10px 14px', borderRadius: 6, fontSize: 13,
                    background: msg.type === 'success' ? 'rgba(212,255,0,0.07)' : 'rgba(239,68,68,0.1)',
                    border: `1px solid ${msg.type === 'success' ? 'rgba(212,255,0,0.3)' : 'rgba(239,68,68,0.25)'}`,
                    color: msg.type === 'success' ? '#d4ff00' : '#fca5a5',
                  }}>
                    {msg.type === 'success' ? '✓ ' : '✕ '}{msg.text}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
