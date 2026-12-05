'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import styles from './FloatingGlobeCta.module.css'

interface FloatingGlobeCtaProps {
  eyebrow?: string
  title: string | React.ReactNode
  description: string | React.ReactNode
  bullets?: Array<{ label: string; text: string }>
  primaryText: string
  primaryHref?: string
  onPrimaryClick?: () => void
  secondaryText?: string
  secondaryHref?: string
  onSecondaryClick?: () => void
  dataBadge?: string
  className?: string
}

function buildTargetHref(base: string, emailValue: string): string {
  const trimmed = emailValue.trim()
  if (!trimmed) return base
  const [pathPart, hashPart] = base.split('#')
  const normalizedPath = pathPart || '/'
  const separator = normalizedPath.includes('?') ? '&' : '?'
  const withQuery = `${normalizedPath}${separator}email=${encodeURIComponent(trimmed)}`
  return hashPart ? `${withQuery}#${hashPart}` : withQuery
}

export default function FloatingGlobeCta({
  eyebrow,
  title,
  description,
  bullets,
  primaryText,
  primaryHref,
  onPrimaryClick,
  secondaryText,
  secondaryHref,
  onSecondaryClick,
  dataBadge,
  className,
}: FloatingGlobeCtaProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const resolvedPrimaryHref = primaryHref ? buildTargetHref(primaryHref, email) : undefined

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onPrimaryClick) {
      onPrimaryClick()
    } else if (resolvedPrimaryHref) {
      const [pathPart, hashPart] = resolvedPrimaryHref.split('#')
      const normalizedPath = pathPart.split('?')[0] || '/'
      if (typeof window !== 'undefined' && window.location.pathname === normalizedPath && hashPart) {
        window.history.pushState(null, '', resolvedPrimaryHref)
        if (email.trim()) {
          window.dispatchEvent(new CustomEvent('strata:prefill-email', { detail: email.trim() }))
        }
        const targetEl = document.getElementById(hashPart)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' })
        }
      } else {
        window.location.href = resolvedPrimaryHref
      }
    }
    setSubmitted(true)
  }

  return (
    <section className={`${styles.ctaSectionWrap} ${className || ''}`}>
      <div className={styles.ctaOuterContainer}>
        <div className={styles.ctaCard}>
          {/* Subtle interior glow */}
          <div className={styles.glowRadial} />

          {/* Left Column: Copy & Actions */}
          <div className={styles.copyCol}>
            {eyebrow && <div className={styles.eyebrowBadge}>{eyebrow}</div>}
            
            <h2 className={styles.headline}>{title}</h2>

            <div className={styles.subtext}>
              {typeof description === 'string' ? <p style={{ margin: 0 }}>{description}</p> : description}
            </div>

            {bullets && bullets.length > 0 && (
              <ul className={styles.bulletsList}>
                {bullets.map((b, idx) => (
                  <li key={idx} className={styles.bulletItem}>
                    <span className={styles.bulletCheck} aria-hidden="true">✓</span>
                    <span>
                      <strong className={styles.bulletLabel}>{b.label}:</strong> {b.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {dataBadge && (
              <div className={styles.dataBadge}>
                <span className={styles.pulseDot} />
                <span>{dataBadge}</span>
              </div>
            )}
          </div>

          {/* Right Column: Stacked Pill Form matching Nextgen Template */}
          <div className={styles.actionCol}>
            <form onSubmit={handleSubmit} className={styles.pillStack}>
              {/* Top Pill: Rounded input with mail icon */}
              <div className={styles.inputPill}>
                <svg
                  className={styles.mailIcon}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email here"
                  className={styles.inputField}
                  aria-label="Enter your email"
                />
              </div>

              {/* Action Pill: Rounded button */}
              {resolvedPrimaryHref && !onPrimaryClick ? (
                <Link
                  href={resolvedPrimaryHref}
                  onClick={(e) => {
                    if (email.trim()) {
                      e.preventDefault()
                      handleSubmit(e as unknown as React.FormEvent)
                    }
                  }}
                  className={styles.primaryPillBtn}
                >
                  {submitted ? 'Request Received ✓' : primaryText}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={onPrimaryClick || handleSubmit}
                  className={styles.primaryPillBtn}
                >
                  {submitted ? 'Request Received ✓' : primaryText}
                </button>
              )}

              {/* Secondary Pill Link */}
              {secondaryText && (
                secondaryHref ? (
                  <Link href={secondaryHref} className={styles.secondaryPillBtn}>
                    {secondaryText}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={onSecondaryClick}
                    className={styles.secondaryPillBtn}
                  >
                    {secondaryText}
                  </button>
                )
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
