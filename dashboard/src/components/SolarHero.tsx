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
    eyebrow: 'GTM ENGINEERING · SEED TO SERIES B B2B SAAS, FINTECH & AI',
    h1: 'Signal-based outbound, engineered to pipeline.',
    h2: 'We build outbound systems for B2B SaaS, fintech and payments teams. Product works, pipeline leaks: we close the leak.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      '✓ Written teardown, leaks named plainly',
      '✓ Strata GTM engineering team',
      '✓ Full system ownership handoff',
    ],
  },
  pain: {
    eyebrow: 'STOP RENTING CAMPAIGNS. BUILD YOUR REVENUE SYSTEM.',
    h1: 'More Marketing Activity Won’t Fix a Broken Revenue System.',
    h2: 'We engineer the revenue system underneath outbound: targeting, verified data, deliverability and HubSpot wiring.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'Compare Strata vs. Traditional Agencies',
    secondaryCtaAnchor: '#structural-contrast',
    deRiskingMicrocopy: [
      '✓ Full system ownership handoff',
      '✓ Seed to Series B B2B SaaS, Fintech & AI',
    ],
  },
  roi: {
    eyebrow: 'SEED TO SERIES B B2B SAAS, FINTECH & PAYMENTS, AND AI',
    h1: 'Accelerate Pipeline Velocity with Zero Headcount Added.',
    h2: 'We replace open-ended retainers with defined GTM engineering engagements and full system handoff.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      '✓ Written teardown, leaks named plainly',
      '✓ Full RevOps and playbook transfer',
    ],
  },
  contrarian: {
    eyebrow: 'ENGINEERED OUTBOUND, MEASURED ON PIPELINE',
    h1: 'Outbound systems, built as infrastructure.',
    h2: 'We connect signals, enrichment, sending infrastructure and CRM into one outbound system.',
    primaryCtaLabel: 'Request a GTM teardown',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See how the system works',
    secondaryCtaAnchor: '#outbound-system',
    deRiskingMicrocopy: [
      '✓ HubSpot, Clay, Apollo, Smartlead and Instantly',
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
          alt="Strata Revenue Architecture and Monumental Arches Landscape"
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
          <div className={styles.marquee} role="img" aria-label="Tools we build with: Clay, Apollo, LinkedIn Sales Navigator, Smartlead, Instantly, HubSpot, Salesforce, n8n, Zapier, GA4, Microsoft Clarity">
            <div className={styles.marqueeTrack}>
            <div className={styles.logosGrid}>
              <div className={styles.logoItem}><span>Clay</span></div>
              <div className={styles.logoItem}><span>Apollo</span></div>
              <div className={styles.logoItem}><span>LinkedIn Sales Navigator</span></div>
              <div className={styles.logoItem}><span>Smartlead</span></div>
              <div className={styles.logoItem}><span>Instantly</span></div>
              <div className={styles.logoItem}><span>HubSpot</span></div>
              <div className={styles.logoItem}><span>Salesforce</span></div>
              <div className={styles.logoItem}><span>n8n</span></div>
              <div className={styles.logoItem}><span>Zapier</span></div>
              <div className={styles.logoItem}><span>GA4</span></div>
              <div className={styles.logoItem}><span>Microsoft Clarity</span></div>
            </div>
            <div className={styles.logosGrid} aria-hidden="true">
              <div className={styles.logoItem}><span>Clay</span></div>
              <div className={styles.logoItem}><span>Apollo</span></div>
              <div className={styles.logoItem}><span>LinkedIn Sales Navigator</span></div>
              <div className={styles.logoItem}><span>Smartlead</span></div>
              <div className={styles.logoItem}><span>Instantly</span></div>
              <div className={styles.logoItem}><span>HubSpot</span></div>
              <div className={styles.logoItem}><span>Salesforce</span></div>
              <div className={styles.logoItem}><span>n8n</span></div>
              <div className={styles.logoItem}><span>Zapier</span></div>
              <div className={styles.logoItem}><span>GA4</span></div>
              <div className={styles.logoItem}><span>Microsoft Clarity</span></div>
            </div>
            </div>
          </div>
          <p className={styles.rankProof}>
            Our GTM engineers ranked in the top 4% of 3,392 GTM engineers assessed: #137 overall, Grade A, LFGTME Rolodex.
          </p>
          </motion.div>
      </div>
    </section>
  )
}
