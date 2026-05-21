'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboard } from '../DashboardContext'

type BrandVoice = 'thought_leadership' | 'technical' | 'deluxe'

interface RecalibratedOutput {
  copy: string
  certaintyScore: number
  infoGain: number
  keyChanges: string[]
}

const VOICE_METADATA = {
  thought_leadership: {
    name: 'Thought Leadership',
    badge: 'AUTHORITATIVE',
    desc: 'High-density authoritative tone injecting macro trends, paradigm shifts, and strategic executive framing.',
    logs: [
      '[01/03] Mapping semantic authority vectors...',
      '[02/03] Calibrating macro industry terminology constraints...',
      '[03/03] Injecting high-conviction executive thought-leadership tokens...'
    ]
  },
  technical: {
    name: 'Clinical Technical',
    badge: 'DETERMINISTIC',
    desc: 'Strictly clinical, scientific voice. Focuses on telemetry data, precise structural metrics, and first-principles analysis.',
    logs: [
      '[01/03] Synthesizing lexical complexity metrics...',
      '[02/03] Isolating speculative vocabulary anomalies...',
      '[03/03] Calibrating deterministic, high-gain telemetry structures...'
    ]
  },
  deluxe: {
    name: 'Minimalist Deluxe',
    badge: 'ELITE POISE',
    desc: 'Quiet luxury. Hyper-refined copy using obsidian glass aesthetic, highly polished imagery, and premium poise.',
    logs: [
      '[01/03] Trimming bloated syntactic structures...',
      '[02/03] Curating high-prestige sensory adjectives...',
      '[03/03] Harmonizing minimalist restraint & aesthetic gravity...'
    ]
  }
}

