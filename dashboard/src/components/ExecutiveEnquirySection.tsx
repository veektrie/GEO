'use client'

import React, { useState, useEffect } from 'react'
import styles from './ExecutiveEnquirySection.module.css'

interface StepConfig {
  number: string
  label: string
  title: string
  subtitle: string
}

// [PENDING VICTORY APPROVAL]
const STEPS: StepConfig[] = [
  {
    number: '01',
    label: 'Company',
    title: 'Company & Contact',
    subtitle: 'Your public website, company stage, and work email. Every submission receives a written teardown.',
  },
  {
    number: '02',
    label: 'GTM & Funnel',
    title: 'Your GTM Stack & Leaks',
    subtitle: 'Your CRM, acquisition channels, and where pipeline or conversion appears to leak today.',
  },
  {
    number: '03',
    label: '90-Day Context',
    title: '90-Day Goals & Notes',
    subtitle: 'What you are working toward in the next 90 days and any public context for the teardown.',
  },
  {
    number: '04',
    label: 'Review & Send',
    title: 'Review Your Teardown Request',
    subtitle: 'Confirm your details before requesting your 24-Hour GTM Teardown.',
  },
]

// [PENDING VICTORY APPROVAL]
const FOCUS_AREA_OPTIONS = [
  'Category Positioning',
  'ICP & Segmentation',
  'Pricing & Packaging',
  'CRM & RevOps Automation',
  'Outbound & Partnerships',
  'Autonomous AEO & Schema',
]

