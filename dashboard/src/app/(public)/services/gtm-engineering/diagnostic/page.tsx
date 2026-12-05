import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import DiagnosticAssessment from '@/components/diagnostic/DiagnosticAssessment'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'GTM Diagnostic Audit | Strata GTM Engineering',
  description:
    'A forensic audit of your go-to-market system. Pipeline velocity, ICP fit, pricing accuracy, and channel attribution, reviewed before a single dollar moves. The foundation of every Strata engagement.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/diagnostic',
  },
  openGraph: {
    title: 'GTM Diagnostic Audit | Strata GTM Engineering',
    description:
      'The system cannot scale until you know where it leaks. Strata\'s GTM Diagnostic surfaces the exact friction points before you invest in fixing them.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Diagnostic' }],
  },
  twitter: {
    title: 'GTM Diagnostic Audit | Strata',
    description: 'A forensic audit of your go-to-market system. Find the leak before you fix the pipe.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'GTM Diagnostic Audit',
  serviceType: 'Go-to-Market Audit',
  description:
    'A structured, forensic audit of a company\'s go-to-market system: pipeline velocity, win/loss patterns, ICP fit scoring, pricing calibration, channel attribution, and activation gap analysis, conducted by Victory Adugbo, Founding Partner and GTM Architect.',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  areaServed: 'Worldwide',
  audience: {
    '@type': 'Audience',
    audienceType: 'B2B founders and executives at growth-stage and early-stage companies',
  },
}

// ── Static Data ───────────────────────────────────────────────────────────────

const COVER_AREAS = [
  {
    num: '01',
    title: 'Pipeline Velocity',
    desc: 'Average time from first contact to closed deal, broken down by deal size, segment, and source channel. Identifies where prospects stall and why.',
  },
  {
    num: '02',
    title: 'Win/Loss Pattern Analysis',
    desc: 'A structured read of your most recent 20 to 40 closed and lost deals. Loss reasons are categorized, not anecdoted.',
  },
  {
    num: '03',
    title: 'ICP Fit Scoring',
    desc: 'Every active account in your CRM is scored against a defined ICP. Reveals how much of your pipeline is structurally unlikely to close.',
  },
  {
    num: '04',
    title: 'Pricing Calibration',
    desc: 'Current pricing is benchmarked against segment willingness-to-pay data and competitive positioning. Mis-pricing is one of the most common and silent revenue drains.',
  },
  {
    num: '05',
    title: 'Channel Attribution',
    desc: 'Which acquisition channels are producing pipeline and which are producing noise. This is not a last-touch view: I trace each deal back through its full origination path.',
  },
  {
    num: '06',
    title: 'Activation Gap Map',
    desc: 'The distance between a signed contract and a fully activated, expanding account. Most GTM plans have no system for this. I measure the gap and design the bridge.',
  },
]

const DELIVERABLES = [
  {
    icon: '◎',
    title: 'Commercial Baseline Report',
    desc: 'A structured document mapping your current pipeline metrics, conversion rates, and segment performance against industry benchmarks for your vertical.',
  },
  {
    icon: '◈',
    title: 'Friction Point Matrix',
    desc: 'A prioritized table of the exact friction points in your system, ordered by revenue impact. Each item includes a root cause diagnosis, not just a symptom description.',
  },
  {
    icon: '▣',
    title: 'ICP Score Map',
    desc: 'Your live CRM accounts ranked by fit score against a defined ICP. Includes a segment recommendation: where to focus, where to deprioritize, and why.',
  },
  {
    icon: '◆',
    title: 'Recommended Intervention Plan',
    desc: 'A sequenced action plan: which problems to fix first, which engagement model fits your stage, and a projected impact estimate for each intervention.',
  },
]

