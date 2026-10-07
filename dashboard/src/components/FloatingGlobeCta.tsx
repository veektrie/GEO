'use client'

import React from 'react'
import Link from 'next/link'
import GlobeNetworkGraphic from './GlobeNetworkGraphic'
import styles from './FloatingGlobeCta.module.css'

interface FloatingGlobeCtaProps {
  eyebrow?: string
  title: string | React.ReactNode
  description: string
  primaryText: string
  primaryHref?: string
  onPrimaryClick?: () => void
  secondaryText?: string
  secondaryHref?: string
  onSecondaryClick?: () => void
  dataBadge?: string
  className?: string
}

export default function FloatingGlobeCta({
  eyebrow,
  title,
  description,
  primaryText,
  primaryHref,
  onPrimaryClick,
  secondaryText,
  secondaryHref,
  onSecondaryClick,
  dataBadge,
  className,
}: FloatingGlobeCtaProps) {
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

            <p className={styles.subtext}>{description}</p>

            {dataBadge && (
              <div className={styles.dataBadge}>
                <span className={styles.pulseDot} />
                <span>{dataBadge}</span>
              </div>
            )}

            <div className={styles.actionRow}>
              {primaryHref ? (
                <Link href={primaryHref} className={styles.primaryPillBtn}>
                  {primaryText}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={onPrimaryClick}
                  className={styles.primaryPillBtn}
                >
                  {primaryText}
                </button>
              )}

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
            </div>
          </div>

          {/* Right Column: Telemetry Globe */}
          <div className={styles.globeCol}>
            <GlobeNetworkGraphic className={styles.globeGraphic} />
          </div>
        </div>
      </div>
    </section>
  )
}