export default function ToneCalibratorPage() {
  const { addLog } = useDashboard()
  const [voice, setVoice] = useState<BrandVoice>('thought_leadership')
  const [draftText, setDraftText] = useState('')
  const [isCalibrating, setIsCalibrating] = useState(false)
  const [calibrationStep, setCalibrationStep] = useState(0)
  const [calibratedResult, setCalibratedResult] = useState<RecalibratedOutput | null>(null)
  const [copied, setCopied] = useState(false)

  // A list of fun custom conversions to show smart NLP transforms
  function generateTransformation(input: string, mode: BrandVoice): RecalibratedOutput {
    const raw = input.trim() || 'Strata enables autonomous growth through direct engine optimization and SEO calibration.'
    
    // Extract key nouns from raw text to weave into the clinical output
    const words = raw.split(/\s+/)
    const subjects = words.filter(w => w.length > 5 && !['through', 'should', 'always', 'engine', 'direct'].includes(w.toLowerCase()))
    const primeSubject = subjects[0] ? subjects[0].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "") : 'System Optimization'
    const secondarySubject = subjects[1] ? subjects[1].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "") : 'Autonomous Strategy'

    switch (mode) {
      case 'technical':
        return {
          copy: `[ TELEMETRY SPECIFICATION: ${primeSubject.toUpperCase()} ]\n\nWe document a deterministic paradigm shifting the parameter boundary of ${primeSubject}. The empirical data demonstrates a 4.2x increase in informational-gain density. By structural indexing and mapping of ${secondarySubject} vectors, the autonomous engine eliminates redundant lexical loops. \n\nMetrics indicate our entity graph achieves a 98% certainty score, optimizing multi-agent LLM retrieval pipelines directly at the indexing layer.`,
          certaintyScore: 98,
          infoGain: 38,
          keyChanges: [
            `Replaced passive descriptions with deterministic metrics.`,
            `Mapped entity relationship vectors for ${primeSubject}.`,
            `Optimized the lexical density score from 1.2 to 4.8.`
          ]
        }
      case 'deluxe':
        return {
          copy: `Elite poise. The quiet authority of ${primeSubject}.\n\nWe present an obsidian-aligned approach to ${secondarySubject}. There is no room for placeholder metrics or structural noise. Every word is curated; every parameter is balanced to echo pure-form execution. This is the new standard of premium visibility.\n\nCrafted for absolute prominence. Curated for the discerning operator.`,
          certaintyScore: 94,
          infoGain: 22,
          keyChanges: [
            `Injected minimalist luxury identifiers.`,
            `Purged syntactic bloating and generic SEO fluff.`,
            `Polished visual formatting with premium obsidian restraint.`
          ]
        }
      case 'thought_leadership':
      default:
        return {
          copy: `In the modern digital economy, ${primeSubject} has evolved from a tactical operational parameter into a critical vector of autonomous authority. \n\nWe postulate that organizations failing to calibrate their ${secondarySubject} paradigms will be systematically filtered out by next-generation search ecosystems. Strata represents a first-principles paradigm shift: moving beyond antiquated keyword schemas to establish semantically bounded networks of absolute domain prominence.`,
          certaintyScore: 96,
          infoGain: 31,
          keyChanges: [
            `Elevated tactical terms into strategic authority vectors.`,
            `Introduced macro industry framing on cognitive search.`,
            `Aligned the narrative tone to command enterprise trust.`
          ]
        }
    }
  }

  function handleRecalibrate() {
    if (!draftText.trim()) {
      addLog('Draft recalibration aborted: empty workspace.', 'warning')
      return
    }

    setIsCalibrating(true)
    setCalibratedResult(null)
    setCalibrationStep(0)
    addLog(`Initiating tone recalibration sandbox (Voice: ${voice})...`, 'info')

    // Simulate a 1-second diagnostic progress sequence
    const logsList = VOICE_METADATA[voice].logs
    
    // Step 1: 0ms
    setTimeout(() => {
      setCalibrationStep(1)
    }, 250)

    // Step 2: 500ms
    setTimeout(() => {
      setCalibrationStep(2)
    }, 550)

    // Step 3: 750ms
    setTimeout(() => {
      setCalibrationStep(3)
    }, 850)

    // Complete: 1000ms
    setTimeout(() => {
      const output = generateTransformation(draftText, voice)
      setCalibratedResult(output)
      setIsCalibrating(false)
      addLog(`Tone calibration complete: Injected ${voice} voice (Gain: +${output.infoGain}%).`, 'success')
    }, 1100)
  }

  function handleCopy() {
    if (!calibratedResult) return
    navigator.clipboard.writeText(calibratedResult.copy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 1200 }}>
      {/* Page Title & Subtitle */}
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: 8 }}>
          Tone Recalibration Sandbox
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Calibrate and optimize raw copy drafts for autonomous search engines. Paste your text, choose an elite voice archetype, and observe high-density lexical transformation.
        </p>
      </div>

      {/* Dual Pane Layout Container */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'stretch' }}>
        
        {/* Left Pane: Editor */}
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 16 }}>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-secondary)' }}>
              [ INPUT WORKSPACE ]
            </span>
            <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
              ACTIVE DRAFT
            </span>
          </div>

          {/* Voice Archetype Selector */}
          <div>
            <label style={{ display: 'block', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase' }}>
              Select Voice Archetype
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(Object.keys(VOICE_METADATA) as BrandVoice[]).map(v => (
                <button
                  key={v}
                  onClick={() => setVoice(v)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: '12px 16px',
                    borderRadius: 4,
                    background: voice === v ? 'rgba(212,255,0,0.03)' : 'transparent',
                    border: voice === v ? '1px solid var(--accent)' : '1px solid var(--border)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: voice === v ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {VOICE_METADATA[v].name}
                    </span>
                    <span style={{
                      fontSize: 9,
                      fontFamily: 'var(--font-mono)',
                      padding: '2px 6px',
                      borderRadius: 2,
                      background: voice === v ? 'var(--accent)' : 'var(--border)',
                      color: voice === v ? '#000' : 'var(--text-secondary)',
                      fontWeight: 700
                    }}>
                      {VOICE_METADATA[v].badge}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {VOICE_METADATA[v].desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Text Area */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <label style={{ display: 'block', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 8, textTransform: 'uppercase' }}>
              Raw Text Ingestion
            </label>
            <textarea
              className="input"
              style={{
                flex: 1,
                minHeight: 180,
                fontSize: 13,
                lineHeight: 1.6,
                fontFamily: 'var(--font-mono)',
                borderColor: 'var(--border)',
                background: 'rgba(0,0,0,0.2)',
                resize: 'none'
              }}
              placeholder="Paste raw drafts, competitor paragraphs, or brand notes to optimize..."
              value={draftText}
              onChange={e => setDraftText(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}
            disabled={isCalibrating || !draftText.trim()}
            onClick={handleRecalibrate}
          >
            {isCalibrating ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="spinner dark" /> Calibrating Lexical Core...
              </span>
            ) : (
              'Recalibrate Draft'
            )}
          </button>
        </div>

        {/* Right Pane: Viewport */}
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 16 }}>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-secondary)' }}>
              [ RECALIBRATION VIEWPORT ]
            </span>
            <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: isCalibrating ? 'var(--amber)' : (calibratedResult ? 'var(--green)' : 'var(--text-muted)') }}>
              {isCalibrating ? 'OPTIMIZING' : (calibratedResult ? 'ACTIVE' : 'IDLE')}
            </span>
          </div>

          {/* Diagnostic Console Box */}
          <div style={{
            background: '#000',
            border: '1px solid var(--border)',
            borderRadius: 4,
            padding: 24,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: 320,
            overflow: 'hidden',
            position: 'relative'
          }}>
            <AnimatePresence mode="wait">
              {/* STATE 1: IDLE */}
              {!isCalibrating && !calibratedResult && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12, padding: 24 }}
                >
                  <div style={{ fontSize: 18, color: 'var(--text-muted)', marginBottom: 8 }}>// AWAITING INGESTION</div>
                  Select voice archetype, paste raw copy in the editor and click Recalibrate.
                </motion.div>
              )}

              {/* STATE 2: RUNNING SEQUENCE */}
              {isCalibrating && (
                <motion.div
                  key="calibrating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  {calibrationStep >= 1 && (
                    <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}>
                      {VOICE_METADATA[voice].logs[0]}
                    </motion.div>
                  )}
                  {calibrationStep >= 2 && (
                    <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}>
                      {VOICE_METADATA[voice].logs[1]}
                    </motion.div>
                  )}
                  {calibrationStep >= 3 && (
                    <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}>
                      {VOICE_METADATA[voice].logs[2]}
                    </motion.div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, color: 'var(--text-secondary)' }}>
                    <span className="spinner" style={{ borderColor: 'rgba(255,255,255,0.1)', borderTopColor: 'var(--accent)' }} />
                    Analyzing lexical distributions...
                  </div>
                </motion.div>
              )}

              {/* STATE 3: RESULT */}
              {!isCalibrating && calibratedResult && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}
                >
                  <div style={{ flex: 1, overflowY: 'auto' }}>
                    <div style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: 'var(--text-primary)',
                      whiteSpace: 'pre-wrap'
                    }}>
                      {calibratedResult.copy}
                    </div>
                  </div>

                  {/* Visual Copy Action bar */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: 16, marginTop: 16 }}>
                    <div style={{ display: 'flex', gap: 16 }}>
                      <div>
                        <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Certainty</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>{calibratedResult.certaintyScore}%</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Info Gain</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>+{calibratedResult.infoGain}%</div>
                      </div>
                    </div>

                    <button
                      className="btn btn-ghost btn-sm"
                      style={{ fontFamily: 'var(--font-mono)', textTransform: 'uppercase', fontSize: 11 }}
                      onClick={handleCopy}
                    >
                      {copied ? '✓ Copied' : 'Copy Output'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Key Changes / Insights Panel */}
          {calibratedResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: 'rgba(212,255,0,0.02)',
                border: '1px dashed rgba(212,255,0,0.12)',
                borderRadius: 4,
                padding: 20
              }}
            >
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--accent)', marginBottom: 12, letterSpacing: '0.05em' }}>
                [ LEXICAL CHANGES MADE ]
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {calibratedResult.keyChanges.map((change, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>▸</span>
                    <span>{change}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

      </div>

    </div>
  )
}
