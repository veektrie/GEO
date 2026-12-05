'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './studio-modal.module.css'

interface LaunchStudioIntakeModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedPillars?: string[]
  preselectedPlatforms?: string[]
  preselectedTimeline?: string
}

const PILLAR_OPTIONS = [
  { id: 'web-presence', label: 'Bespoke Website & AEO Graph' },
  { id: 'mvp-build', label: 'Technical Scope / MVP Build' },
  { id: 'gtm-research', label: 'Market Intelligence Dossier' },
  { id: 'launch-execution', label: '90-Day Africa-First Acquisition Roadmap' },
]

const PLATFORM_OPTIONS = [
  { id: 'web-nextjs', label: 'Web App (Next.js / React)' },
  { id: 'mobile-flutter', label: 'Mobile (Flutter / React Native)' },
  { id: 'fintech-rails', label: 'Fintech (Paystack / Flutterwave / NIBSS)' },
  { id: 'web3-solidity', label: 'Web3 / Smart Contracts (Base / EVM)' },
  { id: 'ai-rag', label: 'Enterprise AI & Knowledge RAG' },
]

const STAGE_OPTIONS = [
  { id: 'idea', label: 'Pre-Product Concept' },
  { id: 'wireframe', label: 'Wireframes / Figma Ready' },
  { id: 'mvp_rebuild', label: 'Early Prototype / Rebuild' },
  { id: 'spinout', label: 'New Market Spinout' },
]

const TIMELINE_OPTIONS = [
  { id: '30_days', label: '4 to 6 Weeks (Launch Package)' },
  { id: '60_90_days', label: '6 to 10 Weeks (Extended MVP Scope)' },
  { id: '90_120_plus', label: '8 to 13 Weeks (Full Technical Scope)' },
]

const BUDGET_OPTIONS = [
  { id: 'under_5k', label: 'Pre-Seed Scoping Inquiry' },
  { id: '5k_15k', label: 'Launch Package (from $7,500 Recommended)' },
  { id: '15k_35k', label: '$15,000+ (Extended Technical Scope)' },
  { id: '35k_plus', label: 'Custom Scoped Proposal' },
]

