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
  const [email, setEmail] = useState('')
  const [domain, setDomain] = useState('')
  const [vetting] = useState('autonomous') // Echelon default approved level
  
  const [step, setStep] = useState<'form' | 'terminal' | 'success'>('form')
  
  // Terminal log simulation states
  const [termLines, setTermLines] = useState<string[]>([])
  const [termProgress, setTermProgress] = useState(0)

  // Listen to Tally postMessage submission events
  useEffect(() => {
    const handleTallyMessage = (e: MessageEvent) => {
      let isSubmitted = false
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
        if (data && (data.event === 'Tally.FormSubmitted' || data.event === 'tally.formsubmitted')) {
          isSubmitted = true
        }
      } catch (err) {
        if (typeof e.data === 'string' && e.data.includes('Tally.FormSubmitted')) {
          isSubmitted = true
        }
      }

      if (isSubmitted) {
        setStep('terminal')
      }
    }

    window.addEventListener('message', handleTallyMessage)
    return () => window.removeEventListener('message', handleTallyMessage)
  }, [])

  // Prefill state when modal opens
  useEffect(() => {
    if (isOpen) {
      setEmail(prefilledEmail)
      setDomain(prefilledDomain)
      // Reset internal states
      setStep('form')
      setTermLines([])
      setTermProgress(0)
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

  if (!isOpen) return null

  // Build the Tally Embed URL with custom styles and dynamic parameters
  const TALLY_FORM_ID = 'Y5JNlW'
  const query = new URLSearchParams()
  query.set('transparentBackground', '1')
  query.set('dynamicHeight', '1')
  if (email) {
    query.set('email', email)
    query.set('Work Email', email)
  }
  if (domain) {
    query.set('domain', domain)
    query.set('Domain Node', domain)
  }
  const tallyUrl = `https://tally.so/embed/${TALLY_FORM_ID}?${query.toString()}`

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
                <div className={styles.modalEyebrow}>» ECHELON INITIALIZATION SEQUENCE «</div>
                <h3 className={styles.modalTitle}>Request Vetting Briefing</h3>
                <p className={styles.modalSub}>
                  Strata operates under strict exclusive bandwidth. Complete our corporate vetting sequence to secure engine allocation.
                </p>
              </div>

              {/* Tally Iframe Embed */}
              <div style={{ position: 'relative', minHeight: '400px', width: '100%', marginTop: '16px' }}>
                <iframe
                  src={tallyUrl}
                  width="100%"
                  height="450"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  title="Echelon Waitlist"
                  style={{ border: 'none', background: 'transparent' }}
                />
              </div>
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
                <div className={styles.modalEyebrow} style={{ color: 'var(--accent)' }}>» PORTAL SECURED & MAPPED «</div>
                <h3 className={styles.modalTitle}>Initialization Complete</h3>
                <p className={styles.modalSub}>
                  Your corporate node has been successfully mapped to the Echelon sequence list.
                </p>
              </div>

              <div className={styles.successReport}>
                <div className={styles.successReportHeader}>
                  <div className={styles.successReportBadge}>DIAGNOSTIC SYNTHESIS REPORT</div>
                </div>
                <div className={styles.successReportBody}>
                  <div className={styles.successMetaGrid}>
                    <div>
                      <span className={styles.successMetaLabel}>Identity:</span>
                      <span className={styles.successMetaVal}>{email || 'Registered Operator'}</span>
                    </div>
                    <div>
                      <span className={styles.successMetaLabel}>Target Node:</span>
                      <span className={styles.successMetaVal}>{domain.replace(/https?:\/\//, '').trim() || 'yourdomain.com'}</span>
                    </div>
                    <div>
                      <span className={styles.successMetaLabel}>Vetting Level:</span>
                      <span className={styles.successMetaVal} style={{ color: vetting === 'autonomous' ? 'var(--accent)' : 'var(--red)' }}>
                        {vetting === 'autonomous' ? 'ECHELON GRADE (Approved)' : 'DISQUALIFIED PROFILE'}
                      </span>
                    </div>
                  </div>

                  <div className={styles.successReportDivider} />

                  <p className={styles.successReportText}>
                    We have completed a preliminary semantic audit of <strong>{domain.replace(/https?:\/\//, '').trim() || 'your domain'}</strong>. Our engine has mapped the local competitive grid and identified <strong>14 critical information gaps</strong> inside your niche.
                  </p>
                  
                  <p className={styles.successReportText}>
                    You are currently losing major snippet authority and search engine citation prominence to sector competitors.
                  </p>

                  <div className={styles.successReportAlert}>
                    <strong>QUEUE PLACEMENT SECURED:</strong> A solutions operator will transmit your full diagnostic report and semantic gap matrix to <strong>{email || 'your corporate address'}</strong> within 24 hours. Keep your communications channel secure.
                  </div>
                </div>
              </div>

              <button onClick={onClose} className={styles.modalBtn} style={{ marginTop: 24 }}>
                Acknowledge & Seal Handshake
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

