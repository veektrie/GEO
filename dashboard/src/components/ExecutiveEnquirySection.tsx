'use client'

import React, { useState } from 'react'
import styles from './ExecutiveEnquirySection.module.css'

interface StepConfig {
  number: string
  label: string
  title: string
  subtitle: string
}

const STEPS: StepConfig[] = [
  {
    number: '01',
    label: 'Entity & Baseline',
    title: 'Entity & Commercial Baseline',
    subtitle: 'Fill in the details below to initialize your architecture review dossier.',
  },
  {
    number: '02',
    label: 'Technical Scope',
    title: 'Architecture Scope & Technical Stack',
    subtitle: 'Specify your current technical footprint and primary integration targets.',
  },
  {
    number: '03',
    label: 'Review Brief',
    title: 'Objectives & Friction Specifications',
    subtitle: 'Detail your key milestones and known friction points for our systems architects.',
  },
  {
    number: '04',
    label: 'Dispatch Dossier',
    title: 'Confirm & Dispatch Architecture Dossier',
    subtitle: 'Review your technical parameters before transmitting to the principal desk.',
  },
]

const FOCUS_AREA_OPTIONS = [
  'RevOps & CRM Engine',
  'AEO Citation Engine',
  'LLM RAG Systems',
  'Cross-Border Payments',
  'SOC2 & Data Isolation',
  'Monorepo Architecture',
]

