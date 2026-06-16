'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from '@/app/landing.module.css'

interface EchelonWaitlistModalProps {
  isOpen: boolean
  onClose: () => void
  prefilledDomain?: string
  prefilledEmail?: string
}

export default function EchelonWaitlistModal({
  isOpen,
  onClose,
  prefilledDomain = '',
  prefilledEmail = '',
}: EchelonWaitlistModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [domain, setDomain] = useState('')
  const [company, setCompany] = useState('')
  const [preferredContact, setPreferredContact] = useState<'none' | 'whatsapp' | 'imessage'>('none')
  const [contactValue, setContactValue] = useState('')
  const [vetting] = useState('autonomous') // Echelon default approved level

  const [step, setStep] = useState<'form' | 'terminal' | 'success'>('form')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Terminal log simulation states
  const [termLines, setTermLines] = useState<string[]>([])
  const [termProgress, setTermProgress] = useState(0)

  // Prefill state when modal opens
  useEffect(() => {
    if (isOpen) {
      setEmail(prefilledEmail)
      setDomain(prefilledDomain)
      setName('')
      setCompany('')
      setContactValue('')
      setPreferredContact('none')
      // Reset internal states
      setStep('form')
      setTermLines([])
      setTermProgress(0)
      setErrorMsg('')
    }
  }, [isOpen, prefilledDomain, prefilledEmail])

  // Terminal log typing loop
  useEffect(() => {
    if (step !== 'terminal') return

    const targetNode = domain.replace(/https?:\/\//, '').replace(/\/$/, '').trim() || 'yourdomain.com'
    const logs = [
      `[01/04] INITIALIZING SECURE HANDSHAKE WITH ${targetNode.toUpperCase()}...`,
      `[02/04] INJECTING SEMANTIC PROBE & EXTRACTING KNOWLEDGE MAPS...`,
      `[03/04] COMPUTING DIRECT COMPETITOR CITATION PROMINENCE...`,
      `[04/04] MAPPING CRITICAL INFORMATION INTENT GAPS IN SECTOR...`,
      `✓ SECURE HANDSHAKE CAPTURED. DOMAIN RECONNAISSANCE COMPLETED.`
    ]

    if (termProgress < logs.length) {
      const delay = termProgress === 0 ? 400 : termProgress === logs.length - 1 ? 1000 : 800
      const t = setTimeout(() => {
        setTermLines(prev => [...prev, logs[termProgress]])
        setTermProgress(p => p + 1)
      }, delay)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setStep('success')
      }, 1000)
      return () => clearTimeout(t)
    }
  }, [step, termProgress, domain])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMsg('')

    if (!name.trim()) {
      setErrorMsg('Please enter your name.')
      setIsSubmitting(false)
      return
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.')
      setIsSubmitting(false)
      return
    }

    if (!domain.trim()) {
      setErrorMsg('Please enter your website URL.')
      setIsSubmitting(false)
      return
    }

    if (preferredContact !== 'none' && !contactValue.trim()) {
      setErrorMsg(`Please enter your ${preferredContact === 'whatsapp' ? 'WhatsApp number' : 'iMessage handle/email'}.`)
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          domain,
          company,
          preferredContact,
          contactValue,
          source: 'direct_waitlist',
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit.')
      }

      setStep('terminal')
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className={styles.modalOverlay}>
        {/* Backdrop overlay trigger */}
        <motion.div
          className={styles.modalBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        <motion.div
          className={styles.modalCard}
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Close button */}
          <button className={styles.modalClose} onClick={onClose} aria-label="Close waitlist modal">✕</button>

          {step === 'form' && (
            <div>
              <div className={styles.modalHeader}>
                <div className={styles.modalEyebrow}>» INTAKE PROTOCOL V2 «</div>
                <h3 className={styles.modalTitle}>Request Engine Allocation</h3>
                <p className={styles.modalSub}>
                  Strata allocates authority processing bandwidth under strict capacity constraints. Complete the intake protocol below to secure your queue position.
                </p>
              </div>

              <form onSubmit={handleSubmit} className={styles.modalForm}>
                <div className={styles.modalFormRow}>
                  <div>
                    <label htmlFor="modal-name" className={styles.modalLabel}>» OPERATOR NAME</label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className={styles.modalInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-company" className={styles.modalLabel}>» ORGANIZATION (OPTIONAL)</label>
                    <input
                      id="modal-company"
                      type="text"
                      placeholder="Company or protocol name"
                      value={company}
                      onChange={e => setCompany(e.target.value)}
                      className={styles.modalInput}
                    />
                  </div>
                </div>

                <div className={styles.modalFormRow}>
                  <div>
                    <label htmlFor="modal-email" className={styles.modalLabel}>» INTENDED WORK EMAIL</label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      placeholder="name@organization.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className={styles.modalInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-domain" className={styles.modalLabel}>» TARGET DOMAIN</label>
                    <input
                      id="modal-domain"
                      type="text"
                      required
                      placeholder="organization.com"
                      value={domain}
                      onChange={e => setDomain(e.target.value)}
                      className={styles.modalInput}
                    />
                  </div>
                </div>

                <div className={styles.modalFormRow}>
                  <div>
                    <label htmlFor="modal-contact-type" className={styles.modalLabel}>» OUTREACH CHANNEL</label>
                    <select
                      id="modal-contact-type"
                      value={preferredContact}
                      onChange={e => setPreferredContact(e.target.value as 'none' | 'whatsapp' | 'imessage')}
                      className={styles.modalSelect}
                    >
                      <option value="none">Email Dispatch</option>
                      <option value="whatsapp">WhatsApp Direct</option>
                      <option value="imessage">iMessage Direct</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="modal-contact-val" className={styles.modalLabel}>
                      {preferredContact === 'none'
                        ? '» CHAT ADDRESS (DISABLED)'
                        : preferredContact === 'whatsapp'
                        ? '» WHATSAPP CONTACT'
                        : '» IMESSAGE ADDRESS'}
                    </label>
                    <input
                      id="modal-contact-val"
                      type="text"
                      disabled={preferredContact === 'none'}
                      required={preferredContact !== 'none'}
                      placeholder={
                        preferredContact === 'none'
                          ? 'Select chat option'
                          : preferredContact === 'whatsapp'
                          ? '+1 (555) 000-0000'
                          : 'phone or email'
                      }
                      value={contactValue}
                      onChange={e => setContactValue(e.target.value)}
                      className={styles.modalInput}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className={styles.modalError}>
                    Error: {errorMsg}
                  </div>
                )}

                <button type="submit" disabled={isSubmitting} className={styles.modalBtn}>
                  {isSubmitting ? 'TRANSMITTING REQUEST NODES...' : 'SUBMIT ALLOCATION REQUEST ↗'}
                </button>
              </form>
            </div>
          )}

          {step === 'terminal' && (
            <div>
              <div className={styles.modalHeader}>
                <div className={styles.modalEyebrow}>» SECURE DEPLOYMENT ACTIVE «</div>
                <h3 className={styles.modalTitle}>Executing Diagnostic Scan</h3>
                <p className={styles.modalSub}>
                  The engine is conducting an active semantic trace on your domain space.
                </p>
              </div>

              <div className={styles.terminalScan}>
                {termLines.map((line, i) => (
                  <div
                    key={i}
                    className={`${styles.terminalLine} ${line.startsWith('✓') ? styles.terminalLineOk : i === termLines.length - 1 ? styles.terminalLineActive : ''}`}
                  >
                    {line}
                  </div>
                ))}
                {termProgress < 5 && <span className={styles.terminalCursor} />}
              </div>
            </div>
          )}

          {step === 'success' && (
            <div>
              <div className={styles.modalHeader}>
                <div className={styles.modalEyebrow} style={{ color: 'var(--accent)' }}>» REQUEST TRANSMITTED «</div>
                <h3 className={styles.modalTitle}>Queue Position Registered</h3>
                <p className={styles.modalSub}>
                  Your operational parameters have been recorded for structural verification.
                </p>
              </div>

              <div className={styles.successReport}>
                <div className={styles.successReportHeader}>
                  <div className={styles.successReportBadge}>METRIC LOG</div>
                </div>
                <div className={styles.successReportBody}>
                  <div className={styles.successMetaGrid}>
                    <div>
                      <span className={styles.successMetaLabel}>Name:</span>
                      <span className={styles.successMetaVal}>{name || 'Not provided'}</span>
                    </div>
                    <div>
                      <span className={styles.successMetaLabel}>Email:</span>
                      <span className={styles.successMetaVal}>{email || 'Not provided'}</span>
                    </div>
                    {company && (
                      <div>
                        <span className={styles.successMetaLabel}>Company:</span>
                        <span className={styles.successMetaVal}>{company}</span>
                      </div>
                    )}
                    {domain && (
                      <div>
                        <span className={styles.successMetaLabel}>Website:</span>
                        <span className={styles.successMetaVal}>{domain.replace(/https?:\/\//, '').trim()}</span>
                      </div>
                    )}
                    {preferredContact !== 'none' && (
                      <div>
                        <span className={styles.successMetaLabel}>
                          {preferredContact === 'whatsapp' ? 'WhatsApp:' : 'iMessage:'}
                        </span>
                        <span className={styles.successMetaVal}>{contactValue || 'Not provided'}</span>
                      </div>
                    )}
                    <div>
                      <span className={styles.successMetaLabel}>Status:</span>
                      <span className={styles.successMetaVal} style={{ color: vetting === 'autonomous' ? 'var(--accent)' : 'var(--red)' }}>
                        {vetting === 'autonomous' ? 'Approved' : 'Review Pending'}
                      </span>
                    </div>
                  </div>

                  <div className={styles.successReportDivider} />

                  <p className={styles.successReportText}>
                    Our team is reviewing your target domain. We analyze semantic infrastructure at the node level.
                  </p>

                  <p className={styles.successReportText}>
                    Strata verifies indexing compatibility. We ensure your knowledge graph is visible to algorithmic answer agents.
                  </p>

                  <div className={styles.successReportAlert}>
                    {preferredContact === 'none' ? (
                      <>
                        <strong>WHAT'S NEXT:</strong> We will deliver structural verification logs to your email inbox shortly.
                      </>
                    ) : (
                      <>
                        <strong>WHAT'S NEXT:</strong> A systems coordinator will reach out via chat shortly to finalize interface setup.
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button onClick={onClose} className={styles.modalBtn} style={{ marginTop: 24 }}>
                Close
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  )
}

