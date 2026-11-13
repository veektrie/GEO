import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Engagement Models: How We Work Together | Strata GTM Engineering',
  description:
    'Strata operates through three models: project-based builds, fractional GTM engineers, and embedded revenue leads. We align our structure to the specific stage and speed of your company.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/engagement-models',
  },
  openGraph: {
    title: 'Engagement Models: How We Work Together | Strata GTM Engineering',
    description:
      'We do not offer one-size-fits-all consulting retainers. We build the commercial infrastructure, lead the team, or embed a revenue lead to execute the motion.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Engagement Models' }],
  },
  twitter: {
    title: 'Engagement Models | Strata',
    description: 'Project-based builds, fractional GTM engineers, or embedded revenue leads. We align to your stage.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Engagement Models: How We Work Together',
  serviceType: 'B2B Consulting Engagement Models',
  description:
    'The three operational models for engaging Strata: project-based builds, fractional GTM engineers, and embedded revenue leads.',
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
    title: 'Project-Based Build',
    desc: 'Defined, bounded engagements focused on a specific systemic failure: a positioning rebuild, a pricing overhaul, or a CRM architecture sprint. We deliver the infrastructure, train your team, and exit.',
  },
  {
    num: '02',
    title: 'Fractional GTM Engineer',
    desc: 'A Strata partner steps in as your fractional GTM engineer. We take accountability for the pipeline, run the weekly operating rhythm, and lead systems architecture with direct execution, not advice alone.',
  },
  {
    num: '03',
    title: 'Embedded Revenue Lead',
    desc: 'For founders who need full-time commercial infrastructure placement. We embed inside your team to build the commercial infrastructure, run the motion, help hire permanent operators, and transfer the system.',
  },
]

const MODEL_COMPARISON = [
  { dimension: 'Duration', sprint: '8–13 weeks', fractional: 'Monthly retainer', embedded: '6–12 months' },
  { dimension: 'Focus', sprint: 'Specific system rebuild (positioning, pricing, CRM)', fractional: 'Systems leadership, weekly cadence, and pipeline management', embedded: 'Full commercial infrastructure, execution, and hiring transfer' },
  { dimension: 'Best for', sprint: 'Companies with internal operators wanting architecture built & transferred', fractional: 'Companies needing hands-on systems leadership without a full-time hire', embedded: 'Funded teams entering new markets or rebuilding the function' },
  { dimension: 'Outcome', sprint: 'A built system handed over with operational training', fractional: 'Predictable pipeline velocity and sustained systems ownership', embedded: 'Accelerated revenue, permanent operator hiring, and complete transfer' },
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
            We Align Our Structure to Your Stage.
          </h1>
          <p className={styles.heroSubtext}>
            We do not sell generic consulting retainers where junior analysts bill hours to write slide decks. We engineer systems. Depending on your current capability, we either build the infrastructure and hand it over, lead your existing team through a transition, or embed our own team to run the motion for you.
          </p>
          <div className={styles.heroBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
              Start with a Diagnostic
            </a>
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
                Strata operates differently. Every engagement is tied to a specific commercial outcome. We build the architecture, we write the playbooks, and we configure the CRM. If you have the team to execute, we hand it over. If you do not, we run it. We only sell the level of engagement required to move the revenue number.
              </p>
            </div>
          </div>

          {/* ── THE MODELS ── */}
          <div className={styles.chapter} id="the-models">
            <h2 className={styles.chapterTitle}>Three Ways to Engage</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Every model begins with the same step: the Diagnostic Audit. We do not prescribe an engagement structure until we have read the data and identified exactly where the system is failing.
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
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Project-Based Build</div>
                <div className={styles.dataTableHeaderCell}>Fractional GTM Engineer</div>
                <div className={styles.dataTableHeaderCell}>Embedded Revenue Lead</div>
              </div>
              {MODEL_COMPARISON.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.sprint}</div>
                  <div className={styles.dataTableCell}>{row.fractional}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.embedded}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── HOW TO DECIDE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>How to Choose the Right Model</h2>
            <div className={styles.prose}>
              <p>
                You do not need to guess which model fits your company before speaking to us. The Diagnostic Audit (Weeks 1–3) exists specifically to answer this question. By reading your pipeline data, evaluating your current team&apos;s capabilities, and measuring the complexity of your sales motion, the diagnostic produces a clear recommendation on whether you need a system sprint, leadership coverage, or full execution.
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
            Every Engagement Begins Here.
          </h2>
          <p className={styles.ctaSubtext}>
            Regardless of which model you ultimately need, the first step is always the Diagnostic Audit. Three weeks to a complete commercial baseline.
          </p>
          <div className={styles.ctaBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary} id="cta-engagement-diagnostic">
              Book a GTM Diagnostic
            </a>
            <Link href="/services/gtm-engineering/diagnostic" className={styles.ctaBtnGhost}>
              What the diagnostic covers →
            </Link>
          </div>
        </div>

      </div>
    </>
  )
}
