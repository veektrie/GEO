'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './EntityExtractWidget.module.css'

// ── TYPES ─────────────────────────────────────────────
interface Entity   { label: string; type: string }
interface Triplet  { subject: string; predicate: string; object: string; confidence: number }
interface Result   { entities: Entity[]; triplets: Triplet[] }

// ── SAMPLE TEXTS ──────────────────────────────────────
const SAMPLES = [
  {
    tag: '🔒 API Security',
    text: 'Our DevOps security platform automates real-time OWASP API scanning and token validation for enterprise platforms seeking SOC2 compliance.',
  },
  {
    tag: '🪙 RWA Tokenization',
    text: 'We structure compliant digital asset pools under Delaware SPV regulations, tokenizing real-world yields using institutional ERC-3643 smart contracts.',
  },
  {
    tag: '⚡ Edge Computing',
    text: 'Our serverless WASM execution platform executes high-performance compute workloads globally across edge nodes, eliminating cold start latency.',
  },
]

const LOAD_STAGES = [
  'Tokenizing input...',
  'Extracting named entities...',
  'Mapping semantic relations...',
  'Building triplet graph...',
]

const TYPE_ORDER = ['service', 'audience', 'geo', 'material', 'process']

// ── COMPONENT ─────────────────────────────────────────
export default function EntityExtractWidget() {
  const [text, setText]       = useState('')
  const [loading, setLoading] = useState(false)
  const [stageIdx, setStageIdx] = useState(0)
  const [result, setResult]   = useState<Result | null>(null)
  const [error, setError]     = useState('')
  const stageTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  // Cycle through loading stages while fetching
  useEffect(() => {
    if (loading) {
      setStageIdx(0)
      stageTimer.current = setInterval(() =>
        setStageIdx(i => (i + 1) % LOAD_STAGES.length), 160)
    } else {
      if (stageTimer.current) clearInterval(stageTimer.current)
    }
    return () => { if (stageTimer.current) clearInterval(stageTimer.current) }
  }, [loading])

  async function handleExtract() {
    const trimmed = text.trim()
    if (trimmed.length < 8) { setError('Enter at least a sentence.'); return }
    setError('')
    setResult(null)
    setLoading(true)
    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Extraction failed.')
      setResult(data)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  function loadSample(sample: typeof SAMPLES[0]) {
    setText(sample.text)
    setResult(null)
    setError('')
  }

  // Group entities by type
  const entityGroups = TYPE_ORDER.reduce<Record<string, Entity[]>>((acc, t) => {
    const ents = result?.entities.filter(e => e.type === t) ?? []
    if (ents.length) acc[t] = ents
    return acc
  }, {})

  return (
    <div className={styles.widget}>

      {/* ── INPUT ── */}
      <div className={styles.inputSection}>
        <div className={styles.inputLabel}>
          INPUT · PASTE YOUR BUSINESS DESCRIPTION OR URL
          <span className={styles.liveTag}>LIVE ENGINE</span>
        </div>

        <textarea
          className={styles.textarea}
          placeholder="Describe your business, product, or paste a paragraph from your website..."
          value={text}
          onChange={e => { setText(e.target.value); setResult(null); setError('') }}
        />

        <div className={styles.samples}>
          <span className={styles.sampleLabel}>TRY:</span>
          {SAMPLES.map(s => (
            <button key={s.tag} className={styles.sampleBtn} onClick={() => loadSample(s)}>
              {s.tag}
            </button>
          ))}
        </div>

        <div className={styles.actionRow}>
          <button
            className={styles.extractBtn}
            onClick={handleExtract}
            disabled={loading || text.trim().length < 8}
          >
            {loading
              ? <><span className={styles.spinner} /> Extracting...</>
              : '⚡ Extract Entities'}
          </button>
          {loading && (
            <span className={styles.loadingStage}>{LOAD_STAGES[stageIdx]}</span>
          )}
          <span className={styles.charCount}>{text.length} chars</span>
        </div>

        {error && <p className={styles.errorMsg}>{error}</p>}
      </div>

      {/* ── RESULTS ── */}
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="results"
            className={styles.results}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Entity panel */}
            <div className={styles.entityPanel}>
              <div className={styles.panelTitle}>
                DETECTED ENTITIES · {result.entities.length} FOUND
              </div>
              {Object.entries(entityGroups).map(([type, ents]) => (
                <div key={type} className={styles.entityGroup}>
                  <div className={styles.entityGroupLabel}>{type.toUpperCase()}</div>
                  <div className={styles.entityChips}>
                    {ents.map((e, i) => (
                      <motion.span
                        key={e.label}
                        className={styles.chip}
                        data-type={e.type}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.06 }}
                      >
                        {e.label}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Triplet panel */}
            <div className={styles.tripletPanel}>
              <div className={styles.panelTitle}>
                SEMANTIC TRIPLETS · {result.triplets.length} RELATIONS MAPPED
              </div>
              <div className={styles.triplets}>
                {result.triplets.map((t, i) => (
                  <motion.div
                    key={`${t.subject}-${t.object}-${i}`}
                    className={styles.tripletRow}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.25 }}
                  >
                    <span className={styles.tripletSubject}>{t.subject}</span>
                    <span className={styles.tripletArrow}>→ {t.predicate} →</span>
                    <span className={styles.tripletObject}>{t.object}</span>
                    <div className={styles.tripletConf}>
                      {t.confidence}%
                      <div className={styles.confBar}>
                        <div className={styles.confFill} style={{ width: `${t.confidence}%` }} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            className={styles.results}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>◈</div>
              <p className={styles.emptyText}>
                Paste your business description above<br />
                and click <strong style={{ color: 'var(--accent)' }}>Extract Entities</strong><br />
                to watch the engine map your semantic graph.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
