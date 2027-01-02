'use client'

import React from 'react'
import Link from 'next/link'
import styles from './SolarHero.module.css'
import { HERO_BG, HERO_BRUSH, STACK_LOGOS } from './heroAssets'

export type HeroVariant = 'clarity' | 'pain' | 'roi' | 'contrarian'

export interface SolarHeroProps {
  variant?: HeroVariant
  onOpenDiagnostic?: () => void
  onOpenWaitlist?: () => void
}

// Hero variant B, strata terraces, approved by Victory 20 December 2026.
// Centered copy over dark layered strata with a lime signal pathway.
// Stack logo carousel in the proof band, ranking once under it. No label above the carousel.
// Sub-line sits on the approved white brush splash, not a square box.
export default function SolarHero({ onOpenDiagnostic }: SolarHeroProps) {
  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onOpenDiagnostic) {
      e.preventDefault()
      onOpenDiagnostic()
    }
  }

  return (
    <>
      <section className={styles.hero} id="hero" aria-label="Strata GTM engineering">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.bg} src={HERO_BG} alt="" aria-hidden="true" fetchPriority="high" decoding="async" />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.copy}>
          <div className={styles.rule} aria-hidden="true" />
          <h1 className={styles.title}>
            Signal-based outbound,
            <br />
            engineered to <em>pipeline.</em>
          </h1>
          <div className={styles.subWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.brush}
              src={HERO_BRUSH}
              alt=""
              aria-hidden="true"
            />
            <p className={styles.sub}>
              For <strong>B2B SaaS, fintech and payments</strong> teams past
              product-market fit. We build the targeting, enrichment, sending
              and CRM system in your accounts. You keep the keys.
            </p>
          </div>
          <div className={styles.actions}>
            <a
              href="/#diagnostic-form"
              onClick={handlePrimaryClick}
              className={styles.cta}
              id="cta-hero-gtm-diagnostic-btn"
            >
              Request a GTM teardown
            </a>
            <Link href="/teardowns" className={styles.secondary}>
              See 150+ teardowns
            </Link>
          </div>
        </div>
      </section>

      <section
        className={styles.proof}
        aria-label="Tools we build in: Clay, Apollo, LinkedIn Sales Navigator, Smartlead, Instantly, HubSpot, Salesforce, n8n, Zapier, GA4, Microsoft Clarity"
      >
        <div className={styles.carousel}>
          <div className={styles.track}>
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className={styles.logoRow}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {STACK_LOGOS.map((logo) => (
                  <span key={`${copy}-${logo.name}`} className={styles.logoItem}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logo.src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                    {logo.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className={styles.ranking}>
          Our lead GTM engineer ranked in the <strong>top 4%</strong> of 3,392 GTM
          engineers assessed: #137 overall, Grade A, LFGTME Rolodex.
        </p>
      </section>
    </>
  )
}
