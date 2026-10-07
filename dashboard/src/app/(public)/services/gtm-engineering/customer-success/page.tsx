import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Customer Success & Expansion Engineering | Strata GTM Engineering',
  description:
    'Revenue is not won when the contract is signed; it is won when the account expands. Strata engineers the post-sale systems that drive activation, structural retention, and programmatic upsell.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/customer-success',
  },
  openGraph: {
    title: 'Customer Success & Expansion Engineering | Strata GTM Engineering',
    description:
      'Churn is a symptom of an activation failure. We build the post-sale systems that lock in usage and trigger programmatic expansion.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Customer Success & Expansion Engineering' }],
  },
  twitter: {
    title: 'Customer Success & Expansion Engineering | Strata',
    description: 'Revenue is won when the account expands, not just when it signs.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Customer Success & Expansion Engineering',
  serviceType: 'Customer Success and Expansion Strategy',
  description:
    'Design and implementation of post-sale revenue systems: activation gap mapping, structural retention design, QBR playbooks, and programmatic expansion triggers.',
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

const SUCCESS_DIMENSIONS = [
  {
    num: '01',
    title: 'The Activation Gap',
    desc: 'The distance between a signed contract and a fully integrated, habitual user. We map this gap and design the specific onboarding sequence required to bridge it. Accounts that do not activate in the first 45 days rarely renew.',
  },
  {
    num: '02',
    title: 'Structural Retention',
    desc: 'Retention driven by product integration and operational reliance, not relationship management. We identify the "sticky" features and build the CS playbooks required to ensure every account adopts them.',
  },
  {
    num: '03',
    title: 'Programmatic Expansion',
    desc: 'Upsell should not be a surprise. It should be triggered by specific usage thresholds or business milestones. We define the triggers and write the expansion playbooks that make revenue growth mathematical.',
  },
  {
    num: '04',
    title: 'Health Scoring & Churn Prediction',
    desc: 'Objective, data-driven health scores based on usage depth, login frequency, and feature adoption. Not subjective "green/yellow/red" statuses based on how much the CS rep likes the client.',
  },
]

const DELIVERABLES = [
  {
    icon: '◆',
    title: 'Activation Playbook',
    desc: 'The step-by-step process for onboarding a new account, including the specific milestones that define "activation" and the timeline required to hit them.',
  },
  {
    icon: '◎',
    title: 'Expansion Trigger Map',
    desc: 'The defined signals that indicate an account is ready for an upsell or cross-sell, accompanied by the email templates and call scripts to execute the motion.',
  },
  {
    icon: '◈',
    title: 'Executive Business Review (EBR) Deck',
    desc: 'A standardised presentation format for quarterly reviews. Focuses on ROI delivered, not features released. Built to secure renewal and frame expansion.',
  },
  {
    icon: '▣',
    title: 'Automated Health Score Setup',
    desc: 'Configuration in your CRM or CS platform to automatically score account health based on objective telemetry, triggering early-warning alerts before an account decides to churn.',
  },
]

const CONTRAST_ROWS = [
  { dimension: 'Role of CS', reactive: 'Support and relationship management', strata: 'Revenue generation and retention engineering' },
  { dimension: 'Onboarding focus', reactive: 'Feature training', strata: 'Time-to-first-value (TTFV)' },
  { dimension: 'Upsell motion', reactive: 'Asking for more money at renewal time', strata: 'Triggered by specific usage milestones mid-cycle' },
  { dimension: 'Health metric', reactive: 'CSM sentiment ("Client is happy")', strata: 'Telemetry ("Client has adopted 3 core features")' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CustomerSuccessPage() {
  return (
    <>
      <Script
        id="ld-cs"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Customer Success & Expansion</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · CUSTOMER SUCCESS & EXPANSION</div>
          <h1 className={styles.heroTitle}>
            Revenue Is Won When the Account Expands.
          </h1>
          <p className={styles.heroSubtext}>
            Companies treat churn as a failure of the product. It is usually a failure of the onboarding process. Strata engineers the post-sale systems that drive rapid activation, structural retention, and programmatic upsell, turning a leaky bucket into a compounding revenue engine.
          </p>
          <div className={styles.heroBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
              Start with a Diagnostic
            </a>
            <Link href="#the-framework" className={styles.ctaBtnGhost}>
              See the framework ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>1</div>
              <div className={styles.statStripLabel}>Clear definition of "activation" established</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4</div>
              <div className={styles.statStripLabel}>Expansion triggers mapped and operationalised</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>100%</div>
              <div className={styles.statStripLabel}>Objective health scoring. No subjective statuses.</div>
            </div>
          </div>

          {/* ── THE PROBLEM ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Relationship Management Trap</h2>
            <div className={styles.prose}>
              <p>
                Many B2B companies view Customer Success as a glorified support function. The CSM is tasked with keeping the client "happy" through regular check-ins, dinners, and reactive troubleshooting. This works until the economic climate tightens. When budgets are cut, companies do not renew software because they like the CSM. They renew because the software is structurally embedded in their operations.
              </p>
              <div className={styles.pullQuote}>
                <p>Retention is an engineering problem, not a relationship problem.</p>
              </div>
              <p>
                Strata rebuilds Customer Success as a commercial function. We replace subjective relationship management with objective telemetry. We define the specific actions a user must take to realize value, and we build the playbooks that ensure those actions happen.
              </p>
            </div>
          </div>

          {/* ── THE FRAMEWORK ── */}
          <div className={styles.chapter} id="the-framework">
            <h2 className={styles.chapterTitle}>The Expansion Engineering Framework</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Post-sale revenue requires a system just as rigorous as pre-sale acquisition. We build across four dimensions.
            </p>
            <div className={styles.coverGrid}>
              {SUCCESS_DIMENSIONS.map((dim) => (
                <div key={dim.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{dim.num}</div>
                  <div className={styles.coverCardTitle}>{dim.title}</div>
                  <div className={styles.coverCardDesc}>{dim.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── REACTIVE VS STRATA ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Reactive CS vs. Engineered Expansion</h2>
            <div
              className={styles.dataTable}
              style={{ marginTop: 24 }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Reactive CS</div>
                <div className={styles.dataTableHeaderCell}>Engineered Expansion</div>
              </div>
              {CONTRAST_ROWS.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.reactive}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.strata}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── DELIVERABLES ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What the Engagement Delivers</h2>
            <div className={styles.prose}>
              <p>
                We do not just advise. We build the assets the CS team uses every day to drive adoption and revenue.
              </p>
            </div>
            <div className={styles.deliverableList}>
              {DELIVERABLES.map((item) => (
                <div key={item.title} className={styles.deliverableItem}>
                  <div className={styles.deliverableIcon}>{item.icon}</div>
                  <div className={styles.deliverableBody}>
                    <div className={styles.deliverableTitle}>{item.title}</div>
                    <div className={styles.deliverableDesc}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── HOW IT CONNECTS ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>How This Connects to the Full System</h2>
            <div className={styles.prose}>
              <p>
                Expansion engineering is the final multiplier on the GTM system. The ICP tells us who will retain. The positioning tells us what value they expect. The pricing model dictates the upsell path. The revenue system tracks the metrics. If the front end of the system is built correctly, CS becomes a highly profitable revenue center, rather than a cost center trying to save bad-fit accounts.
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
            Turn Retention Into a Mathematical Certainty.
          </h2>
          <p className={styles.ctaSubtext}>
            The post-sale architecture is designed after the diagnostic maps the current retention baseline. Book the diagnostic to start.
          </p>
          <div className={styles.ctaBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary} id="cta-cs-diagnostic">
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