export default function LaunchStudioIntakeModal({
  isOpen,
  onClose,
  preselectedPillars = [],
  preselectedPlatforms = [],
  preselectedTimeline = '',
}: LaunchStudioIntakeModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 'terminal' | 'success'>(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Form State
  const [selectedPillars, setSelectedPillars] = useState<string[]>([])
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [stage, setStage] = useState('idea')
  const [timeline, setTimeline] = useState('60_90_days')
  const [budget, setBudget] = useState('5k_15k')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [link, setLink] = useState('')
  const [brief, setBrief] = useState('')

  // Terminal log simulation states
  const [termLines, setTermLines] = useState<string[]>([])
  const [termProgress, setTermProgress] = useState(0)

  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setErrorMsg('')
      setTermLines([])
      setTermProgress(0)
      if (preselectedPillars.length > 0) setSelectedPillars(preselectedPillars)
      if (preselectedPlatforms.length > 0) setSelectedPlatforms(preselectedPlatforms)
      if (preselectedTimeline) setTimeline(preselectedTimeline)
    }
  }, [isOpen, preselectedPillars, preselectedPlatforms, preselectedTimeline])

  // Terminal typing effect
  useEffect(() => {
    if (step !== 'terminal') return

    const logs = [
      `[01/03] PARSING FOUNDER SPECIFICATIONS & TECH STACK...`,
      `[02/03] TRANSMITTING FOUNDER BRIEF TO STUDIO ENGINE...`,
      `[03/03] QUEUING 24-HOUR TECHNICAL SCOPE REVIEW TEAM...`,
      `✓ FOUNDER BRIEF ENGAGED. CONFIRMATION DELIVERED.`,
    ]

    if (termProgress < logs.length) {
      const delay = termProgress === 0 ? 300 : 600
      const t = setTimeout(() => {
        setTermLines((prev) => [...prev, logs[termProgress]])
        setTermProgress((p) => p + 1)
      }, delay)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setStep('success')
      }, 700)
      return () => clearTimeout(t)
    }
  }, [step, termProgress])

  const togglePillar = (id: string) => {
    setSelectedPillars((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  const handleNext = () => {
    setErrorMsg('')
    if (step === 1) {
      if (selectedPillars.length === 0) {
        setErrorMsg('Please select at least one service pillar to continue.')
        return
      }
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.')
      return
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)
    setStep('terminal')

    try {
      const res = await fetch('/api/studio/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          stage,
          pillars: selectedPillars,
          platforms: selectedPlatforms,
          timeline,
          budget,
          brief: brief.trim(),
          link: link.trim(),
          whatsapp: whatsapp.trim(),
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to submit brief. Please try again.')
        setStep(3)
        setIsSubmitting(false)
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and retry.')
      setStep(3)
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div
          className={styles.modalWindow}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {/* Header */}
          <div className={styles.modalHeader}>
            <div>
              <div className={styles.modalHeaderLabel}>STRATA LAUNCH STUDIO</div>
              <h3 className={styles.modalTitle}>
                {step === 1 && 'Select Your Service Scope'}
                {step === 2 && 'Timeline, Stage & Budget'}
                {step === 3 && 'Founder Details & Brief'}
                {step === 'terminal' && 'Transmitting Founder Brief...'}
                {step === 'success' && 'Founder Brief Received'}
              </h3>
            </div>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
              ✕
            </button>
          </div>

          {/* Body */}
          <div className={styles.modalBody}>
            {/* Step indicators */}
            {typeof step === 'number' && (
              <div className={styles.stepBar}>
                <div className={`${styles.stepDot} ${step >= 1 ? styles.stepDotActive : ''}`} />
                <div className={`${styles.stepDot} ${step >= 2 ? styles.stepDotActive : ''}`} />
                <div className={`${styles.stepDot} ${step >= 3 ? styles.stepDotActive : ''}`} />
              </div>
            )}

            {errorMsg && <div className={styles.errorBanner}>{errorMsg}</div>}

            {/* ── STEP 1: SCOPE & PLATFORMS ── */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>1. Select Desired Service Pillars</label>
                  <div className={styles.pillGrid}>
                    {PILLAR_OPTIONS.map((p) => {
                      const active = selectedPillars.includes(p.id)
                      return (
                        <div
                          key={p.id}
                          className={`${styles.pillItem} ${active ? styles.pillItemActive : ''}`}
                          onClick={() => togglePillar(p.id)}
                        >
                          {active ? '✓ ' : '+ '}
                          {p.label}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>2. Target Technology Stack / Rails</label>
                  <div className={styles.pillGrid}>
                    {PLATFORM_OPTIONS.map((p) => {
                      const active = selectedPlatforms.includes(p.id)
                      return (
                        <div
                          key={p.id}
                          className={`${styles.pillItem} ${active ? styles.pillItemActive : ''}`}
                          onClick={() => togglePlatform(p.id)}
                        >
                          {active ? '✓ ' : '+ '}
                          {p.label}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── STEP 2: STAGE, TIMELINE & BUDGET ── */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>1. Current Project Stage</label>
                  <div className={styles.pillGrid}>
                    {STAGE_OPTIONS.map((s) => (
                      <div
                        key={s.id}
                        className={`${styles.pillItem} ${stage === s.id ? styles.pillItemActive : ''}`}
                        onClick={() => setStage(s.id)}
                      >
                        {stage === s.id ? '✓ ' : ''}
                        {s.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>2. Target Delivery Timeframe</label>
                  <div className={styles.pillGrid}>
                    {TIMELINE_OPTIONS.map((t) => (
                      <div
                        key={t.id}
                        className={`${styles.pillItem} ${timeline === t.id ? styles.pillItemActive : ''}`}
                        onClick={() => setTimeline(t.id)}
                      >
                        {timeline === t.id ? '✓ ' : ''}
                        {t.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>3. Estimated Capital Allocation</label>
                  <div className={styles.pillGrid}>
                    {BUDGET_OPTIONS.map((b) => (
                      <div
                        key={b.id}
                        className={`${styles.pillItem} ${budget === b.id ? styles.pillItemActive : ''}`}
                        onClick={() => setBudget(b.id)}
                      >
                        {budget === b.id ? '✓ ' : ''}
                        {b.label}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── STEP 3: FOUNDER DETAILS & BRIEF ── */}
            {step === 3 && (
              <form onSubmit={handleSubmit}>
                <div className={styles.inputGrid}>
                  <div>
                    <label className={styles.sectionLabel}>Full Name *</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      placeholder="e.g. Alex Morgan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className={styles.sectionLabel}>Work Email *</label>
                    <input
                      type="email"
                      className={styles.inputField}
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className={styles.inputGrid}>
                  <div>
                    <label className={styles.sectionLabel}>Company / Project Title</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      placeholder="e.g. PayFlow Africa"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={styles.sectionLabel}>WhatsApp / Mobile (Optional)</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      placeholder="+234..."
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>Deck / Figma / Website Link (Optional)</label>
                  <input
                    type="url"
                    className={styles.inputField}
                    placeholder="https://..."
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                  />
                </div>

                <div className={styles.formSection}>
                  <label className={styles.sectionLabel}>Concept Overview / What Are You Building?</label>
                  <textarea
                    className={styles.textareaField}
                    placeholder="Briefly describe your idea, target customer, and what you need built..."
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                  />
                </div>
              </form>
            )}

            {/* ── TERMINAL SIMULATION ── */}
            {step === 'terminal' && (
              <div className={styles.terminalWrap}>
                {termLines.map((line, idx) => (
                  <div
                    key={idx}
                    className={styles.terminalLine}
                    style={{ color: line.startsWith('✓') ? '#32D74B' : 'var(--accent)' }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            )}

            {/* ── SUCCESS STATE ── */}
            {step === 'success' && (
              <div className={styles.successWrap}>
                <div className={styles.successIcon}>✓</div>
                <h4 className={styles.successTitle}>Founder Brief Active</h4>
                <p className={styles.successText}>
                  Your brief has been delivered directly to our senior engineering and GTM practice team. We review incoming briefs twice daily and will respond with a scoped proposal within 24 hours.
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className={styles.submitBtn} onClick={onClose}>
                    Done &amp; Return to Studio
                  </button>
                  <a
                    href="mailto:adugbovictory@aeostrata.com?subject=Priority Follow-Up: Founder Brief"
                    className={styles.backStepBtn}
                  >
                    Send Direct Note →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          {typeof step === 'number' && (
            <div className={styles.modalFooter}>
              {step > 1 ? (
                <button
                  type="button"
                  className={styles.backStepBtn}
                  onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button type="button" className={styles.submitBtn} onClick={handleNext}>
                  Next Step →
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.submitBtn}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  Submit Founder Brief →
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
