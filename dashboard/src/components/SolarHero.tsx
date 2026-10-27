'use client'

import React from 'react'
import { motion } from 'framer-motion'
import styles from './SolarHero.module.css'
import SystemArchitectureDiagram from './SystemArchitectureDiagram'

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
    eyebrow: 'GTM ENGINEERING & AUTONOMOUS REVENUE ARCHITECTURE • FOR FINTECH, PAYMENTS & B2B AI',
    h1: 'Turn Your Fragmented Sales Stack Into a Predictable Revenue Engine.',
    h2: 'Most B2B tech companies don’t have a lead problem—they have a systems problem. We audit your pipeline leaks, sharpen your category positioning, and hardwire your CRM, outbound, and AI search engine into one automated system that scales ARR without adding headcount.',
    primaryCtaLabel: 'Book Your 24-Hour GTM Diagnostic →',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'See How the Engine Works ↓',
    secondaryCtaAnchor: '#aeo-engine',
    deRiskingMicrocopy: [
      '✓ Written teardown in 1 business day',
      '✓ Led by Principal Architects',
      '✓ 100% System Ownership Handoff',
    ],
  },
  pain: {
    eyebrow: 'STOP RENTING CAMPAIGNS. BUILD YOUR REVENUE SYSTEM.',
    h1: 'More Marketing Activity Won’t Fix a Broken Revenue System.',
    h2: 'Pouring budget into agencies, outbound reps, and disconnected tools only creates expensive noise when your underlying funnel is leaking. Strata steps in to re-engineer your positioning, automate your RevOps workflows, and deploy autonomous inbound capture—so you own the growth machine forever.',
    primaryCtaLabel: 'Audit My Revenue Architecture →',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'Compare Us vs. Traditional Agencies ↓',
    secondaryCtaAnchor: '#structural-contrast',
    deRiskingMicrocopy: [
      '✓ 100% system ownership handoff',
      '✓ Built for Fintech, Payments & B2B AI',
    ],
  },
  roi: {
    eyebrow: 'FOR FINTECH, PAYMENTS & B2B INFRASTRUCTURE LEADERS',
    h1: 'Unlock 3.4x Pipeline Velocity in 60 Days—Without Hiring a Single New Rep.',
    h2: 'We replace bloated agency retainers with high-precision GTM engineering. From CRM deal-stage logic and automated outbound to autonomous AI search authority, we build and hand over the exact commercial infrastructure your team needs to scale ARR predictably.',
    primaryCtaLabel: 'Claim Your Forensic GTM Audit →',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'Explore Client Proof & Metrics ↓',
    secondaryCtaAnchor: '#proof-metrics',
    deRiskingMicrocopy: [
      '✓ Clarity in Weeks 1–3',
      '✓ Full RevOps & Playbook Transfer',
    ],
  },
  contrarian: {
    eyebrow: 'AUTONOMOUS INBOUND MEETS ENGINEERED OUTBOUND',
    h1: 'The First GTM Practice Powered by an Autonomous AI Authority Engine.',
    h2: 'Why hire separate teams for positioning, SEO/AEO, and RevOps? Our principal architects build your CRM and outbound infrastructure while our proprietary software engine runs 24/7—scanning competitors and publishing fact-verified content that makes your brand the #1 answer on Google and AI search.',
    primaryCtaLabel: 'Commission a System Review →',
    primaryCtaAction: '#diagnostic-form',
    secondaryCtaLabel: 'Inspect the AEO Software Engine →',
    secondaryCtaAnchor: '#aeo-engine',
    deRiskingMicrocopy: [
      '✓ Integrates natively with HubSpot, Salesforce, Clay, Next.js & Webflow',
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

  const handleSecondaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const targetId = content.secondaryCtaAnchor.replace('#', '')
    // Fallback if target anchor is pipeline instead of aeo-engine
    const el =
      document.getElementById(targetId) ||
      (targetId === 'aeo-engine' ? document.getElementById('pipeline') : null) ||
      (targetId === 'structural-contrast' ? document.getElementById('paradigm') : null)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      window.history.pushState(null, '', `#${el.id}`)
    } else {
      window.location.hash = `#${targetId}`
    }
  }

  return (
    <section className={styles.heroSection} id="hero" aria-label="Strata GTM Engineering Services Hero">
      {/* ── Background Subtle Ambient Grid & Radial Glow ── */}
      <div className={styles.bgAmbientWrapper} aria-hidden="true">
        <div className={styles.bgGridLines} />
        <div className={styles.bgRadialGlow} />
        <div className={styles.bgBottomFade} />
      </div>

      <div className={styles.container}>
        {/* ── Two-Column Desktop Grid (7-col copy, 5-col schematic) ── */}
        <div className={styles.heroGrid}>
          {/* ── Left Column: Copy & Action Cluster ── */}
          <div className={styles.copyColumn}>
            {/* 1. Eyebrow Badge */}
            <motion.div
              className={styles.eyebrowBadge}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.eyebrowPulse} />
              <span className={styles.eyebrowText}>{content.eyebrow}</span>
            </motion.div>

            {/* 2. Main H1 Headline */}
            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {content.h1}
            </motion.h1>

            {/* 3. Subheadline H2 */}
            <motion.h2
              className={styles.subtitle}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {content.h2}
            </motion.h2>

            {/* 4. CTA Cluster */}
            <motion.div
              className={styles.ctaCluster}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={content.primaryCtaAction}
                onClick={handlePrimaryClick}
                className={styles.primaryCta}
                id="cta-hero-primary-diagnostic-btn"
              >
                <span>{content.primaryCtaLabel}</span>
              </a>

              <a
                href={content.secondaryCtaAnchor}
                onClick={handleSecondaryClick}
                className={styles.secondaryCta}
                id="cta-hero-secondary-engine-btn"
              >
                <span>{content.secondaryCtaLabel}</span>
              </a>
            </motion.div>

            {/* 5. De-risking Microcopy Bar */}
            <motion.div
              className={styles.deRiskingBar}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {content.deRiskingMicrocopy.map((item, idx) => (
                <div key={idx} className={styles.deRiskingItem}>
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right Column: Interactive System Architecture Schematic ── */}
          <motion.div
            className={styles.visualColumn}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <SystemArchitectureDiagram />
          </motion.div>
        </div>

        {/* ── Bottom-of-Hero Integration Strip ── */}
        <motion.div
          className={styles.integrationStrip}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.integrationLabel}>
            <span className={styles.integrationPip} />
            <span>We engineer connected growth stacks across your existing infrastructure:</span>
          </div>

          <div className={styles.logosGrid}>
            {/* HubSpot */}
            <div className={styles.logoItem} title="HubSpot CRM & RevOps">
              <span className={`${styles.logoIcon} ${styles.hubspotColor}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.8 7.3c-.8 0-1.5.5-1.8 1.2l-3.3-1.9v-2c.6-.3 1.1-.9 1.1-1.6 0-1-.8-1.8-1.8-1.8s-1.8.8-1.8 1.8c0 .7.5 1.3 1.1 1.6v2l-3.3 1.9c-.3-.7-1-1.2-1.8-1.2-1.2 0-2.1.9-2.1 2.1s.9 2.1 2.1 2.1c.8 0 1.5-.5 1.8-1.2l3.3 1.9v4.2c-.6.3-1.1.9-1.1 1.6 0 1 .8 1.8 1.8 1.8s1.8-.8 1.8-1.8c0-.7-.5-1.3-1.1-1.6v-4.2l3.3-1.9c.3.7 1 1.2 1.8 1.2 1.2 0 2.1-.9 2.1-2.1s-.9-2.1-2.1-2.1z" />
                </svg>
              </span>
              <span>HubSpot</span>
            </div>

            {/* Salesforce */}
            <div className={styles.logoItem} title="Salesforce CRM">
              <span className={`${styles.logoIcon} ${styles.salesforceColor}`}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.6.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
                </svg>
              </span>
              <span>Salesforce</span>
            </div>

            {/* Clay */}
            <div className={styles.logoItem} title="Clay Data Enrichment">
              <span className={`${styles.logoIcon} ${styles.clayColor}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15 9H9L12 2Z" />
                  <path d="M6 11H18L12 22L6 11Z" />
                </svg>
              </span>
              <span>Apollo</span>
            </div>

            {/* Stripe */}
            <div className={styles.logoItem} title="Stripe Billing & Ledger">
              <span className={`${styles.logoIcon} ${styles.stripeColor}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.97 16.035.5 12.875.5c-6.222 0-10.428 3.254-10.428 8.687 0 4.192 2.932 6.301 7.42 7.95 2.502.93 3.376 1.558 3.376 2.535 0 .978-.85 1.47-2.316 1.47-2.28 0-5.111-1.074-7.065-2.19l-.916 5.568c2.102 1.05 4.969 1.58 7.982 1.58 6.544 0 10.686-3.114 10.686-8.775 0-4.307-2.827-6.368-7.638-8.17z" />
                </svg>
              </span>
              <span>Stripe</span>
            </div>

            {/* Webflow */}
            <div className={styles.logoItem} title="Webflow Commercial Sites">
              <span className={`${styles.logoIcon} ${styles.webflowColor}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.4 6.6c-1.3 0-2.4.6-3.1 1.6-.7-1-1.8-1.6-3.1-1.6-1.5 0-2.8.9-3.4 2.2L6 17.4h2.7l1.2-4.5c.3-1.1 1.1-1.9 2.2-1.9 1 0 1.8.7 2.1 1.7l1.2 4.7h2.7l1.2-4.5c.3-1.1 1.1-1.9 2.2-1.9 1.1 0 1.9.8 2.1 1.9l1.1 4.5h2.7L22 9c-.6-1.4-2.1-2.4-4.6-2.4z" />
                </svg>
              </span>
              <span>Webflow</span>
            </div>

            {/* Next.js */}
            <div className={styles.logoItem} title="Next.js Enterprise Stack">
              <span className={`${styles.logoIcon} ${styles.nextjsColor}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm3.8 14.6l-6.3-8.3h1.8l5.4 7.2v-7.2h1.5v9.3h-1.4l-1-1z" />
                </svg>
              </span>
              <span>Next.js</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
