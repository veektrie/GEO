'use client'

import { useState } from 'react'
import styles from '@/app/(public)/insights/insights.module.css'

interface NewsletterStripProps {
  compact?: boolean
}

export default function NewsletterStrip({ compact = false }: NewsletterStripProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
        setErrorMsg(data.error || 'Something went wrong. Try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again.')
    }
  }

  return (
    <div className={styles.newsletterStrip}>
      <div className={styles.newsletterLeft}>
        <div className={styles.newsletterLabel}>Signal Delivery · Weekly</div>
        <div className={styles.newsletterTitle}>
          {compact ? 'Receive the Signal.' : 'Authority Intelligence, Delivered.'}
        </div>
        <p className={styles.newsletterSub}>
          {compact
            ? 'One dispatch per week. No noise.'
            : 'Competitive intelligence, content strategy, and AEO research. No filler. One dispatch each week.'}
        </p>
      </div>

      {status === 'success' ? (
        <div className={styles.newsletterSuccess}>✦ SIGNAL CONFIRMED. WELCOME TO THE FEED.</div>
      ) : (
        <form className={styles.newsletterForm} onSubmit={handleSubmit}>
          <input
            type="email"
            className={styles.newsletterInput}
            placeholder="corporate@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Email address for newsletter"
            id="newsletter-email-input"
          />
          <button
            type="submit"
            className={styles.newsletterSubmit}
            disabled={status === 'loading'}
            id="newsletter-submit-btn"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe ↗'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p style={{ fontSize: 12, color: 'var(--red)', marginTop: 8, fontFamily: 'var(--font-mono)' }}>
          {errorMsg}
        </p>
      )}
    </div>
  )
}