export default function ExecutiveEnquirySection() {
  const [currentStep, setCurrentStep] = useState(1)
  const [validationError, setValidationError] = useState('')

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Entity & Contact
    companyUrl: '',
    fullName: '',
    email: '',
    role: 'Founder / CEO',
    stage: 'Seed / Series A',
    arr: '$100k - $500k ARR',
    region: 'North America / US',

    // Step 2: Architecture Scope
    track: 'Fractional CTO & Architecture',
    cloudProvider: 'Amazon Web Services (AWS)',
    framework: 'Next.js / TypeScript / React',
    database: 'PostgreSQL / Supabase',
    bottleneck: 'Pipeline Attribution Friction',
    focusAreas: ['RevOps & CRM Engine', 'AEO Citation Engine'],

    // Step 3: Objectives & Specifications
    targetMilestone: '',
    brief: '',
    requireNda: true,
    expeditedPriority: false,
  })

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [receiptId, setReceiptId] = useState<string>('')

  // Toggle Focus Area Checkbox
  const handleToggleFocusArea = (area: string) => {
    setFormData((prev) => {
      const exists = prev.focusAreas.includes(area)
      return {
        ...prev,
        focusAreas: exists
          ? prev.focusAreas.filter((item) => item !== area)
          : [...prev.focusAreas, area],
      }
    })
  }

  // Validate step before advancing
  const handleNext = () => {
    setValidationError('')

    if (currentStep === 1) {
      if (!formData.companyUrl.trim()) {
        setValidationError('Please provide your company web address or domain.')
        return
      }
      if (!formData.fullName.trim()) {
        setValidationError('Please enter your full name.')
        return
      }
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setValidationError('Please enter a valid work email address.')
        return
      }
    }

    if (currentStep === 3) {
      if (!formData.targetMilestone.trim() && !formData.brief.trim()) {
        setValidationError('Please specify a 90-day target milestone or brief description.')
        return
      }
    }

    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    setValidationError('')
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError('')
    setStatus('submitting')

    const uniqueReceipt = `STR-${Math.floor(100000 + Math.random() * 900000)}`

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'db2f6226-2184-4663-a0a1-da0fcf4c7b3f',
          to_email: 'adugbovictory@aeostrata.com',
          subject: `Architecture Review Dossier [${uniqueReceipt}]: ${formData.fullName} (${formData.companyUrl})`,
          from_name: formData.fullName,
          email: formData.email,
          company_url: formData.companyUrl,
          executive_role: formData.role,
          capital_stage: formData.stage,
          arr_range: formData.arr,
          headquarters_region: formData.region,
          engagement_track: formData.track,
          cloud_provider: formData.cloudProvider,
          application_framework: formData.framework,
          primary_database: formData.database,
          system_bottleneck: formData.bottleneck,
          focus_areas: formData.focusAreas.join(', '),
          target_90d_milestone: formData.targetMilestone,
          architectural_brief: formData.brief,
          require_bilateral_nda: formData.requireNda ? 'YES' : 'NO',
          expedited_response_sla: formData.expeditedPriority ? 'YES (<12h)' : 'STANDARD (24h)',
          receipt_id: uniqueReceipt,
        }),
      })

      const result = await response.json()
      if (result.success) {
        setReceiptId(uniqueReceipt)
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const activeStepConfig = STEPS[currentStep - 1]

  return (
    <section id="executive-enquiry" className={styles.enquirySection}>
      <div className={styles.container}>
        {/* Section Top Header */}
        <div className={styles.sectionHeader}>
          <h2 className={styles.deskTitle}>Commission an Architecture Review</h2>
          <p className={styles.deskSubtext}>
            Speak directly with principal revenue engineers. We audit your pipeline data, isolate deal friction, and design deterministic revenue architecture: zero agency noise, zero sales discovery spam.
          </p>

          <div className={styles.telemetryBadgesRow}>
            <div className={styles.telemetryBadge}>
              <span className={styles.telemetryIcon} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <span>24-Hour Diagnostic SLA: Guaranteed Review</span>
            </div>

            <div className={styles.telemetryBadge}>
              <span className={styles.telemetryIcon} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span>Direct Routing: Victory Adugbo &amp; Principal Systems Architects</span>
            </div>

            <div className={styles.telemetryBadge}>
              <span className={styles.telemetryIcon} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <span>Mutual Bilateral NDA: Complete Sovereign IP Protection</span>
            </div>
          </div>
        </div>

        {/* Main Multi-Step Console Card */}
        <div className={styles.consoleCard}>
          <div className={styles.glowCorner} />

          {status === 'success' ? (
            /* Confirmed Telemetry Receipt */
            <div className={styles.receiptBox}>
              <div className={styles.receiptTop}>
                <div className={styles.receiptStatusBadge}>
                  <span className={styles.greenPulse} />
                  <span>TELEMETRY CONFIRMED : TRANSMISSION RECORDED</span>
                </div>
                <div className={styles.receiptIdText}>ID: {receiptId}</div>
              </div>

              <div className={styles.receiptBody}>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Recipient:</span>
                  <span className={styles.receiptVal}>adugbovictory@aeostrata.com</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Target Entity:</span>
                  <span className={styles.receiptVal}>{formData.companyUrl}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Executive Contact:</span>
                  <span className={styles.receiptVal}>
                    {formData.fullName} ({formData.email})
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Engagement Track:</span>
                  <span className={styles.receiptVal}>{formData.track}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Stack Footprint:</span>
                  <span className={styles.receiptVal}>
                    {formData.framework} on {formData.cloudProvider}
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Target SLA:</span>
                  <span className={styles.receiptVal}>
                    {formData.expeditedPriority ? '&lt; 12 Business Hours (Priority)' : '&lt; 24 Business Hours'}
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Mutual NDA:</span>
                  <span className={styles.receiptVal}>
                    {formData.requireNda ? 'Required & Enforced' : 'Not Requested'}
                  </span>
                </div>
              </div>

              <div className={styles.receiptNote}>
                Your architecture dossier has been logged at the principal desk. A senior systems architect will review your technical parameters and contact you directly with initial audit diagnostics.
              </div>

              <button
                type="button"
                onClick={() => {
                  setStatus('idle')
                  setCurrentStep(1)
                  setFormData({
                    companyUrl: '',
                    fullName: '',
                    email: '',
                    role: 'Founder / CEO',
                    stage: 'Seed / Series A',
                    arr: '$100k - $500k ARR',
                    region: 'North America / US',
                    track: 'Fractional CTO & Architecture',
                    cloudProvider: 'Amazon Web Services (AWS)',
                    framework: 'Next.js / TypeScript / React',
                    database: 'PostgreSQL / Supabase',
                    bottleneck: 'Pipeline Attribution Friction',
                    focusAreas: ['RevOps & CRM Engine', 'AEO Citation Engine'],
                    targetMilestone: '',
                    brief: '',
                    requireNda: true,
                    expeditedPriority: false,
                  })
                }}
                className={styles.resetBtn}
              >
                Submit Another Architecture Review →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Top Horizontal Stepper (Matching Screenshot) */}
              <div className={styles.stepperNav} role="tablist" aria-label="Review Steps">
                {STEPS.map((s, idx) => {
                  const stepNum = idx + 1
                  const isActive = currentStep === stepNum
                  const isCompleted = currentStep > stepNum

                  return (
                    <button
                      type="button"
                      key={s.number}
                      className={`${styles.stepItem} ${isActive ? styles.stepItemActive : ''} ${
                        isCompleted ? styles.stepItemCompleted : ''
                      }`}
                      onClick={() => {
                        // Allow clicking directly back to previously completed steps or current
                        if (stepNum < currentStep) {
                          setValidationError('')
                          setCurrentStep(stepNum)
                        } else if (stepNum === currentStep + 1) {
                          handleNext()
                        }
                      }}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span className={styles.stepBadge}>
                        {isCompleted ? '✓' : s.number}
                      </span>
                      <span>{s.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Step Title & Subtitle */}
              <div className={styles.stepHeader}>
                <h3 className={styles.stepTitle}>{activeStepConfig.title}</h3>
                <p className={styles.stepSubtitle}>{activeStepConfig.subtitle}</p>
              </div>

              {/* Step 1: Entity & Commercial Baseline */}
              {currentStep === 1 && (
                <div>
                  <div className={styles.formRowFull}>
                    <label className={styles.label}>
                      Company Domain / Web Address <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. https://yourcompany.com or acme.io"
                      value={formData.companyUrl}
                      onChange={(e) => setFormData({ ...formData, companyUrl: e.target.value })}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formRowTriple}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>
                        Full Name <span className={styles.required}>*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Victor Okafor"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>
                        Work Email <span className={styles.required}>*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Executive Role / Title</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Founder / CEO">Founder / CEO</option>
                        <option value="CTO / VP Engineering">CTO / VP Engineering</option>
                        <option value="CRO / VP Revenue">CRO / VP Revenue</option>
                        <option value="Head of Product">Head of Product</option>
                        <option value="Partner / Principal">Partner / Principal</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formRowTriple}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Capital Stage</label>
                      <select
                        value={formData.stage}
                        onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Pre-Seed / Idea">Pre-Seed / Idea</option>
                        <option value="Seed / Series A">Seed / Series A</option>
                        <option value="Growth / Series B+">Growth / Series B+</option>
                        <option value="Enterprise / Sovereign">Enterprise / Sovereign</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Annual ARR / Revenue</label>
                      <select
                        value={formData.arr}
                        onChange={(e) => setFormData({ ...formData, arr: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Pre-Revenue (< $100k)">Pre-Revenue (&lt; $100k)</option>
                        <option value="$100k - $500k ARR">$100k - $500k ARR</option>
                        <option value="$500k - $2M ARR">$500k - $2M ARR</option>
                        <option value="$2M - $10M ARR">$2M - $10M ARR</option>
                        <option value="$10M+ ARR">$10M+ ARR</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>HQ Region</label>
                      <select
                        value={formData.region}
                        onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                        className={styles.select}
                      >
                        <option value="North America / US">North America / US</option>
                        <option value="United Kingdom / Europe">United Kingdom / Europe</option>
                        <option value="West Africa (Nigeria / Ghana)">West Africa (Nigeria / Ghana)</option>
                        <option value="East Africa (Kenya / Rwanda)">East Africa (Kenya / Rwanda)</option>
                        <option value="South Africa">South Africa</option>
                        <option value="Global / Distributed">Global / Distributed</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Architecture Scope & Technical Stack */}
              {currentStep === 2 && (
                <div>
                  <div className={styles.formRowDual}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Primary Engagement Track</label>
                      <select
                        value={formData.track}
                        onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Fractional CTO & Architecture">Fractional CTO &amp; Architecture</option>
                        <option value="GTM Diagnostic Audit">GTM Diagnostic Audit</option>
                        <option value="Launch Studio / MVP Build">Launch Studio / MVP Build</option>
                        <option value="RevOps & CRM Infrastructure">RevOps &amp; CRM Infrastructure</option>
                        <option value="AEO Citation Infrastructure">AEO Citation Infrastructure</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Cloud &amp; Compute Infrastructure</label>
                      <select
                        value={formData.cloudProvider}
                        onChange={(e) => setFormData({ ...formData, cloudProvider: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Amazon Web Services (AWS)">Amazon Web Services (AWS)</option>
                        <option value="Google Cloud Platform (GCP)">Google Cloud Platform (GCP)</option>
                        <option value="Microsoft Azure">Microsoft Azure</option>
                        <option value="Supabase / Vercel Edge">Supabase / Vercel Edge</option>
                        <option value="Bare Metal / Self-Hosted">Bare Metal / Self-Hosted</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formRowTriple}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Application Framework</label>
                      <select
                        value={formData.framework}
                        onChange={(e) => setFormData({ ...formData, framework: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Next.js / TypeScript / React">Next.js / TypeScript / React</option>
                        <option value="Python (FastAPI / Django)">Python (FastAPI / Django)</option>
                        <option value="Go / Rust Microservices">Go / Rust Microservices</option>
                        <option value="Node.js / Express">Node.js / Express</option>
                        <option value="Mobile (React Native / Flutter)">Mobile (React Native / Flutter)</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Primary Database &amp; Storage</label>
                      <select
                        value={formData.database}
                        onChange={(e) => setFormData({ ...formData, database: e.target.value })}
                        className={styles.select}
                      >
                        <option value="PostgreSQL / Supabase">PostgreSQL / Supabase</option>
                        <option value="MongoDB / DocumentDB">MongoDB / DocumentDB</option>
                        <option value="Redis / ClickHouse">Redis / ClickHouse</option>
                        <option value="MySQL / PlanetScale">MySQL / PlanetScale</option>
                        <option value="Snowflake / BigQuery">Snowflake / BigQuery</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Primary Infrastructure Bottleneck</label>
                      <select
                        value={formData.bottleneck}
                        onChange={(e) => setFormData({ ...formData, bottleneck: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Pipeline Attribution Friction">Pipeline Attribution Friction</option>
                        <option value="Query Latency & Scale Limits">Query Latency &amp; Scale Limits</option>
                        <option value="Monolith Codebase Debt">Monolith Codebase Debt</option>
                        <option value="High Cloud Compute Costs">High Cloud Compute Costs</option>
                        <option value="Answer Engine / Search Invisibility">Answer Engine / Search Invisibility</option>
                      </select>
                    </div>
                  </div>

                  {/* Facilities Available Checkboxes Row (Matching Template) */}
                  <div className={styles.checkboxSection}>
                    <div className={styles.checkboxSectionLabel}>
                      Architecture Focus Areas (Select all that apply)
                    </div>
                    <div className={styles.checkboxRow}>
                      {FOCUS_AREA_OPTIONS.map((area) => {
                        const isChecked = formData.focusAreas.includes(area)
                        return (
                          <label
                            key={area}
                            className={`${styles.checkboxLabel} ${isChecked ? styles.checkboxLabelActive : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleFocusArea(area)}
                              className={styles.checkboxInput}
                            />
                            <span>{area}</span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Objectives & Specifications */}
              {currentStep === 3 && (
                <div>
                  <div className={styles.formRowFull}>
                    <label className={styles.label}>
                      Target 90-Day Engineering Milestone <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Deploy sovereign MVP and onboard first 20 enterprise B2B accounts"
                      value={formData.targetMilestone}
                      onChange={(e) => setFormData({ ...formData, targetMilestone: e.target.value })}
                      className={styles.input}
                    />
                  </div>

                  {/* Additional Notes Textarea (Matching Template) */}
                  <div className={styles.formRowFull}>
                    <label className={styles.label}>
                      Detailed Architectural Brief &amp; Known Friction Points
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Specify your primary bottleneck, current stack friction, database latency, or target commercial milestone..."
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      className={styles.textarea}
                    />
                  </div>

                  {/* Single Checkboxes (Matching Template Display the Notes) */}
                  <div className={styles.singleCheckboxRow}>
                    <label className={styles.standaloneCheck}>
                      <input
                        type="checkbox"
                        checked={formData.requireNda}
                        onChange={(e) => setFormData({ ...formData, requireNda: e.target.checked })}
                        className={styles.checkboxInput}
                      />
                      <span>Require mutual bilateral NDA execution before data room and codebase review</span>
                    </label>

                    <label className={styles.standaloneCheck}>
                      <input
                        type="checkbox"
                        checked={formData.expeditedPriority}
                        onChange={(e) => setFormData({ ...formData, expeditedPriority: e.target.checked })}
                        className={styles.checkboxInput}
                      />
                      <span>Flag as high-priority dispatch (&lt; 12 business hour partner response SLA)</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 4: Confirm & Dispatch */}
              {currentStep === 4 && (
                <div>
                  <div className={styles.reviewDossier}>
                    <div className={styles.reviewGrid}>
                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Target Domain:</span>
                        <span className={styles.reviewValue}>{formData.companyUrl}</span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Executive Contact:</span>
                        <span className={styles.reviewValue}>
                          {formData.fullName} ({formData.email}) — {formData.role}
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Stage &amp; Revenue:</span>
                        <span className={styles.reviewValue}>
                          {formData.stage} • {formData.arr} ({formData.region})
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Engagement Track:</span>
                        <span className={`${styles.reviewValue} ${styles.reviewValueHighlight}`}>
                          {formData.track}
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Technical Stack:</span>
                        <span className={styles.reviewValue}>
                          {formData.framework} • {formData.database} on {formData.cloudProvider}
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>System Bottleneck:</span>
                        <span className={styles.reviewValue}>{formData.bottleneck}</span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Selected Focus Areas:</span>
                        <span className={styles.reviewValue}>
                          {formData.focusAreas.length > 0 ? formData.focusAreas.join(', ') : 'None specified'}
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>90-Day Target Milestone:</span>
                        <span className={styles.reviewValue}>
                          {formData.targetMilestone || 'Not specified'}
                        </span>
                      </div>
                    </div>

                    <div className={styles.reviewNotice}>
                      <span>🔒</span>
                      <span>
                        Direct desk dispatch to Victory Adugbo &amp; Senior Systems Architects. Mutual commercial NDA {formData.requireNda ? 'active' : 'optional'}.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Validation Error Message */}
              {validationError && (
                <div className={styles.errorNotice} role="alert">
                  {validationError}
                </div>
              )}

              {status === 'error' && (
                <div className={styles.errorNotice} role="alert">
                  Transmission failed. Please reach out directly to adugbovictory@aeostrata.com.
                </div>
              )}

              {/* Bottom Actions Row (Matching Next -> button in template) */}
              <div className={styles.actionsRow}>
                {currentStep > 1 ? (
                  <button type="button" onClick={handleBack} className={styles.backBtn}>
                    ← Back
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <button type="button" onClick={handleNext} className={styles.nextBtn}>
                    <span>Next</span>
                    <span>→</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={styles.submitBtnFinal}
                  >
                    {status === 'submitting' ? (
                      <span className={styles.submittingState}>
                        <span className={styles.spinDot} />
                        TRANSMITTING BRIEF...
                      </span>
                    ) : (
                      <span>Submit Architecture Brief &rarr;</span>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
