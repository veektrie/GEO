'use client'
import { useState } from 'react'
import { calibrateTone, calibrateToneFromText, updateToneManually } from '@/lib/api'

type CalibrationMethod = 'url' | 'text' | 'manual'

export default function ToneCalibratorPage() {
  const [toneName, setToneName] = useState('')
  const [method, setMethod] = useState<CalibrationMethod>('url')
  const [wordCount, setWordCount] = useState(650)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const [refUrl, setRefUrl] = useState('')
  const [pastedText, setPastedText] = useState('')
  const [styleGuide, setStyleGuide] = useState('')
  const [fewShot, setFewShot] = useState('')

  async function handleCalibrate() {
    const safeName = toneName.trim().toLowerCase().replace(/\s+/g, '_')
    if (!safeName) {
      setError("Please provide a name for this tone.")
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      let data
      if (method === 'url') {
        if (!refUrl) throw new Error("Please provide a reference URL.")
        data = await calibrateTone(safeName, refUrl, wordCount)
      } else if (method === 'text') {
        if (!pastedText) throw new Error("Please paste some reference text.")
        data = await calibrateToneFromText(safeName, pastedText, wordCount)
      } else {
        if (!styleGuide || !fewShot) throw new Error("Please provide both a style guide and an example.")
        data = await updateToneManually(safeName, styleGuide, fewShot, wordCount)
        // updateToneManually doesn't return the full config in the same format, so let's mock the result object for the UI
        data = { ...data, style_guide: styleGuide, few_shot: fewShot, word_count: wordCount }
      }
      setResult(data)
    } catch (e: any) {
      setError(e.message)
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 800 }}>

      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
          Custom Tone Calibrator
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Create a custom writing voice for the engine. You can let the AI automatically calibrate a tone from a URL or text sample, or manually define the exact instructions.
        </p>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
            [ CALIBRATE NEW TONE ]
          </div>
        </div>

        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          {/* Tone Name */}
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>
              Custom Tone Name
            </label>
            <input
              className="input"
              style={{ width: '100%', maxWidth: 400 }}
              placeholder="e.g. startup_founder"
              value={toneName}
              onChange={e => setToneName(e.target.value.replace(/[^a-zA-Z0-9_\s]/g, ''))}
            />
          </div>

          {/* Word Count */}
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>
              Target Word Count
            </label>
            <input
              className="input"
              type="number"
              style={{ width: 120 }}
              value={wordCount}
              onChange={e => setWordCount(Number(e.target.value))}
              min={300} max={2000} step={50}
            />
          </div>

          {/* Method Selection */}
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 12 }}>
              Calibration Method
            </label>
            <div style={{ display: 'flex', gap: 12 }}>
              {(['url', 'text', 'manual'] as CalibrationMethod[]).map(m => (
                <button
                  key={m}
                  onClick={() => { setMethod(m); setResult(null); setError(null) }}
                  style={{
                    padding: '8px 16px', borderRadius: 6, fontSize: 13, cursor: 'pointer',
                    background: method === m ? 'rgba(212,255,0,0.1)' : 'transparent',
                    border: method === m ? '1px solid var(--accent)' : '1px solid var(--border)',
                    color: method === m ? 'var(--accent)' : 'var(--text-secondary)'
                  }}
                >
                  {m === 'url' ? 'From URL' : m === 'text' ? 'From Text Paste' : 'Manual Entry'}
                </button>
              ))}
            </div>
          </div>

          {/* Method Inputs */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: 20, borderRadius: 8, border: '1px dashed var(--border)' }}>
            {method === 'url' && (
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Reference URL</label>
                <input
                  className="input"
                  style={{ width: '100%' }}
                  placeholder="https://example.com/great-article"
                  value={refUrl}
                  onChange={e => setRefUrl(e.target.value)}
                />
                <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.5 }}>
                  The engine will scrape the article and automatically extract the style guide and tone. Works best on long-form articles.
                </p>
              </div>
            )}

            {method === 'text' && (
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Paste Article Text</label>
                <textarea
                  className="input"
                  style={{ width: '100%', minHeight: 150, resize: 'vertical' }}
                  placeholder="Paste the full article text here..."
                  value={pastedText}
                  onChange={e => setPastedText(e.target.value)}
                />
              </div>
            )}

            {method === 'manual' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Style Guide Instructions</label>
                  <textarea
                    className="input"
                    style={{ width: '100%', minHeight: 80, resize: 'vertical' }}
                    placeholder="e.g. Write in a formal, peer-reviewed academic tone..."
                    value={styleGuide}
                    onChange={e => setStyleGuide(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Few-Shot Example (Voice match)</label>
                  <textarea
                    className="input"
                    style={{ width: '100%', minHeight: 80, fontStyle: 'italic', resize: 'vertical' }}
                    placeholder="e.g. Preliminary findings indicate a statistically significant correlation..."
                    value={fewShot}
                    onChange={e => setFewShot(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {error && (
            <div style={{ color: '#ef4444', fontSize: 13, padding: '12px', background: 'rgba(239,68,68,0.1)', borderRadius: 6, border: '1px solid rgba(239,68,68,0.2)' }}>
              {error}
            </div>
          )}

          <button
            className="btn btn-primary"
            style={{ alignSelf: 'flex-start', minWidth: 200, justifyContent: 'center' }}
            onClick={handleCalibrate}
            disabled={loading || !toneName}
          >
            {loading ? <><span className="spinner dark" style={{ marginRight: 8 }} />Processing...</> : 'Save & Calibrate'}
          </button>
        </div>
      </div>

      {result && (
        <div style={{ background: 'rgba(212,255,0,0.05)', border: '1px solid rgba(212,255,0,0.3)', borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 700, marginBottom: 16 }}>
            ✓ Tone "{result.tone_name}" is now live and ready to use.
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase' }}>Active Style Guide</div>
              <div style={{ fontSize: 13, lineHeight: 1.6 }}>{result.style_guide}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase' }}>Active Few-Shot Example</div>
              <div style={{ fontSize: 13, lineHeight: 1.6, fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{result.few_shot}"</div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
