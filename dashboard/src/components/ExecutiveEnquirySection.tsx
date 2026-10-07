'use client'

import React, { useState } from 'react'
import styles from './ExecutiveEnquirySection.module.css'

const ENGAGEMENT_TRACKS = [
  { id: 'fractional_cto', label: 'Fractional CTO & Architecture' },
  { id: 'gtm_diagnostic', label: 'GTM Diagnostic Audit' },
  { id: 'launch_studio', label: 'Launch Studio / MVP Build' },
  { id: 'revops_stack', label: 'RevOps & CRM Infrastructure' },
]

export default function ExecutiveEnquirySection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyUrl: '',
    stage: 'Seed / Series A',
    track: 'Fractional CTO & Architecture',
    brief: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [receiptId, setReceiptId] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.fullName.trim() || !formData.email.trim()) return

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
          subject: `Executive Enquiry [${uniqueReceipt}]: ${formData.fullName} (${formData.track})`,
          from_name: formData.fullName,
          email: formData.email,
          company_url: formData.companyUrl,
          stage: formData.stage,
          track: formData.track,
          message: formData.brief,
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

  return (
    <section id="executive-enquiry" className={styles.enquirySection}>
      <div className={styles.container}>
        <div className={styles.consoleCard}>
          {/* Ambient Glow */}
          <div className={styles.glowCorner} />

          {/* Left Column: Direct Desk Authority */}
          <div className={styles.authorityCol}>
            <h2 className={styles.deskTitle}>
              Commission an Architecture Review
            </h2>

            <p className={styles.deskSubtext}>
              Speak directly with principal revenue engineers. We audit your pipeline data, isolate deal friction, and deliver deterministic growth architecture: zero agency noise, zero sales discovery spam.
            </p>

            <div className={styles.telemetryList}>
              <div className={styles.telemetryItem}>
                <span className={styles.telemetryIcon}>✓</span>
                <div>
                  <strong>Response SLA:</strong>
                  <span> Guaranteed review within 24 business hours.</span>
                </div>
              </div>

              <div className={styles.telemetryItem}>
                <span className={styles.telemetryIcon}>✓</span>
                <div>
                  <strong>Direct Routing:</strong>
                  <span> Victory Adugbo and Senior Systems Architects.</span>
                </div>
              </div>

              <div className={styles.telemetryItem}>
                <span className={styles.telemetryIcon}>✓</span>
                <div>
                  <strong>Integrity Protocol:</strong>
                  <span> Mutual commercial NDA and IP protections enforced.</span>
                </div>
              </div>
            </div>

            <div className={styles.deskDispatch}>
              <div className={styles.dispatchLabel}>DISPATCH DESTINATION</div>
              <div className={styles.dispatchEmail}>adugbovictory@aeostrata.com</div>
            </div>
          </div>

          {/* Right Column: Interactive Form or Receipt */}
          <div className={styles.formCol}>
            {status === 'success' ? (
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
                    <span className={styles.receiptLabel}>Track:</span>
                    <span className={styles.receiptVal}>{formData.track}</span>
                  </div>
                  <div className={styles.receiptRow}>
                    <span className={styles.receiptLabel}>Contact:</span>
                    <span className={styles.receiptVal}>{formData.fullName} ({formData.email})</span>
                  </div>
                  <div className={styles.receiptRow}>
                    <span className={styles.receiptLabel}>Target SLA:</span>
                    <span className={styles.receiptVal}>&lt; 24 Business Hours</span>
                  </div>
                </div>

                <div className={styles.receiptNote}>
                  Your architecture brief has been logged at the principal desk. A systems architect will review your commercial baseline and respond directly.
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle')
                    setFormData({
                      fullName: '',
                      email: '',
                      companyUrl: '',
                      stage: 'Seed / Series A',
                      track: 'Fractional CTO & Architecture',
                      brief: '',
                    })
                  }}
                  className={styles.resetBtn}
                >
                  Submit Another Brief →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRowDual}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>
                      Full Name <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Victor Okafor"
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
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
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.formRowDual}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>Company Domain / URL</label>
                    <input
                      type="text"
                      placeholder="https://company.io"
                      value={formData.companyUrl}
                      onChange={e => setFormData({ ...formData, companyUrl: e.target.value })}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>Stage</label>
                    <select
                      value={formData.stage}
                      onChange={e => setFormData({ ...formData, stage: e.target.value })}
                      className={styles.select}
                    >
                      <option value="Pre-Seed / Idea">Pre-Seed / Idea</option>
                      <option value="Seed / Series A">Seed / Series A</option>
                      <option value="Growth / Series B+">Growth / Series B+</option>
                      <option value="Enterprise / Established">Enterprise / Established</option>
                    </select>
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Engagement Track</label>
                  <div className={styles.trackGrid}>
                    {ENGAGEMENT_TRACKS.map(t => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setFormData({ ...formData, track: t.label })}
                        className={`${styles.trackBtn} ${formData.track === t.label ? styles.trackBtnActive : ''}`}
                      >
                        <span className={styles.trackRadio}>
                          {formData.track === t.label && <span className={styles.trackRadioInner} />}
                        </span>
                        <span>{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>
                    Architecture Objective or Friction Brief
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Specify your primary bottleneck, current stack friction, or target 90-day milestone..."
                    value={formData.brief}
                    onChange={e => setFormData({ ...formData, brief: e.target.value })}
                    className={styles.textarea}
                  />
                </div>

                {status === 'error' && (
                  <div className={styles.errorNotice}>
                    Transmission failed. Please reach out directly to adugbovictory@aeostrata.com.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={styles.submitBtn}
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
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
