'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import styles from './SolarHero.module.css'

export type HeroVariant = 'clarity' | 'pain' | 'roi' | 'contrarian'

export interface SolarHeroProps {
  variant?: HeroVariant
  onOpenDiagnostic?: () => void
  onOpenWaitlist?: () => void
}

interface HeroContent {
  eyebrow: string
  h1: string
  h2: string
  primaryCtaLabel: string
  primaryCtaAction: string
  secondaryCtaLabel: string
  secondaryCtaAnchor: string
  deRiskingMicrocopy: string[]
}

const HERO_VARIANTS: Record<HeroVariant, HeroContent> = {
  clarity: {
    eyebrow: 'GTM ENGINEER AT STRATA',
    h1: 'Signal-based outbound, engineered to pipeline.',
    h2: 'I build outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment waterfalls, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      'Victory Adugbo, GTM Engineer at Strata',
      'Clay. Apollo. HubSpot. Smartlead. Instantly.',
      'SPF, DKIM and DMARC. Python where the plumbing needs code.',
    ],
  },
  pain: {
    eyebrow: 'GTM ENGINEER AT STRATA',
    h1: 'The product works. The pipeline leaks.',
    h2: 'Wrong accounts, unverified data, weak sending infrastructure and replies that never reach the CRM. I fix the outbound system end to end, from targeting and signals to deliverability and HubSpot reporting.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      'Victory Adugbo, GTM Engineer at Strata',
      'Measured on qualified meetings and cost per qualified account',
    ],
  },
  roi: {
    eyebrow: 'GTM ENGINEER AT STRATA',
    h1: 'Signal-based outbound, engineered to pipeline.',
    h2: 'ICP and TAM, buying signals, verified enrichment, healthy sending domains and sequencers wired into HubSpot. Commercial systems, measured on pipeline created.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      'Victory Adugbo, GTM Engineer at Strata',
      'Clay. Apollo. HubSpot. Smartlead. Instantly.',
    ],
  },
  contrarian: {
    eyebrow: 'GTM ENGINEER AT STRATA',
    h1: 'Most GTM work is outbound. Run it like a system.',
    h2: 'Targeting, signals, enrichment waterfalls, deliverability, personalisation with a fact check, and RevOps wiring. One operator, end to end.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      'Victory Adugbo, GTM Engineer at Strata',
      'SPF, DKIM and DMARC. Python where the plumbing needs code.',
    ],
  },
}