const COMPARISON_ROWS = [
  { dimension: 'Duration', diagnostic: 'Two to three weeks', full: 'Eight to thirteen weeks (GTM Build)' },
  { dimension: 'Output', diagnostic: 'Diagnosis and action plan', full: 'Built systems, playbooks, infrastructure' },
  { dimension: 'Commitment', diagnostic: 'Defined scope, no ongoing obligation', full: 'GTM Build fixed scope, then optional fixed three-month Fractional term' },
  { dimension: 'Best for', diagnostic: 'Founders who need clarity before committing budget', full: 'Founders ready to build the full engine' },
  { dimension: 'Leads to', diagnostic: 'Informed decision on next step', full: 'Active, running revenue system' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function DiagnosticPage() {
  return (
    <>
      <Script
        id="ld-diagnostic"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>The Diagnostic Audit</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · GTM DIAGNOSTIC</div>
          <h1 className={styles.heroTitle}>
            The System Cannot Scale Until You Know Where It Leaks.
          </h1>
          <p className={styles.heroSubtext}>
            Every engagement Strata takes on begins with the same step: a structured audit of the commercial baseline. Not a discovery call. Not a slide deck review. A forensic read of the actual data to determine exactly where the system is losing revenue before a single dollar moves into fixing it.
          </p>
          <div className={styles.heroBtns}>
            <a href="#diagnostic-engine" className={styles.ctaBtnPrimary}>
              Run Self-Diagnostic ↓
            </a>
            <Link href="/#diagnostic-form" className={styles.ctaBtnGhost}>
              Book Your 24-Hour GTM Teardown
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── HEADER COMMERCIAL BLOCK ── */}
          <div
            style={{
              background: 'rgba(0, 245, 255, 0.04)',
              border: '1px solid rgba(0, 245, 255, 0.2)',
              borderLeft: '4px solid var(--accent)',
              borderRadius: '8px',
              padding: '24px 28px',
              marginBottom: '48px',
            }}
          >
            <p style={{ margin: 0, fontSize: '15.5px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
              The Diagnostic Audit is a fixed-scope engagement priced at $3,000 USD and completed in two to three weeks. It is not the same as the 24-Hour GTM Teardown, which is a first-pass written review of your public site and brief. The audit requires access to real commercial data and produces a complete baseline read, a prioritized friction ledger, and a recommended intervention plan. It does not obligate you to a longer engagement.
            </p>
          </div>

          {/* ── INTERACTIVE ASSESSMENT ENGINE ── */}
          <DiagnosticAssessment />

          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>3</div>
              <div className={styles.statStripLabel}>Weeks to a complete commercial baseline read</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>6</div>
              <div className={styles.statStripLabel}>System dimensions audited in every engagement</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>1</div>
              <div className={styles.statStripLabel}>Output: a prioritized action plan, not a generic deck</div>
            </div>
          </div>

          {/* ── WHY THE DIAGNOSTIC FIRST ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Why the Diagnostic Comes First</h2>
            <div className={styles.prose}>
              <p>
                Most GTM engagements fail for the same reason most renovations fail: work begins before anyone knows what is structurally wrong. A company hires a consultant to run outbound, build a CRM, or redesign positioning, and six months later the numbers have barely moved. Not because the execution was poor. Because the diagnosis never happened.
              </p>
              <div className={styles.pullQuote}>
                <p>The right intervention on the wrong problem is still the wrong intervention.</p>
              </div>
              <p>
                The Strata GTM Diagnostic is built specifically to prevent this. Before I build anything, I read the system. The pipeline data, the CRM records, the channel breakdown, the segment performance, and the pricing structure all tell a story. That story determines what gets built next and in what order.
              </p>
              <p>
                This is not a gatekeeping exercise. It is the step that makes every subsequent investment compound instead of evaporate.
              </p>
            </div>
          </div>

          {/* ── WHAT I AUDIT ── */}
          <div className={styles.chapter} id="what-we-cover">
            <h2 className={styles.chapterTitle}>The Six Dimensions Audited</h2>
            <p className={styles.prose} style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 0 }}>
              Each dimension of the diagnostic is designed to surface a specific category of revenue leak. Together they produce a complete structural read of where the system holds and where it fails.
            </p>
            <div className={styles.coverGrid}>
              {COVER_AREAS.map((area) => (
                <div key={area.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{area.num}</div>
                  <div className={styles.coverCardTitle}>{area.title}</div>
                  <div className={styles.coverCardDesc}>{area.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── THE DELIVERABLE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What You Receive at the End</h2>
            <div className={styles.prose}>
              <p>
                The diagnostic produces four structured outputs. Each is designed to be immediately actionable: no interpretation required, no slide deck to decipher. These documents become the foundation for every subsequent system build.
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

          {/* ── DIAGNOSTIC VS. FULL ENGAGEMENT ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Diagnostic vs. Full Engagement</h2>
            <div className={styles.prose}>
              <p>
                The diagnostic is a standalone deliverable. It does not obligate you to a longer engagement. Some founders take the output and execute internally. Others qualify for the GTM Build under the Five-Item Rule below.
              </p>
            </div>
            <div
              style={{
                background: 'rgba(212, 255, 0, 0.04)',
                border: '1px solid rgba(212, 255, 0, 0.22)',
                borderRadius: '12px',
                padding: '24px 28px',
                marginBottom: '28px',
              }}
            >
              <h3 style={{ margin: '0 0 12px', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                Audit-to-Build Five-Item Rule &amp; Build-to-Fractional Handover
              </h3>
              <p style={{ margin: '0 0 12px', fontSize: '15px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                Every item in the prioritised friction ledger is tagged to one pillar when the ledger is written: <strong>Category Positioning</strong> (ICP fit and pricing), <strong>RevOps Automation</strong> (pipeline data, win and loss patterns, and activation leakage), or <strong>Autonomous AEO</strong> (discoverability, schema, or answer-engine visibility).
              </p>
              <p style={{ margin: '0 0 12px', fontSize: '15px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                <strong>Five-Item Rule:</strong> 5 or more items across 2 or more pillars triggers an offer for the <strong>GTM Build</strong> at the fixed fee quoted in the audit (recommended starting price $15,000, Recommended price, to be costed before publication; eight to thirteen weeks), valid for <strong>14 days</strong> via{' '}
                <a href="mailto:sales@aeostrata.com?subject=Booking%20Inquiry%3A%20GTM%20Build" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  sales@aeostrata.com
                </a>.
              </p>
              <ul style={{ margin: '0 0 12px', paddingLeft: '20px', fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                <li>5 or more items in only 1 pillar does NOT trigger the Build.</li>
                <li>4 items spread across all 3 pillars does NOT trigger the Build.</li>
                <li>If the rule is not met, the founder keeps the ledger and a fix list to run themselves, and the engagement closes.</li>
              </ul>
              <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                <strong>Build-to-Fractional:</strong> At GTM Build handover, qualifying clients are offered the <strong>Fractional GTM Engineer</strong> retainer at $5,000 per month (Recommended price, to be costed before publication) on a fixed three-month term, renewable only by a new written agreement.
              </p>
            </div>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '1fr 1fr 1fr' }}
            >
              <div
                className={styles.dataTableHeader}
                style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
              >
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>The Diagnostic</div>
                <div className={styles.dataTableHeaderCell}>Full Engagement</div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className={styles.dataTableRow}
                  style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
                >
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.diagnostic}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.full}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── HOW TO START ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What You Need to Bring</h2>
            <div className={styles.prose}>
              <p>
                The diagnostic requires access to real data. Not a pitch deck. Not a summary of what you think is happening. I need CRM export or live read access, a list of recent closed and lost deals, current pricing documentation, and your existing channel and attribution breakdown (even if it is incomplete).
              </p>
              <p>
                If some of this data does not exist yet, that is itself a finding. Missing data infrastructure is one of the most common root causes of stalled pipeline growth. I will note it, explain why it matters, and include it in the intervention plan.
              </p>
              <div className={styles.pullQuote}>
                <p>The diagnostic works with what exists. It also maps what should exist but does not.</p>
              </div>
              <p>
                Founders who have completed the diagnostic consistently report the same outcome: clarity on exactly where to invest next. Not a general direction. A specific, sequenced list of interventions with a projected impact for each.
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
            Every Engagement Starts With the 24-Hour GTM Teardown.
          </h2>
          <p className={styles.ctaSubtext}>
            Submit your public site and brief via the teardown intake form. Under Decision Table rule (b), Seed to Series B teams with 3 or more structural leaks unlock the $3,000 Diagnostic Audit.
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary} id="cta-book-diagnostic">
              Book Your 24-Hour GTM Teardown
            </Link>
            <Link href="/services/gtm-engineering" className={styles.ctaBtnGhost}>
              Explore all GTM services
            </Link>
          </div>
        </div>

      </div>
    </>
  )
}