export default function ExecutiveEnquirySection() {
  const [currentStep, setCurrentStep] = useState(1)
  const [validationError, setValidationError] = useState('')

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Entity & Contact (exact 7 fields preserved, zero rejection filter)
    companyUrl: '',
    fullName: '',
    email: '',
    role: 'Founder / CEO',
    stage: 'Seed / Series A',
    arr: '$100k to $1M ARR',
    region: 'North America / US',

    // Step 2: 24-Hour GTM Teardown Context [PENDING VICTORY APPROVAL]
    crmPlatform: 'HubSpot CRM',
    acquisitionChannel: 'Outbound + Founder-Led Sales',
    bottleneck: 'Positioning & ICP leakage',
    focusAreas: ['Category Positioning', 'CRM & RevOps Automation'],

    // Step 3: Objectives & Context
    targetMilestone: '',
    brief: '',
    requireNda: true,
    expeditedPriority: false,
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const emailParam = params.get('email')
    if (emailParam && emailParam.trim()) {
      setFormData((prev) => (prev.email ? prev : { ...prev, email: emailParam.trim() }))
    }

    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<string>
      if (custom.detail && typeof custom.detail === 'string') {
        setFormData((prev) => ({ ...prev, email: custom.detail }))
      }
    }
    window.addEventListener('strata:prefill-email', handlePrefill)
    return () => window.removeEventListener('strata:prefill-email', handlePrefill)
  }, [])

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
        setValidationError('Please enter your company website or domain.')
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
        setValidationError('Please share your 90-day goal or main technical bottleneck.')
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
          subject: `24-Hour GTM Teardown [${uniqueReceipt}]: ${formData.fullName} (${formData.companyUrl})`,
          from_name: formData.fullName,
          email: formData.email,
          company_url: formData.companyUrl,
          executive_role: formData.role,
          capital_stage: formData.stage,
          arr_range: formData.arr,
          headquarters_region: formData.region,
          engagement_track: '24-Hour GTM Teardown',
          crm_platform: formData.crmPlatform,
          acquisition_channel: formData.acquisitionChannel,
          system_bottleneck: formData.bottleneck,
          focus_areas: formData.focusAreas.join(', '),
          target_90d_milestone: formData.targetMilestone,
          teardown_brief: formData.brief,
          require_bilateral_nda: formData.requireNda ? 'YES' : 'NO',
          expedited_response_sla: formData.expeditedPriority ? 'YES (<12h)' : 'STANDARD (1 BUSINESS DAY)',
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
    <section id="diagnostic-form" className={styles.enquirySection}>
      <div id="executive-enquiry" style={{ position: 'relative', top: '-80px', visibility: 'hidden' }} />
      <div className={styles.container}>
        {/* Section Top Header */}
        <div className={styles.sectionHeader}>
          <h2 className={styles.deskTitle}>Commission a 24-Hour GTM Teardown</h2>
          <p className={styles.deskSubtext}>
            Direct review by Victory Adugbo, Founding Partner and GTM Architect. I isolate structural pipeline leaks, audit your public site and brief against eight nodes, and return a written teardown in one business day.
          </p>

          <div className={styles.telemetryBadgesRow}>
            <div className={styles.telemetryBadge}>
              <span className={styles.telemetryIcon} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <span>24-hour SLA: written GTM teardown within one business day</span>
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
              <span>Direct routing: Victory Adugbo, Founding Partner and GTM Architect</span>
            </div>

            <div className={styles.telemetryBadge}>
              <span className={styles.telemetryIcon} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <span>Mutual NDA: complete data and commercial confidentiality guaranteed</span>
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
                  <span>REQUEST LOGGED : DIRECT DESK CONFIRMATION</span>
                </div>
                <div className={styles.receiptIdText}>ID: {receiptId}</div>
              </div>

              <div className={styles.receiptBody}>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Recipient:</span>
                  <span className={styles.receiptVal}>adugbovictory@aeostrata.com</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Company:</span>
                  <span className={styles.receiptVal}>{formData.companyUrl}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Contact:</span>
                  <span className={styles.receiptVal}>
                    {formData.fullName} ({formData.email})
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Entry Offer:</span>
                  <span className={styles.receiptVal}>24-Hour GTM Teardown</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>GTM Stack:</span>
                  <span className={styles.receiptVal}>
                    {formData.crmPlatform} ({formData.acquisitionChannel})
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Response SLA:</span>
                  <span className={styles.receiptVal}>
                    {formData.expeditedPriority ? 'Under 12 business hours (Urgent)' : 'One business day'}
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Mutual NDA:</span>
                  <span className={styles.receiptVal}>
                    {formData.requireNda ? 'Enforced & Protected' : 'Not Requested'}
                  </span>
                </div>
              </div>

              {/* [PENDING VICTORY APPROVAL] */}
              <div className={styles.receiptNote}>
                Your teardown request is logged. I review your public site and brief against Strata&apos;s eight nodes and return a written 24-Hour GTM Teardown within one business day.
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
                    arr: '$100k to $1M ARR',
                    region: 'North America / US',
                    crmPlatform: 'HubSpot CRM',
                    acquisitionChannel: 'Outbound + Founder-Led Sales',
                    bottleneck: 'Positioning & ICP leakage',
                    focusAreas: ['Category Positioning', 'CRM & RevOps Automation'],
                    targetMilestone: '',
                    brief: '',
                    requireNda: true,
                    expeditedPriority: false,
                  })
                }}
                className={styles.resetBtn}
              >
                Submit Another Brief →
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

              {/* Step 1: Company & Contact Details */}
              {currentStep === 1 && (
                <div>
                  <div className={styles.formRowFull}>
                    <label className={styles.label}>
                      Company Website or Domain <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. acme.com or https://yourcompany.com"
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
                      <label className={styles.label}>Your Role</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Founder / CEO">Founder / CEO</option>
                        <option value="CTO / Tech Lead">CTO / Tech Lead</option>
                        <option value="VP Engineering / Product">VP Engineering / Product</option>
                        <option value="Head of Growth / Revenue">Head of Growth / Revenue</option>
                        <option value="Other Executive">Other Executive</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formRowTriple}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Company Stage</label>
                      <select
                        value={formData.stage}
                        onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Idea / Pre-Seed">Idea / Pre-Seed</option>
                        <option value="Seed / Series A">Seed / Series A</option>
                        <option value="Series B or Later">Series B or Later</option>
                        <option value="Established Enterprise">Established Enterprise</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Annual Revenue (ARR)</label>
                      <select
                        value={formData.arr}
                        onChange={(e) => setFormData({ ...formData, arr: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Pre-revenue">Pre-revenue</option>
                        <option value="Under $100k ARR">Under $100k ARR</option>
                        <option value="$100k to $1M ARR">$100k to $1M ARR</option>
                        <option value="$1M to $10M ARR">$1M to $10M ARR</option>
                        <option value="Over $10M ARR">Over $10M ARR</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Main Region</label>
                      <select
                        value={formData.region}
                        onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                        className={styles.select}
                      >
                        <option value="North America / US">North America / US</option>
                        <option value="United Kingdom / Europe">United Kingdom / Europe</option>
                        <option value="West Africa (Nigeria / Ghana)">West Africa (Nigeria / Ghana)</option>
                        <option value="East Africa (Kenya)">East Africa (Kenya)</option>
                        <option value="South Africa">South Africa</option>
                        <option value="Global / Remote">Global / Remote</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: GTM & Funnel Context [PENDING VICTORY APPROVAL] */}
              {currentStep === 2 && (
                <div>
                  <div className={styles.formRowDual}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Primary CRM</label>
                      <select
                        value={formData.crmPlatform}
                        onChange={(e) => setFormData({ ...formData, crmPlatform: e.target.value })}
                        className={styles.select}
                      >
                        <option value="HubSpot CRM">HubSpot CRM</option>
                        <option value="Salesforce">Salesforce</option>
                        <option value="Pipedrive / Attio / Close">Pipedrive / Attio / Close</option>
                        <option value="Spreadsheets / Manual Tracking">Spreadsheets / Manual Tracking</option>
                        <option value="Pre-CRM / Pre-Product">Pre-CRM / Pre-Product</option>
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Primary Acquisition Motion</label>
                      <select
                        value={formData.acquisitionChannel}
                        onChange={(e) => setFormData({ ...formData, acquisitionChannel: e.target.value })}
                        className={styles.select}
                      >
                        <option value="Outbound + Founder-Led Sales">Outbound + Founder-Led Sales</option>
                        <option value="Inbound Content / SEO / AEO">Inbound Content / SEO / AEO</option>
                        <option value="Partnerships & Referrals">Partnerships &amp; Referrals</option>
                        <option value="Paid Acquisition">Paid Acquisition</option>
                        <option value="Pre-Launch / Validating Idea">Pre-Launch / Validating Idea</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formRowFull}>
                    <label className={styles.label}>Most Visible Bottleneck</label>
                    <select
                      value={formData.bottleneck}
                      onChange={(e) => setFormData({ ...formData, bottleneck: e.target.value })}
                      className={styles.select}
                    >
                      <option value="Positioning & ICP leakage">Positioning &amp; ICP leakage (unclear who the product is for)</option>
                      <option value="Broken CRM attribution and deal slippage">Broken CRM attribution and deal slippage</option>
                      <option value="Pricing & packaging friction">Pricing &amp; packaging friction</option>
                      <option value="Low outbound reply or conversion rates">Low outbound reply or conversion rates</option>
                      <option value="Zero visibility across AI answer engines">Zero visibility across AI answer engines (ChatGPT, Perplexity, Claude)</option>
                      <option value="Pre-product GTM & launch readiness">Pre-product GTM &amp; launch readiness</option>
                    </select>
                  </div>

                  {/* Focus Areas Checkboxes */}
                  <div className={styles.checkboxSection}>
                    <div className={styles.checkboxSectionLabel}>
                      Focus Areas (Select all that apply)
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

              {/* Step 3: Goals & Main Bottlenecks [PENDING VICTORY APPROVAL] */}
              {currentStep === 3 && (
                <div>
                  <div className={styles.formRowFull}>
                    <label className={styles.label}>
                      Target Milestone (Next 90 Days) <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Isolate conversion leaks and tighten ICP positioning"
                      value={formData.targetMilestone}
                      onChange={(e) => setFormData({ ...formData, targetMilestone: e.target.value })}
                      className={styles.input}
                    />
                  </div>

                  {/* Additional Notes Textarea */}
                  <div className={styles.formRowFull}>
                    <label className={styles.label}>
                      Public Site &amp; Pipeline Context (Optional)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Share where deals stall, pricing questions, or competitors to benchmark against."
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      className={styles.textarea}
                    />
                  </div>

                  {/* Single Checkboxes */}
                  <div className={styles.singleCheckboxRow}>
                    <label className={styles.standaloneCheck}>
                      <input
                        type="checkbox"
                        checked={formData.requireNda}
                        onChange={(e) => setFormData({ ...formData, requireNda: e.target.checked })}
                        className={styles.checkboxInput}
                      />
                      <span>Send a mutual NDA before sharing any internal pipeline data</span>
                    </label>

                    <label className={styles.standaloneCheck}>
                      <input
                        type="checkbox"
                        checked={formData.expeditedPriority}
                        onChange={(e) => setFormData({ ...formData, expeditedPriority: e.target.checked })}
                        className={styles.checkboxInput}
                      />
                      <span>Urgent request: priority review within 12 business hours</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 4: Review & Send [PENDING VICTORY APPROVAL] */}
              {currentStep === 4 && (
                <div>
                  <div className={styles.reviewDossier}>
                    <div className={styles.reviewGrid}>
                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Company:</span>
                        <span className={styles.reviewValue}>{formData.companyUrl}</span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Contact:</span>
                        <span className={styles.reviewValue}>
                          {formData.fullName} ({formData.email}), {formData.role}
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Stage &amp; Revenue:</span>
                        <span className={styles.reviewValue}>
                          {formData.stage}, {formData.arr} ({formData.region})
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Entry Offer:</span>
                        <span className={`${styles.reviewValue} ${styles.reviewValueHighlight}`}>
                          24-Hour GTM Teardown
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>GTM Stack:</span>
                        <span className={styles.reviewValue}>
                          {formData.crmPlatform} ({formData.acquisitionChannel})
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Main Bottleneck:</span>
                        <span className={styles.reviewValue}>{formData.bottleneck}</span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>Focus Areas:</span>
                        <span className={styles.reviewValue}>
                          {formData.focusAreas.length > 0 ? formData.focusAreas.join(', ') : 'None selected'}
                        </span>
                      </div>

                      <div className={styles.reviewItem}>
                        <span className={styles.reviewLabel}>90-Day Goal:</span>
                        <span className={styles.reviewValue}>
                          {formData.targetMilestone || 'None specified'}
                        </span>
                      </div>
                    </div>

                    <div className={styles.reviewNotice}>
                      <span>🔒</span>
                      <span>
                        Written teardown scored against Strata&apos;s eight nodes, returned within one business day. All submitted context remains confidential under mutual NDA.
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
                        SENDING BRIEF...
                      </span>
                    ) : (
                      <span>Request 24-Hour GTM Teardown &rarr;</span>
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
