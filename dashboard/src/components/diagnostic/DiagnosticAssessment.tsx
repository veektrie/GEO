'use client'

import React, { useState } from 'react'
import styles from './diagnostic.module.css'

interface DimensionOption {
  text: string
  subtext: string
  score: number
}

interface Dimension {
  id: string
  nodeNumber: string
  title: string
  category: string
  question: string
  description: string
  options: DimensionOption[]
  prescription: string
}

const DIMENSIONS: Dimension[] = [
  {
    id: 'velocity',
    nodeNumber: 'Node 01',
    title: 'Pipeline Velocity',
    category: 'Velocity & Cycle Cadence',
    question: 'What is your average sales cycle duration from initial discovery demo to signed contract?',
    description:
      'Prolonged deal cycles dilute sales capacity and indicate undefined procurement gates or weak executive consensus.',
    prescription:
      'Implement strict milestone gates and multi-threaded stakeholder consensus frameworks to compress stall durations before the proposal stage.',
    options: [
      {
        text: 'Under 30 days',
        subtext: 'High velocity with rapid consensus and low buying friction.',
        score: 100,
      },
      {
        text: '30 to 60 days',
        subtext: 'Predictable milestones with structured executive evaluations.',
        score: 80,
      },
      {
        text: '60 to 90 days',
        subtext: 'Recurrent procurement drag, delayed reviews, and deal stagnation.',
        score: 45,
      },
      {
        text: 'Exceeds 90 days or untracked',
        subtext: 'Prolonged stalls with unmeasured baseline durations in CRM.',
        score: 15,
      },
    ],
  },
  {
    id: 'attribution',
    nodeNumber: 'Node 02',
    title: 'Win/Loss Attribution',
    category: 'Commercial Forensics',
    question: 'How does your revenue team capture and verify deal win/loss reasons?',
    description:
      'Anecdotal sales feedback obscures structural objections, misleading future product development and pipeline investments.',
    prescription:
      'Deploy an independent post-mortem review mechanism to isolate root causes from convenient rep explanations.',
    options: [
      {
        text: 'Rigorous CRM taxonomy with third-party buyer audits',
        subtext: 'Structured loss taxonomy verified through direct buyer conversations.',
        score: 100,
      },
      {
        text: 'Standardized CRM drop-down fields',
        subtext: 'Account executives select loss categories at stage exit.',
        score: 70,
      },
      {
        text: 'Anecdotal verbal feedback',
        subtext: 'Shared during weekly pipeline reviews without formal record analysis.',
        score: 40,
      },
      {
        text: 'Unrecorded or generic closed-lost status',
        subtext: 'Little to no documentation on why accounts abandon evaluations.',
        score: 10,
      },
    ],
  },
  {
    id: 'qualification',
    nodeNumber: 'Node 03',
    title: 'Upstream ICP Qualification',
    category: 'Targeting & Gating',
    question: 'What proportion of pipeline opportunities are disqualified prior to technical demonstrations?',
    description:
      'Allowing marginal prospects into downstream stages consumes executive engineering hours and depresses win rates.',
    prescription:
      'Enforce strict upstream qualification filters to remove non-core accounts before allocating live sales engineering capacity.',
    options: [
      {
        text: 'Greater than 40% disqualified upstream',
        subtext: 'Strict filters protect sales bandwidth for verified ICP buyers.',
        score: 100,
      },
      {
        text: '20% to 40% disqualified during discovery',
        subtext: 'Baseline qualification criteria applied during initial screening calls.',
        score: 75,
      },
      {
        text: 'Under 15% disqualified',
        subtext: 'Reps deliver full demonstrations to marginal and low-budget prospects.',
        score: 40,
      },
      {
        text: 'Zero formal qualification gating',
        subtext: 'Demos delivered to nearly all inbound leads regardless of fit.',
        score: 10,
      },
    ],
  },
  {
    id: 'pricing',
    nodeNumber: 'Node 04',
    title: 'Pricing & Margin Integrity',
    category: 'Commercial Economics',
    question: 'How frequently are proposals discounted or delayed by contract redlines?',
    description:
      'Routine discounting reveals weak value framing, while extended redlines indicate miscalibrated packaging.',
    prescription:
      'Recalibrate commercial pricing tiers against verified willingness-to-pay benchmarks and establish standardized contractual terms.',
    options: [
      {
        text: 'Standard list rates with zero discounting',
        subtext: 'Exceptions require executive board approval and clear commercial trade-offs.',
        score: 100,
      },
      {
        text: 'Controlled volume discounts under 10%',
        subtext: 'Pre-approved parameters executed within structured commercial bounds.',
        score: 80,
      },
      {
        text: 'Frequent end-of-quarter discounting exceeding 20%',
        subtext: 'Discounting relied upon to force pipeline conversion.',
        score: 40,
      },
      {
        text: 'Severe pricing resistance and bespoke contract concessions',
        subtext: 'Protracted procurement standoffs and margin erosion on core deals.',
        score: 15,
      },
    ],
  },
  {
    id: 'data',
    nodeNumber: 'Node 05',
    title: 'Data Infrastructure & CRM Hygiene',
    category: 'Pipeline Intelligence',
    question: 'How are buying signals and account intelligence integrated into your CRM?',
    description:
      'Decaying CRM records and manual data maintenance introduce blindspots that prevent systematic pipeline scaling.',
    prescription:
      'Establish automated enrichment pipelines and verifiable account health telemetry across your primary systems of record.',
    options: [
      {
        text: 'Automated waterfall enrichment and intent signal routing',
        subtext: 'Clay, Apollo, or Harmonic integrated directly into CRM records.',
        score: 100,
      },
      {
        text: 'Partially automated tools with routine hygiene sweeps',
        subtext: 'Enrichment software paired with regular administrative cleanups.',
        score: 70,
      },
      {
        text: 'Manual data entry left to representative discretion',
        subtext: 'Wide variance in field population and incomplete contact tracking.',
        score: 35,
      },
      {
        text: 'Fragmented spreadsheets and decaying records',
        subtext: 'No single source of truth for pipeline account health.',
        score: 10,
      },
    ],
  },
  {
    id: 'retention',
    nodeNumber: 'Node 06',
    title: 'Activation & Expansion Gap',
    category: 'Post-Sale Compounding',
    question: 'How predictably do newly signed accounts reach full production value and expand contractual ARR?',
    description:
      'A leaky post-sale bucket forces acquisition engines to run continuously simply to replace uncaptured renewal revenue.',
    prescription:
      'Build formalized 30-day time-to-first-value milestones and usage-triggered account expansion motions.',
    options: [
      {
        text: 'Net Revenue Retention exceeds 125%',
        subtext: 'Systematic expansion playbooks and documented onboarding paths.',
        score: 100,
      },
      {
        text: 'NRR between 100% and 115%',
        subtext: 'Stable contractual renewals with predictable baseline retention.',
        score: 80,
      },
      {
        text: 'NRR between 85% and 99%',
        subtext: 'Recurring early churn within 90 days of contract signature.',
        score: 40,
      },
      {
        text: 'NRR under 85% or post-sale performance unmeasured',
        subtext: 'High account churn or lack of visibility into post-sale health.',
        score: 15,
      },
    ],
  },
]

