import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Engagement Models | How Strata Engagements Work | Strata GTM Engineering',
  description:
    'Every engagement enters through the 24-Hour GTM Teardown and Diagnostic Audit ($3,000), continuing into GTM Build ($15,000 starting, Recommended price, to be costed before publication) and Fractional GTM Engineer ($5,000 per month, Recommended price, to be costed before publication), with Launch Package (from $7,500, Recommended price, to be costed before publication) for pre-product founders.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/engagement-models',
  },
  openGraph: {
    title: 'Engagement Models | Strata GTM Engineering',
    description:
      'Five structured engagements in progression: 24-Hour GTM Teardown, Diagnostic Audit ($3,000), GTM Build, Fractional GTM Engineer, and Launch Package.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Engagement Models' }],
  },
  twitter: {
    title: 'Engagement Models | Strata',
    description: 'Zero Indefinite Retainers. Structured GTM Build and fixed three-month Fractional continuity.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Engagement Models: How Strata Engagements Work',
  serviceType: 'GTM Engineering Engagement Models',
  description:
    'The canonical engagement progression at Strata: 24-Hour GTM Teardown, Diagnostic Audit ($3,000), GTM Build (starting at $15,000, Recommended price, to be costed before publication), Fractional GTM Engineer ($5,000 per month, Recommended price, to be costed before publication), and Launch Package (from $7,500, Recommended price, to be costed before publication).',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  areaServed: 'Worldwide',
  isPartOf: {
    '@type': 'Service',
    name: 'GTM Engineering',
    url: 'https://aeostrata.com/services/gtm-engineering',
  },
}

// ── Static Data ───────────────────────────────────────────────────────────────

const MODELS = [
  {
    num: '01',
    title: 'Diagnostic Audit ($3,000)',
    desc: 'Two to three weeks. The paid entry point to all GTM work. Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage, delivering a prioritised friction ledger.',
  },
  {
    num: '02',
    title: 'GTM Build (Starting at $15,000)',
    desc: 'Recommended price, to be costed before publication (exact fixed fee quoted in the audit). Eight to thirteen weeks across Category Positioning, RevOps Automation, and Autonomous AEO. Handover of full operational ownership plus AEO deployment with ninety days of managed operation included.',
  },
  {
    num: '03',
    title: 'Fractional GTM Engineer ($5,000 per month)',
    desc: 'Recommended price, to be costed before publication. Fixed three-month term, renewable only by a new written agreement. Available only after a GTM Build as terminal continuity for a system Strata built.',
  },
]