export default function SolarHero({
  variant = 'clarity',
  onOpenDiagnostic,
  onOpenWaitlist,
}: SolarHeroProps) {
  const content = HERO_VARIANTS[variant] || HERO_VARIANTS.clarity

  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (onOpenDiagnostic) {
      onOpenDiagnostic()
      return
    }
    const targetId = content.primaryCtaAction.replace('#', '')
    const el = document.getElementById(targetId) || document.getElementById('executive-enquiry')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      window.history.pushState(null, '', `#${el.id}`)
    } else {
      window.location.hash = `#${targetId}`
    }
  }

  return (
    <section className={styles.heroSection} id="hero" aria-label="Strata GTM Engineering Services Hero">
      {/* ── 1. Full-Viewport Monumental Background Image ── */}
      <div className={styles.bgImageWrapper} aria-hidden="true">
        <Image
          src="/strata-monumental-hero.jpg"
          alt="Victory Adugbo, GTM Engineer at Strata"
          fill
          priority
          sizes="100vw"
          className={styles.bgImage}
        />
        {/* Sky gradient to guarantee crisp, high-visibility contrast */}
        <div className={styles.bgSkyOverlay} />
        {/* Soft bottom fade to seamlessly blend into the dark page background */}
        <div className={styles.bgBottomOverlay} />
      </div>

      {/* ── 2. Foreground Content Container ── */}
      <div className={styles.container}>
        {/* ── Main H1 Title ── */}
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {content.h1}
        </motion.h1>

        {/* ── H2 Subtitle ── */}
        <motion.h2
          className={styles.subtitle}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          {content.h2}
        </motion.h2>

        {/* ── CTA Button ── */}
        <motion.div
          className={styles.ctaWrapper}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href={content.primaryCtaAction}
            onClick={handlePrimaryClick}
            className={styles.ctaButton}
            id="cta-hero-gtm-diagnostic-btn"
          >
            <span>{content.primaryCtaLabel}</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 8H12.5M12.5 8L8 3.5M12.5 8L8 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </motion.div>

        {/* ── GTM & RevOps Stack Social Proof Strip ── */}
        <motion.div
          className={styles.trustedSection}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.logosGrid}>
            {/* HubSpot */}
            <div className={styles.logoItem} title="HubSpot CRM & RevOps">
              <span className={`${styles.logoIcon} ${styles.hubspotColor}`}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.8 7.3c-.8 0-1.5.5-1.8 1.2l-3.3-1.9v-2c.6-.3 1.1-.9 1.1-1.6 0-1-.8-1.8-1.8-1.8s-1.8.8-1.8 1.8c0 .7.5 1.3 1.1 1.6v2l-3.3 1.9c-.3-.7-1-1.2-1.8-1.2-1.2 0-2.1.9-2.1 2.1s.9 2.1 2.1 2.1c.8 0 1.5-.5 1.8-1.2l3.3 1.9v4.2c-.6.3-1.1.9-1.1 1.6 0 1 .8 1.8 1.8 1.8s1.8-.8 1.8-1.8c0-.7-.5-1.3-1.1-1.6v-4.2l3.3-1.9c.3.7 1 1.2 1.8 1.2 1.2 0 2.1-.9 2.1-2.1s-.9-2.1-2.1-2.1z" />
                </svg>
              </span>
              <span>HubSpot</span>
            </div>

            {/* Clay */}
            <div className={styles.logoItem} title="Clay Data Enrichment">
              <span className={`${styles.logoIcon} ${styles.clayColor}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="4" width="8" height="7" rx="1.5" />
                  <rect x="13" y="4" width="8" height="16" rx="1.5" />
                  <rect x="3" y="13" width="8" height="7" rx="1.5" />
                </svg>
              </span>
              <span>Clay</span>
            </div>

            {/* Apollo */}
            <div className={styles.logoItem} title="Apollo & Sales Intelligence">
              <span className={`${styles.logoIcon} ${styles.apolloColor}`}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15 9H9L12 2Z" />
                  <path d="M6 11H18L12 22L6 11Z" />
                </svg>
              </span>
              <span>Apollo</span>
            </div>

            {/* Stripe */}
            <div className={styles.logoItem} title="Smartlead Sending Infrastructure">
              <span className={`${styles.logoIcon} ${styles.stripeColor}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.97 16.035.5 12.875.5c-6.222 0-10.428 3.254-10.428 8.687 0 4.192 2.932 6.301 7.42 7.95 2.502.93 3.376 1.558 3.376 2.535 0 .978-.85 1.47-2.316 1.47-2.28 0-5.111-1.074-7.065-2.19l-.916 5.568c2.102 1.05 4.969 1.58 7.982 1.58 6.544 0 10.686-3.114 10.686-8.775 0-4.307-2.827-6.368-7.638-8.17z" />
                </svg>
              </span>
              <span>Smartlead</span>
            </div>

            {/* Webflow */}
            <div className={styles.logoItem} title="Instantly Sending Infrastructure">
              <span className={`${styles.logoIcon} ${styles.webflowColor}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.4 6.6c-1.3 0-2.4.6-3.1 1.6-.7-1-1.8-1.6-3.1-1.6-1.5 0-2.8.9-3.4 2.2L6 17.4h2.7l1.2-4.5c.3-1.1 1.1-1.9 2.2-1.9 1 0 1.8.7 2.1 1.7l1.2 4.7h2.7l1.2-4.5c.3-1.1 1.1-1.9 2.2-1.9 1.1 0 1.9.8 2.1 1.9l1.1 4.5h2.7L22 9c-.6-1.4-2.1-2.4-4.6-2.4z" />
                </svg>
              </span>
              <span>Instantly</span>
            </div>

            {/* Next.js */}
            <div className={styles.logoItem} title="Python Automation">
              <span className={`${styles.logoIcon} ${styles.nextjsColor}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm3.8 14.6l-6.3-8.3h1.8l5.4 7.2v-7.2h1.5v9.3h-1.4l-1-1z" />
                </svg>
              </span>
              <span>Python</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