type ArrTier = '<$1M' | '$1M-$5M' | '$5M-$20M' | '$20M+'

const ARR_DRAIN_ESTIMATES: Record<ArrTier, { range: string; multiplier: number }> = {
  '<$1M': { range: '$85,000 to $180,000', multiplier: 1.0 },
  '$1M-$5M': { range: '$240,000 to $650,000', multiplier: 2.8 },
  '$5M-$20M': { range: '$750,000 to $1,800,000', multiplier: 8.0 },
  '$20M+': { range: '$2,200,000 to $5,400,000+', multiplier: 22.0 },
}

export default function DiagnosticAssessment() {
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({})
  const [isCompleted, setIsCompleted] = useState<boolean>(false)
  const [arrTier, setArrTier] = useState<ArrTier>('$1M-$5M')

  // Form submission state
  const [formData, setFormData] = useState({ name: '', email: '', company: '' })
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)

  const activeDimension = DIMENSIONS[currentStep]
  const currentAnswer = selectedAnswers[activeDimension?.id]

  const handleSelectOption = (score: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [activeDimension.id]: score,
    }))
  }

  const handleNext = () => {
    if (currentStep < DIMENSIONS.length - 1) {
      setCurrentStep((prev) => prev + 1)
    } else {
      setIsCompleted(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleRestart = () => {
    setSelectedAnswers({})
    setCurrentStep(0)
    setIsCompleted(false)
    setSubmitStatus(null)
  }

  // Calculate results
  const dimensionScores: Record<string, number> = {}
  let totalScore = 0

  DIMENSIONS.forEach((dim) => {
    const score = selectedAnswers[dim.id] ?? 50
    dimensionScores[dim.title] = score
    totalScore += score
  })

  const healthScore = Math.round(totalScore / DIMENSIONS.length)

  let healthTier = 'Critical Structural Vulnerability'
  let healthColor = '#ff453a'
  if (healthScore >= 85) {
    healthTier = 'High-Velocity Revenue System'
    healthColor = '#32d74b'
  } else if (healthScore >= 65) {
    healthTier = 'Constrained Scaling Architecture'
    healthColor = '#d4ff00'
  } else if (healthScore >= 45) {
    healthTier = 'Friction-Riddled Commercial Engine'
    healthColor = '#ff9f0a'
  }

  // Find weakest dimension
  let lowestDim = DIMENSIONS[0]
  let minScore = 999
  DIMENSIONS.forEach((dim) => {
    const s = selectedAnswers[dim.id] ?? 50
    if (s < minScore) {
      minScore = s
      lowestDim = dim
    }
  })

  const estimatedDrain = ARR_DRAIN_ESTIMATES[arrTier].range

  const handleSubmitLead = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = formData.name || (form.elements.namedItem('name') as HTMLInputElement)?.value || ''
    const company = formData.company || (form.elements.namedItem('company') as HTMLInputElement)?.value || ''
    const email = formData.email || (form.elements.namedItem('email') as HTMLInputElement)?.value || ''

    if (!email) return

    setFormData({ name, company, email })
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const res = await fetch('/api/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          email,
          arrTier,
          healthScore,
          healthTier,
          primaryNode: `${lowestDim.nodeNumber}: ${lowestDim.title}`,
          estimatedDrain,
          dimensionScores,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setSubmitStatus({
          success: true,
          message: 'Synthesis dispatch confirmed. A copy has been delivered to your executive inbox.',
        })
      } else {
        setSubmitStatus({
          success: false,
          message: data.error || 'Failed to dispatch synthesis. Please try again.',
        })
      }
    } catch {
      setSubmitStatus({
        success: false,
        message: 'Network error occurred during dispatch.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const bookingMailto = `mailto:sales@aeostrata.com?subject=${encodeURIComponent(
    `[GTM Diagnostic Audit Booking] ${formData.company || 'Enterprise'} (${healthScore}/100)`
  )}&body=${encodeURIComponent(
    `Hello Strata Advisory Team,\n\nWe have completed the self-serve GTM Diagnostic assessment with the following baseline results:\n\n- Pipeline Health Score: ${healthScore} / 100 (${healthTier})\n- Primary Leakage Node: ${lowestDim.nodeNumber}: ${lowestDim.title}\n- Current ARR Tier: ${arrTier}\n- Company: ${formData.company || 'Not specified'}\n- Primary Contact: ${formData.name || 'Executive'} (${formData.email || 'Provided on follow-up'})\n\nWe would like to book the formal 3-week $3,000 Forensic Diagnostic Audit to examine our CRM and commercial records directly.\n\nBest regards,`
  )}`

  const handleDownloadBriefing = () => {
    const lines = [
      '================================================================',
      'STRATA EXECUTIVE GTM FORENSIC DIAGNOSTIC SYNTHESIS',
      '================================================================',
      `Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`,
      `Company: ${formData.company || 'Enterprise'}`,
      `Contact: ${formData.name || 'Executive'} (${formData.email || 'Confidential'})`,
      `Current ARR Bracket: ${arrTier}`,
      '',
      '----------------------------------------------------------------',
      'CORE COMMERCIAL HEALTH METRICS',
      '----------------------------------------------------------------',
      `Pipeline Health Score: ${healthScore} / 100`,
      `Classification: ${healthTier}`,
      `Primary Leakage Node: ${lowestDim.nodeNumber}: ${lowestDim.title} (${minScore}%)`,
      `Estimated Annual Pipeline Drain: ${estimatedDrain}`,
      '',
      '----------------------------------------------------------------',
      'CRITICAL FINDING & REMEDIATION PRESCRIPTION',
      '----------------------------------------------------------------',
      `Finding: ${lowestDim.description}`,
      `Prescription: ${lowestDim.prescription}`,
      '',
      '----------------------------------------------------------------',
      'SYSTEM DIMENSION PERFORMANCE BREAKDOWN',
      '----------------------------------------------------------------',
      ...DIMENSIONS.map((dim) => {
        const s = selectedAnswers[dim.id] ?? 50
        const chosen = dim.options.find((o) => o.score === s)?.text || ''
        return `${dim.nodeNumber} [${dim.title}]: ${s}% - ${chosen}`
      }),
      '',
      '================================================================',
      'NEXT STEPS & FORMAL AUDIT ENGAGEMENT',
      '================================================================',
      'Strata 3-Week Forensic Diagnostic Audit ($3,000)',
      'Direct contact: sales@aeostrata.com | https://aeostrata.com/services/gtm-engineering/diagnostic',
      '================================================================',
    ]

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Strata_GTM_Diagnostic_${(formData.company || 'Executive').replace(/\s+/g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handlePrintBriefing = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  return (
    <section className={styles.container} id="diagnostic-engine">
      {/* Top status bar */}
      <div className={styles.topBar}>
        <div className={styles.brandLabel}>
          <div className={styles.brandPill}>
            <span className={styles.brandDot} />
            Diagnostic Engine
          </div>
        </div>
        <div className={styles.stepIndicator}>
          {isCompleted ? 'Synthesis Complete' : `Dimension 0${currentStep + 1} of 06`}
        </div>
      </div>

      {/* Progress track */}
      <div className={styles.progressBarTrack}>
        <div
          className={styles.progressBarFill}
          style={{
            width: isCompleted
              ? '100%'
              : `${((currentStep + 1) / DIMENSIONS.length) * 100}%`,
          }}
        />
      </div>

      {!isCompleted ? (
        /* ── STEP BY STEP QUESTIONS ── */
        <div className={styles.stepWrapper}>
          <div className={styles.stepCategory}>{activeDimension.category}</div>
          <h2 className={styles.stepQuestion}>{activeDimension.question}</h2>
          <p className={styles.stepDescription}>{activeDimension.description}</p>

          <div className={styles.optionsGrid}>
            {activeDimension.options.map((opt, idx) => {
              const isSelected = currentAnswer === opt.score
              return (
                <div
                  key={idx}
                  className={`${styles.optionCard} ${
                    isSelected ? styles.optionCardSelected : ''
                  }`}
                  onClick={() => handleSelectOption(opt.score)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleSelectOption(opt.score)
                  }}
                >
                  <div
                    className={`${styles.optionRadio} ${
                      isSelected ? styles.optionRadioSelected : ''
                    }`}
                  >
                    {isSelected && <div className={styles.optionRadioInner} />}
                  </div>
                  <div className={styles.optionContent}>
                    <div className={styles.optionText}>{opt.text}</div>
                    <div className={styles.optionSubtext}>{opt.subtext}</div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className={styles.stepFooter}>
            <button
              type="button"
              className={styles.btnBack}
              onClick={handleBack}
              disabled={currentStep === 0}
              style={{ visibility: currentStep === 0 ? 'hidden' : 'visible' }}
            >
              ← Previous Dimension
            </button>
            <button
              type="button"
              className={styles.btnNext}
              onClick={handleNext}
              disabled={currentAnswer === undefined}
            >
              {currentStep === DIMENSIONS.length - 1
                ? 'Synthesize Health Score →'
                : 'Next Dimension →'}
            </button>
          </div>
        </div>
      ) : (
        /* ── RESULTS SYNTHESIS ── */
        <div className={styles.resultsWrapper}>
          <div className={styles.resultsHeader}>
            <div className={styles.resultsPill}>Commercial Diagnostic Synthesis</div>
            <h2 className={styles.resultsTitle}>System Baseline Assessment</h2>
            <p className={styles.resultsSubtitle}>
              Based on your answers, your go-to-market engine exhibits specific structural drag. Below is the quantitative breakdown of your commercial baseline.
            </p>
          </div>

          {/* Metric cards */}
          <div className={styles.metricsGrid}>
            <div className={`${styles.metricCard} ${styles.metricCardScore}`}>
              <div className={styles.metricLabel}>Pipeline Health Score</div>
              <div className={`${styles.metricValue} ${styles.metricValueAccent}`}>
                {healthScore}
                <span style={{ fontSize: '20px', color: '#64748b', fontWeight: 600 }}>/100</span>
              </div>
              <div className={styles.metricDescription} style={{ color: healthColor, fontWeight: 600 }}>
                {healthTier}
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricLabel}>Primary Leakage Node</div>
              <div
                className={`${styles.metricValue} ${styles.metricValueWarning}`}
                style={{ fontSize: 'clamp(20px, 2.5vw, 26px)' }}
              >
                {lowestDim.nodeNumber}
              </div>
              <div className={styles.metricDescription}>
                {lowestDim.title} ({minScore}%)
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricLabel}>Estimated Annual Drain</div>
              <div
                className={styles.metricValue}
                style={{ fontSize: 'clamp(18px, 2.2vw, 24px)', color: '#ffffff' }}
              >
                {estimatedDrain}
              </div>
              <div className={styles.metricDescription}>
                Uncaptured revenue across current ARR bracket
              </div>
            </div>
          </div>

          {/* ARR Calibration */}
          <div className={styles.arrCalibration}>
            <div className={styles.arrLabel}>Calibrate ARR Bracket for Revenue Drain:</div>
            <div className={styles.arrButtons}>
              {(['<$1M', '$1M-$5M', '$5M-$20M', '$20M+'] as ArrTier[]).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  className={`${styles.arrBtn} ${
                    arrTier === tier ? styles.arrBtnActive : ''
                  }`}
                  onClick={() => setArrTier(tier)}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* Dimension Breakdown Bar Chart */}
          <div className={styles.breakdownSection}>
            <div className={styles.breakdownTitle}>
              <span>System Dimension Performance</span>
              <span style={{ fontSize: '11px', color: '#64748b' }}>Score / 100</span>
            </div>
            <div className={styles.dimensionList}>
              {DIMENSIONS.map((dim) => {
                const s = selectedAnswers[dim.id] ?? 50
                let barColor = '#d4ff00'
                if (s < 45) barColor = '#ff453a'
                else if (s < 75) barColor = '#ff9f0a'
                else barColor = '#32d74b'

                return (
                  <div key={dim.id} className={styles.dimensionRow}>
                    <div className={styles.dimensionRowMeta}>
                      <span>
                        <strong style={{ fontFamily: 'monospace', color: '#94a3b8' }}>
                          {dim.nodeNumber}:
                        </strong>{' '}
                        {dim.title}
                      </span>
                      <span style={{ fontFamily: 'monospace', fontWeight: 700, color: barColor }}>
                        {s}%
                      </span>
                    </div>
                    <div className={styles.dimensionRowBar}>
                      <div
                        className={styles.dimensionRowFill}
                        style={{ width: `${s}%`, backgroundColor: barColor }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Primary Leakage Node Deep Dive */}
          <div className={styles.leakageCard}>
            <div className={styles.leakageBadge}>Critical Vulnerability Identified</div>
            <div className={styles.leakageTitle}>
              {lowestDim.nodeNumber}: {lowestDim.title}
            </div>
            <p className={styles.leakagePrescription}>
              <strong>Diagnostic Finding:</strong> {lowestDim.description}
            </p>
            <p className={styles.leakagePrescription} style={{ marginTop: '8px' }}>
              <strong>Recommended Intervention:</strong> {lowestDim.prescription}
            </p>
          </div>

          {/* Lead Capture Box */}
          <div className={styles.leadBox}>
            <h3 className={styles.leadTitle}>Receive Full Executive Audit Synthesis</h3>
            <p className={styles.leadSubtext}>
              Dispatch a complete PDF briefing containing your dimension benchmarks, leakage node analysis, and remediation timeline directly to your inbox.
            </p>

            {submitStatus?.success ? (
              <div className={styles.successBox}>
                <div className={styles.successTitle}>✓ Dispatch Confirmed</div>
                <div className={styles.successDesc}>
                  Your executive briefing has been routed to <strong>{formData.email}</strong>. You can also download or print a local copy immediately.
                </div>
                <div className={styles.instantActionsRow}>
                  <button
                    type="button"
                    className={styles.btnGhostSmall}
                    onClick={handleDownloadBriefing}
                  >
                    ↓ Download Briefing (.txt)
                  </button>
                  <button
                    type="button"
                    className={styles.btnGhostSmall}
                    onClick={handlePrintBriefing}
                  >
                    ⎙ Print / Save PDF
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className={styles.leadForm}>
                <div className={styles.formRow2}>
                  <div className={styles.formGroup}>
                    <label htmlFor="diag-name" className={styles.inputLabel}>Full Name</label>
                    <input
                      id="diag-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Alex Vance"
                      className={styles.inputField}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="diag-company" className={styles.inputLabel}>Company Name</label>
                    <input
                      id="diag-company"
                      name="company"
                      type="text"
                      placeholder="e.g. Apex Scale Inc."
                      className={styles.inputField}
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="diag-email" className={styles.inputLabel}>Corporate Work Email</label>
                  <input
                    id="diag-email"
                    name="email"
                    type="email"
                    placeholder="executive@company.com"
                    className={styles.inputField}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className={styles.btnSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Dispatching...' : 'Dispatch Executive Briefing →'}
                </button>

                <div className={styles.instantActionsRow}>
                  <button
                    type="button"
                    className={styles.btnGhostSmall}
                    onClick={handleDownloadBriefing}
                  >
                    ↓ Instant Download (.txt)
                  </button>
                  <button
                    type="button"
                    className={styles.btnGhostSmall}
                    onClick={handlePrintBriefing}
                  >
                    ⎙ Print / PDF
                  </button>
                </div>

                {submitStatus && !submitStatus.success && (
                  <div className={`${styles.statusMessage} ${styles.statusError}`}>
                    {submitStatus.message}
                  </div>
                )}
              </form>
            )}

            {/* Direct Audit Booking Strip */}
            <div className={styles.bookingBar}>
              <div className={styles.bookingText}>
                <div className={styles.bookingTitle}>
                  Formal Forensic Diagnostic Audit ($3,000)
                </div>
                <div className={styles.bookingNote}>
                  3 weeks. Full CRM export read, win/loss interviews, and prioritised remediation roadmap.
                </div>
              </div>
              <a href={bookingMailto} className={styles.bookingBtn}>
                Book the Forensic Audit →
              </a>
            </div>

            <div>
              <button type="button" className={styles.restartBtn} onClick={handleRestart}>
                ↺ Retake Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
