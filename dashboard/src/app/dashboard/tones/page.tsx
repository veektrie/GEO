'use client'
import { useState, useEffect } from 'react'
import { listTones, calibrateTone, calibrateToneFromText, updateToneManually } from '@/lib/api'
import { TONES, TONE_CATEGORIES, ToneBadge } from '@/components/ToneBadge'

type ToneConfig = {
  tone: string
  source: 'built-in' | 'overridden' | 'calibrated' | 'edited'
  style_guide: string
  few_shot: string
  word_count: number
  reference_url?: string
  builtin_style_guide?: string
  builtin_few_shot?: string
}

type EditTab = 'manual' | 'url' | 'text'

const BUILTIN_FALLBACK: ToneConfig[] = TONES.map(t => ({
  tone: t,
  source: 'built-in',
  style_guide: '',
  few_shot: '',
  word_count: 650,
}))

function ToneManagerContent({ adminKey, onLogout }: { adminKey: string, onLogout: () => void }) {
  const [tones, setTones] = useState<ToneConfig[]>(BUILTIN_FALLBACK)
  const [selected, setSelected] = useState<ToneConfig | null>(null)
  const [tab, setTab] = useState<EditTab>('manual')
  const [loading, setLoading] = useState(false)
  const [saveMsg, setSaveMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Edit form state
  const [editStyleGuide, setEditStyleGuide] = useState('')
  const [editFewShot, setEditFewShot] = useState('')
  const [editWordCount, setEditWordCount] = useState(650)

  // URL calibration state
  const [refUrl, setRefUrl] = useState('')

  // Text calibration state
  const [pastedText, setPastedText] = useState('')

  // Custom tone creation
  const [showCustom, setShowCustom] = useState(false)
  const [customToneName, setCustomToneName] = useState('')

  useEffect(() => {
    listTones(adminKey)
      .then(data => {
        if (data?.tones?.length) {
          // Merge: built-in list + any calibrated tones from server
          const serverMap = new Map(data.tones.map((t: ToneConfig) => [t.tone, t]))
          const merged = TONES.map(name => serverMap.get(name) || { tone: name, source: 'built-in', style_guide: '', few_shot: '', word_count: 650 })
          // Append any calibrated tones not in built-in list
          data.tones.forEach((t: ToneConfig) => {
            if (!TONES.includes(t.tone)) merged.push(t)
          })
          setTones(merged as ToneConfig[])
        }
      })
      })
      .catch((e) => {
        if (e.message === 'forbidden') onLogout()
      })
  }, [adminKey, onLogout])

  function selectTone(t: ToneConfig) {
    setSelected(t)
    setEditStyleGuide(t.style_guide || '')
    setEditFewShot(t.few_shot || '')
    setEditWordCount(t.word_count || 650)
    setRefUrl('')
    setPastedText('')
    setSaveMsg(null)
    setTab('manual')
  }

  function applyResult(result: any) {
    const updated: ToneConfig = {
      tone: result.tone_name,
      source: 'calibrated',
      style_guide: result.style_guide,
      few_shot: result.few_shot,
      word_count: result.word_count,
    }
    setTones(prev => {
      const exists = prev.find(t => t.tone === updated.tone)
      return exists ? prev.map(t => t.tone === updated.tone ? updated : t) : [...prev, updated]
    })
    setSelected(updated)
    setEditStyleGuide(updated.style_guide)
    setEditFewShot(updated.few_shot)
    setEditWordCount(updated.word_count)
    setSaveMsg({ type: 'success', text: `"${updated.tone}" is now live. No restart required.` })
  }

  async function handleManualSave() {
    if (!selected) return
    setLoading(true); setSaveMsg(null)
    try {
      await updateToneManually(adminKey, selected.tone, editStyleGuide, editFewShot, editWordCount)
      const updated = { ...selected, source: 'edited' as const, style_guide: editStyleGuide, few_shot: editFewShot, word_count: editWordCount }
      setTones(prev => prev.map(t => t.tone === selected.tone ? updated : t))
      setSelected(updated)
      setSaveMsg({ type: 'success', text: `"${selected.tone}" saved and active immediately.` })
    } catch (e: any) { 
      if (e.message === 'forbidden') onLogout()
      else setSaveMsg({ type: 'error', text: e.message }) 
    }
    setLoading(false)
  }

  async function handleUrlCalibrate() {
    if (!selected || !refUrl) return
    setLoading(true); setSaveMsg(null)
    try {
      const result = await calibrateTone(adminKey, selected.tone, refUrl, editWordCount)
      applyResult(result)
    } catch (e: any) { 
      if (e.message === 'forbidden') onLogout()
      else setSaveMsg({ type: 'error', text: e.message }) 
    }
    setLoading(false)
  }

  async function handleTextCalibrate() {
    if (!selected || !pastedText) return
    setLoading(true); setSaveMsg(null)
    try {
      const result = await calibrateToneFromText(adminKey, selected.tone, pastedText, editWordCount)
      applyResult(result)
    } catch (e: any) { 
      if (e.message === 'forbidden') onLogout()
      else setSaveMsg({ type: 'error', text: e.message }) 
    }
    setLoading(false)
  }

  async function handleCreateCustom() {
    const name = customToneName.trim().toLowerCase().replace(/\s+/g, '_')
    if (!name) return
    const newTone: ToneConfig = { tone: name, source: 'built-in', style_guide: '', few_shot: '', word_count: 650 }
    setTones(prev => [...prev, newTone])
    selectTone(newTone)
    setShowCustom(false)
    setCustomToneName('')
  }

  const sourceColors: Record<string, string> = {
    'built-in': '#6b7280',
    'calibrated': '#059669',
    'edited': '#7c3aed',
  }

  return (
    <div style={{ display: 'flex', gap: 24, height: '100%', minHeight: 600 }}>

      {/* LEFT: Tone List */}
      <div style={{
        width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
            TONE LIBRARY ({tones.length})
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setShowCustom(v => !v)}
            style={{ fontSize: 11 }}
          >
            + New
          </button>
        </div>

        {showCustom && (
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              className="input"
              style={{ flex: 1, fontSize: 12, padding: '6px 10px' }}
              placeholder="tone_name"
              value={customToneName}
              onChange={e => setCustomToneName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleCreateCustom()}
            />
            <button className="btn btn-primary btn-sm" onClick={handleCreateCustom}>Add</button>
          </div>
        )}

        {/* Grouped by category */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {Object.entries(TONE_CATEGORIES).map(([cat, catTones]) => (
            <div key={cat}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase' }}>
                {cat}
              </div>
              {catTones.map(toneName => {
                const t = tones.find(x => x.tone === toneName)
                const isActive = selected?.tone === toneName
                return (
                  <button
                    key={toneName}
                    onClick={() => selectTone(t || { tone: toneName, source: 'built-in', style_guide: '', few_shot: '', word_count: 650 })}
                    style={{
                      width: '100%', textAlign: 'left', background: isActive ? 'rgba(212,255,0,0.06)' : 'transparent',
                      border: `1px solid ${isActive ? 'rgba(212,255,0,0.3)' : 'transparent'}`,
                      borderRadius: 6, padding: '8px 12px', cursor: 'pointer',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2
                    }}
                  >
                    <span style={{ fontSize: 13, color: isActive ? 'var(--accent)' : 'var(--text-primary)', textTransform: 'capitalize' }}>
                      {toneName.replace(/_/g, ' ')}
                    </span>
                    {t && t.source !== 'built-in' && (
                      <span style={{ fontSize: 9, background: sourceColors[t.source] + '30', color: sourceColors[t.source], padding: '2px 6px', borderRadius: 3, fontWeight: 700, letterSpacing: '0.06em' }}>
                        {t.source.toUpperCase()}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          ))}

          {/* Custom tones not in any category */}
          {tones.filter(t => !TONES.includes(t.tone)).length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase' }}>
                Custom
              </div>
              {tones.filter(t => !TONES.includes(t.tone)).map(t => (
                <button
                  key={t.tone}
                  onClick={() => selectTone(t)}
                  style={{
                    width: '100%', textAlign: 'left',
                    background: selected?.tone === t.tone ? 'rgba(212,255,0,0.06)' : 'transparent',
                    border: `1px solid ${selected?.tone === t.tone ? 'rgba(212,255,0,0.3)' : 'transparent'}`,
                    borderRadius: 6, padding: '8px 12px', cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2
                  }}
                >
                  <span style={{ fontSize: 13, color: selected?.tone === t.tone ? 'var(--accent)' : 'var(--text-primary)', textTransform: 'capitalize' }}>
                    {t.tone.replace(/_/g, ' ')}
                  </span>
                  <span style={{ fontSize: 9, background: '#7c3aed30', color: '#7c3aed', padding: '2px 6px', borderRadius: 3, fontWeight: 700 }}>CUSTOM</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Legend */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {Object.entries(sourceColors).map(([src, col]) => (
            <div key={src} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--text-secondary)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: col, flexShrink: 0 }} />
              {src === 'built-in' ? 'Built-in (default)' : src === 'calibrated' ? 'AI-calibrated from source' : 'Manually edited'}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Editor */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>
        {!selected ? (
          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            border: '1px dashed var(--border)', borderRadius: 12, color: 'var(--text-secondary)', gap: 12
          }}>
            <div style={{ fontSize: 32 }}>←</div>
            <div style={{ fontSize: 14 }}>Select a tone from the library to edit it</div>
            <div style={{ fontSize: 12 }}>Or click "+ New" to create a custom tone</div>
          </div>
        ) : (
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', flex: 1 }}>

            {/* Header */}
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', textTransform: 'capitalize' }}>
                  {selected.tone.replace(/_/g, ' ')}
                </span>
                <ToneBadge tone={selected.tone} />
                <span style={{
                  fontSize: 9, background: sourceColors[selected.source] + '20',
                  color: sourceColors[selected.source], padding: '2px 8px', borderRadius: 3,
                  fontWeight: 700, letterSpacing: '0.06em', border: `1px solid ${sourceColors[selected.source]}40`
                }}>
                  {selected.source.toUpperCase()}
                </span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                {editWordCount} words
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
              {([['manual', 'Manual Edit'], ['url', 'Calibrate from URL'], ['text', 'Paste Article Text']] as [EditTab, string][]).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => { setTab(key); setSaveMsg(null) }}
                  style={{
                    padding: '12px 20px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                    background: 'transparent', border: 'none',
                    borderBottom: tab === key ? '2px solid var(--accent)' : '2px solid transparent',
                    color: tab === key ? 'var(--accent)' : 'var(--text-secondary)',
                    letterSpacing: '0.04em'
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Tab body */}
            <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto' }}>

              {/* SHARED: word count */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>Target word count</label>
                <input
                  className="input"
                  type="number"
                  style={{ width: 120, padding: '6px 10px' }}
                  value={editWordCount}
                  onChange={e => setEditWordCount(Number(e.target.value))}
                  min={300} max={2000} step={50}
                />
              </div>

              {/* TAB: Manual Edit */}
              {tab === 'manual' && (
                <>
                  {selected.source === 'overridden' && (
                    <div style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#c4b5fd' }}>
                      ✎ This tone has been customised via the dashboard. The prompts.py default is shown below each field for reference.
                    </div>
                  )}

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                      <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        Style Guide <span style={{ fontSize: 11 }}>(Instructions the LLM follows)</span>
                      </label>
                      {selected.builtin_style_guide && selected.builtin_style_guide !== editStyleGuide && (
                        <button
                          style={{ fontSize: 11, color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                          onClick={() => setEditStyleGuide(selected.builtin_style_guide || '')}
                        >
                          Reset to default
                        </button>
                      )}
                    </div>
                    <textarea
                      className="input"
                      style={{ width: '100%', minHeight: 90, fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.6, resize: 'vertical' }}
                      value={editStyleGuide}
                      onChange={e => setEditStyleGuide(e.target.value)}
                      placeholder="e.g. Tone: Peer-review register. Hedged language. No calls to action..."
                    />
                    {selected.builtin_style_guide && selected.builtin_style_guide !== editStyleGuide && (
                      <div style={{ marginTop: 6, padding: '8px 12px', background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 6, fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>↓ prompts.py default</span>
                        {selected.builtin_style_guide}
                      </div>
                    )}
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                      <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        Few-Shot Example <span style={{ fontSize: 11 }}>(Opening voice the LLM matches)</span>
                      </label>
                      {selected.builtin_few_shot && selected.builtin_few_shot !== editFewShot && (
                        <button
                          style={{ fontSize: 11, color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                          onClick={() => setEditFewShot(selected.builtin_few_shot || '')}
                        >
                          Reset to default
                        </button>
                      )}
                    </div>
                    <textarea
                      className="input"
                      style={{ width: '100%', minHeight: 90, fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.6, fontStyle: 'italic', resize: 'vertical' }}
                      value={editFewShot}
                      onChange={e => setEditFewShot(e.target.value)}
                      placeholder="e.g. Preliminary findings indicate a statistically significant correlation..."
                    />
                    {selected.builtin_few_shot && selected.builtin_few_shot !== editFewShot && (
                      <div style={{ marginTop: 6, padding: '8px 12px', background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 6, fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5, fontStyle: 'italic' }}>
                        <span style={{ fontWeight: 700, display: 'block', marginBottom: 4, fontStyle: 'normal' }}>↓ prompts.py default</span>
                        {selected.builtin_few_shot}
                      </div>
                    )}
                  </div>

                  <button
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-start', minWidth: 160, justifyContent: 'center' }}
                    onClick={handleManualSave}
                    disabled={loading || !editStyleGuide || !editFewShot}
                  >
                    {loading ? <><span className="spinner dark" style={{ marginRight: 8 }} />Saving...</> : 'Save Changes'}
                  </button>
                </>
              )}

              {/* TAB: URL Calibration */}
              {tab === 'url' && (
                <>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    Paste a link to any article that exemplifies the voice you want. The engine will scrape it and auto-generate the style guide and few-shot example.
                  </p>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Reference Article URL</label>
                    <input
                      className="input"
                      style={{ width: '100%' }}
                      placeholder="https://techcabal.com/2024/01/example-article"
                      value={refUrl}
                      onChange={e => setRefUrl(e.target.value)}
                    />
                    <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 6 }}>
                      Best results: 800+ word articles. Paywalled or heavy JS pages may not work.
                    </p>
                  </div>
                  <button
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-start', minWidth: 200, justifyContent: 'center' }}
                    onClick={handleUrlCalibrate}
                    disabled={loading || !refUrl}
                  >
                    {loading ? <><span className="spinner dark" style={{ marginRight: 8 }} />Analysing...</> : 'Calibrate from URL'}
                  </button>
                </>
              )}

              {/* TAB: Paste Text */}
              {tab === 'text' && (
                <>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    Copy and paste the full text of any article. Ideal for paywalled content, PDFs, or internal brand docs. The engine will analyse the style directly.
                  </p>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>
                      Paste Article Text <span style={{ fontSize: 11 }}>(Minimum 200 characters)</span>
                    </label>
                    <textarea
                      className="input"
                      style={{ width: '100%', minHeight: 200, fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.6, resize: 'vertical' }}
                      placeholder="Paste the full article text here..."
                      value={pastedText}
                      onChange={e => setPastedText(e.target.value)}
                    />
                    <div style={{ fontSize: 11, color: pastedText.length < 200 ? '#ef4444' : 'var(--text-secondary)', marginTop: 6 }}>
                      {pastedText.length} characters {pastedText.length < 200 ? `(${200 - pastedText.length} more needed)` : '✓'}
                    </div>
                  </div>
                  <button
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-start', minWidth: 200, justifyContent: 'center' }}
                    onClick={handleTextCalibrate}
                    disabled={loading || pastedText.length < 200}
                  >
                    {loading ? <><span className="spinner dark" style={{ marginRight: 8 }} />Analysing Style...</> : 'Calibrate from Text'}
                  </button>
                </>
              )}

              {/* Status message */}
              {saveMsg && (
                <div style={{
                  background: saveMsg.type === 'success' ? 'rgba(212,255,0,0.05)' : 'rgba(239,68,68,0.1)',
                  border: `1px solid ${saveMsg.type === 'success' ? 'rgba(212,255,0,0.3)' : 'rgba(239,68,68,0.3)'}`,
                  borderRadius: 8, padding: '12px 16px', fontSize: 13,
                  color: saveMsg.type === 'success' ? 'var(--accent)' : '#fca5a5'
                }}>
                  {saveMsg.type === 'success' ? '✓ ' : '✕ '}{saveMsg.text}
                </div>
              )}

              {/* Preview: current live config */}
              {(selected.style_guide || selected.few_shot) && (
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Current Live Config
                  </div>
                  {selected.style_guide && (
                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 8, padding: 14, fontSize: 13, lineHeight: 1.7, color: 'var(--text-primary)', marginBottom: 10 }}>
                      {selected.style_guide}
                    </div>
                  )}
                  {selected.few_shot && (
                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 8, padding: 14, fontSize: 13, lineHeight: 1.7, color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                      "{selected.few_shot}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ToneManagerPage() {
  const [adminKey, setAdminKey] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    try {
      await listTones(adminKey)
      setIsAuthenticated(true)
    } catch (err: any) {
      if (err.message === 'forbidden') setError('Invalid Admin Key')
      else setError('Error connecting to server. Is the engine running?')
    }
  }

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '60vh' }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 32, width: 400, textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
          <h2 style={{ marginBottom: 12, fontSize: 20, fontWeight: 700 }}>Admin Access Required</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 13, lineHeight: 1.6 }}>
            Tone configurations are protected to prevent accidental edits to the content engine's prompts. 
            <br/><br/>
            Please enter the master admin key to view and calibrate tones.
          </p>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input 
              type="password" 
              className="input" 
              placeholder="Enter Admin Key..." 
              value={adminKey}
              onChange={e => setAdminKey(e.target.value)}
              style={{ width: '100%', textAlign: 'center', letterSpacing: '0.1em' }}
              autoFocus
            />
            {error && <div style={{ color: '#ef4444', fontSize: 13, padding: '4px 0' }}>{error}</div>}
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }} disabled={!adminKey}>
              Unlock Tone Manager
            </button>
          </form>
        </div>
      </div>
    )
  }

  return <ToneManagerContent adminKey={adminKey} onLogout={() => setIsAuthenticated(false)} />
}