const MODEL_COMPARISON = [
  { dimension: 'Price', audit: '$3,000', build: 'Starting at $15,000 (Recommended price, to be costed before publication; exact fixed fee quoted in the audit)', fractional: '$5,000 per month (Recommended price, to be costed before publication)' },
  { dimension: 'Duration', audit: 'Two to three weeks', build: 'Eight to thirteen weeks', fractional: 'Fixed three-month term, renewable only by a new written agreement' },
  { dimension: 'Focus', audit: 'Pipeline data, win and loss patterns, ICP fit, pricing, activation leakage', build: 'Category positioning, RevOps automation, autonomous AEO (90 days managed)', fractional: 'Terminal continuity and ongoing execution for a system Strata built' },
  { dimension: 'Eligibility', audit: 'Via 24-Hour GTM Teardown', build: 'Qualifying Diagnostic Audit graduates', fractional: 'Only after a GTM Build' },
  { dimension: 'Outcome', audit: 'Prioritised friction ledger', build: 'Full operational ownership handover plus Day 91 AEO asset ownership', fractional: 'Sustained system execution over a bounded three-month term' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function EngagementModelsPage() {
  return (
    <>
      <Script
        id="ld-engagement-models"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Engagement Models</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · ENGAGEMENT MODELS</div>
          <h1 className={styles.heroTitle}>
            Engagement Structure Aligned to Your Stage.
          </h1>
          <p className={styles.heroSubtext}>
            Every engagement begins with the 24-Hour GTM Teardown (one business day, no price stated), which routes either to the Diagnostic Audit ($3,000, two to three weeks) or, for pre-product founders, to the Launch Package (from $7,500, Recommended price, to be costed before publication, four to six weeks). There are no indefinite retainers or open-ended advisory contracts.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary}>
              Book Your 24-Hour GTM Teardown
            </Link>
            <Link href="#the-models" className={styles.ctaBtnGhost}>
              Compare the models ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── THE PROBLEM WITH RETAINERS ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Problem with Standard Consulting</h2>
            <div className={styles.prose}>
              <p>
                The standard agency model is built around the retainer: sell an ongoing block of hours, deliver "strategy" in the form of presentations, and leave the execution to the client. When the strategy fails to produce revenue, the agency blames the client&apos;s execution. When the execution fails, the client blames the agency&apos;s strategy.
              </p>
              <div className={styles.pullQuote}>
                <p>Strategy disconnected from execution is just a very expensive PDF.</p>
              </div>
              <p>
                Strata operates differently. Every engagement is tied to a specific commercial outcome. I build the architecture, I write the playbooks, and I configure the CRM. If you have the team to execute, I hand it over. If you need continuity after a GTM Build, I run it on a fixed three-month Fractional term. I only offer the engagement level required to move the revenue number.
              </p>
            </div>
          </div>

          {/* ── THE MODELS ── */}
          <div className={styles.chapter} id="the-models">
            <h2 className={styles.chapterTitle}>Structured GTM Progression</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Every GTM engagement enters through the 24-Hour GTM Teardown and progresses through the Diagnostic Audit ($3,000), GTM Build, and optional Fractional GTM Engineer continuity.
            </p>
            <div className={styles.coverGrid}>
              {MODELS.map((model) => (
                <div key={model.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{model.num}</div>
                  <div className={styles.coverCardTitle}>{model.title}</div>
                  <div className={styles.coverCardDesc}>{model.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── COMPARISON TABLE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Model Comparison Matrix</h2>
            <div
              className={styles.dataTable}
              style={{ marginTop: 24 }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1.2fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Diagnostic Audit</div>
                <div className={styles.dataTableHeaderCell}>GTM Build</div>
                <div className={styles.dataTableHeaderCell}>Fractional GTM Engineer</div>
              </div>
              {MODEL_COMPARISON.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1.2fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.audit}</div>
                  <div className={styles.dataTableCell}>{row.build}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.fractional}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── HOW TO DECIDE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>How to Choose the Right Model</h2>
            <div className={styles.prose}>
              <p>
                The Diagnostic Audit ($3,000, two to three weeks) reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage to produce a prioritised friction ledger and quote the exact fixed fee for a GTM Build. After Build handover, the Fractional GTM Engineer retainer ($5,000 per month, Recommended price, to be costed before publication) provides terminal continuity on a fixed three-month term, renewable only by a new written agreement. Pre-product founders route from the 24-Hour GTM Teardown into the Launch Package (from $7,500, Recommended price, to be costed before publication, four to six weeks, zero percent equity).
              </p>
            </div>
          </div>

          {/* ── BACK LINK ── */}
          <Link href="/services/gtm-engineering" className={styles.backLink}>
            ← Back to GTM Engineering
          </Link>

        </div>

        {/* ── FINAL CTA ── */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            Every Engagement Begins With the 24-Hour GTM Teardown.
          </h2>
          <p className={styles.ctaSubtext}>
            Submit your public site and brief via the teardown intake form. Under Decision Table rule (b), qualifying Seed to Series B teams enter the Diagnostic Audit ($3,000, two to three weeks).
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary} id="cta-engagement-diagnostic">
              Book Your 24-Hour GTM Teardown
            </Link>
            <Link href="/services/gtm-engineering/diagnostic" className={styles.ctaBtnGhost}>
              What the diagnostic covers →
            </Link>
          </div>
        </div>

      </div>
    </>
  )
}
