import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Revenue Systems: CRM, RevOps & Sales Infrastructure | Strata',
  description:
    'A pipeline you cannot see is a pipeline you cannot fix. Strata builds the CRM architecture, sales playbooks, and reporting cadences that turn unpredictable sales activity into a managed system.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/revenue-systems',
  },
  openGraph: {
    title: 'Revenue Systems: CRM, RevOps & Sales Infrastructure | Strata',
    description:
      'A pipeline you cannot see is a pipeline you cannot fix. Strata builds the infrastructure that gives founders a real-time read on what is working.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Revenue Systems' }],
  },
  twitter: {
    title: 'Revenue Systems & RevOps | Strata',
    description: 'Deals get lost to follow-up gaps. Forecasting is guesswork. We fix the infrastructure.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Revenue Systems: CRM, RevOps & Sales Infrastructure',
  serviceType: 'Revenue Operations and CRM Architecture',
  description:
    'Complete revenue infrastructure build-out: CRM architecture, pipeline stage design, lead qualification matrices, sales playbooks, and management reporting cadences.',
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

const SYSTEM_LAYERS = [
  {
    num: '01',
    title: 'CRM Architecture',
    desc: 'The technical foundation. A CRM should reflect the actual buying journey, not just store contact information. We structure objects, properties, and associations so that reporting works natively without manual spreadsheet exports.',
  },
  {
    num: '02',
    title: 'Pipeline Stage Design',
    desc: 'Clear, objective criteria for every stage of the deal. A deal moves to "Discovery" because specific exit criteria were met, not because a rep felt positive about the call. Objective stages make forecasting mathematical instead of emotional.',
  },
  {
    num: '03',
    title: 'Qualification Matrix',
    desc: 'The system that determines which deals get resources and which get disqualified. Built from the ICP analysis, this scoring matrix ensures the sales team spends time on deals structurally likely to close.',
  },
  {
    num: '04',
    title: 'The Sales Playbook',
    desc: 'The operational manual for the sales team: how to open, how to qualify, how to handle the six most common objections, and how to close. Standardises the sales motion so that performance is a system metric, not just an individual talent metric.',
  },
]

const REPORTING_CADENCE = [
  {
    icon: '◎',
    title: 'The Weekly Pipeline Review',
    desc: 'Focuses on deal velocity and next steps. What moved, what stalled, and what intervention is required this week. Keeps the team focused on execution.',
  },
  {
    icon: '◈',
    title: 'The Monthly Conversion Sync',
    desc: 'Focuses on stage-by-stage conversion rates. Identifies where the friction lies in the current process and flags early warning signs of pipeline decay.',
  },
  {
    icon: '▣',
    title: 'The Quarterly Board Pack',
    desc: 'The executive-level view. Customer acquisition cost, lifetime value, net revenue retention, and segment performance. The metrics the board needs, generated directly from the CRM without manual manipulation.',
  },
]

const DELIVERABLES = [
  {
    icon: '◆',
    title: 'Live CRM Environment',
    desc: 'A fully configured CRM instance (typically HubSpot or Salesforce) with custom properties, pipelines, and automated workflows built and tested.',
  },
  {
    icon: '◎',
    title: 'The Sales Playbook',
    desc: 'The complete documentation of the sales motion, including discovery scripts, objection handling, and qualification frameworks.',
  },
  {
    icon: '◈',
    title: 'Automated Reporting Dashboards',
    desc: 'Live dashboards for reps, managers, and executives. The data you need to run the business, available in real time.',
  },
  {
    icon: '▣',
    title: 'Team Enablement',
    desc: 'Training sessions for the sales and marketing teams on how to use the new system, with recorded walkthroughs for future onboarding.',
  },
]

const CONTRAST_ROWS = [
  { dimension: 'Data entry', ad_hoc: 'Manual, inconsistent, viewed as a tax by reps', strata: 'Automated where possible, enforced by stage-gates' },
  { dimension: 'Forecasting', ad_hoc: 'Based on rep sentiment ("commit", "upside")', strata: 'Based on objective exit criteria and historical win rates' },
  { dimension: 'Visibility', ad_hoc: 'Requires hours of spreadsheet aggregation', strata: 'Live dashboards available at any time' },
  { dimension: 'Scalability', ad_hoc: 'Breaks when the third rep is hired', strata: 'Built to support the next fifty reps' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function RevenueSystemsPage() {
  return (
    <>
      <Script
        id="ld-revenue-systems"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Revenue Systems: CRM, RevOps & Sales Infra</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · REVENUE SYSTEMS</div>
          <h1 className={styles.heroTitle}>
            A Pipeline You Cannot See Is a Pipeline You Cannot Fix.
          </h1>
          <p className={styles.heroSubtext}>
            Deals get lost to follow-up gaps. Forecasting is guesswork. No one can definitively say which channel or message actually produces revenue. Strata builds the CRM architecture, sales playbooks, and reporting cadences that turn unpredictable sales activity into a managed system.
          </p>
          <div className={styles.heroBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
              Start with a Diagnostic
            </a>
            <Link href="#the-infrastructure" className={styles.ctaBtnGhost}>
              Explore the layers ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4</div>
              <div className={styles.statStripLabel}>Core layers of revenue infrastructure built</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>1</div>
              <div className={styles.statStripLabel}>Single source of truth for all commercial data</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>100%</div>
              <div className={styles.statStripLabel}>Objective stage exit criteria. No subjective forecasting.</div>
            </div>
          </div>

          {/* ── THE INFRASTRUCTURE PROBLEM ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Cost of Ad-Hoc Systems</h2>
            <div className={styles.prose}>
              <p>
                In the early days, a spreadsheet or a basic CRM setup is enough. The founder knows every deal, and the sheer force of will drives revenue. But as the team grows, that system breaks. Reps qualify deals differently. Follow-ups slip. Marketing cannot prove which campaigns drive revenue. The board asks for a forecast, and the answer is an educated guess based on how optimistic the sales team feels that week.
              </p>
              <div className={styles.pullQuote}>
                <p>You cannot scale a process that exists only in your top rep&apos;s head.</p>
              </div>
              <p>
                GTM Engineering builds the infrastructure required for scale. It moves the company from individual heroics to a repeatable system. It ensures that every lead is worked, every deal is tracked, and every commercial decision is backed by data.
              </p>
            </div>
          </div>

          {/* ── THE INFRASTRUCTURE LAYERS ── */}
          <div className={styles.chapter} id="the-infrastructure">
            <h2 className={styles.chapterTitle}>The Four Layers of Revenue Infrastructure</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              A functional revenue system requires architecture, process, and enablement. We build all three, configured specifically for your ICP and sales motion.
            </p>
            <div className={styles.coverGrid}>
              {SYSTEM_LAYERS.map((layer) => (
                <div key={layer.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{layer.num}</div>
                  <div className={styles.coverCardTitle}>{layer.title}</div>
                  <div className={styles.coverCardDesc}>{layer.desc}</div>
                </div>
              ))}
            </div>

            {/* Case Study Integration */}
            <Link
              href="/services/gtm-engineering/case-studies/onedosh"
              className={styles.caseStudyCard}
              style={{ marginTop: 32, textDecoration: 'none', color: 'inherit' }}
            >
              <div className={styles.caseStudyCardHeader}>
                <div className={styles.caseStudyTitleGroup}>
                  <div className={styles.caseStudyClient}>Case Study: Stablecoin Remittance Platform</div>
                  <div className={styles.caseStudySubhead}>Rebuilding Revenue Infrastructure for Cross-Border Stablecoin Rails</div>
                </div>
                <span className={styles.caseStudySectorBadge}>RevOps &amp; CRM Architecture</span>
              </div>
              <div className={styles.caseStudyColText}>
                The platform operated without lifecycle stages or attribution to separate activated wallets from vanity signups. Strata re-architected HubSpot CRM lifecycle stages, sequence attribution, and data pipelines (Clay and Apollo) across three target payment segments.
              </div>
              <div className={styles.caseStudyResultBox}>
                <div className={styles.caseStudyResultTitle}>Empirical Result</div>
                <div className={styles.caseStudyColText}>
                  Reduced capital waste by 25% through attribution clarity and increased user sign-up velocity by 18% within 90 days.
                </div>
              </div>
              <div style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)' }}>
                Read Full Teardown →
              </div>
            </Link>
          </div>

          {/* ── REPORTING CADENCE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Reporting Cadence</h2>
            <div className={styles.prose}>
              <p>
                Data without a rhythm of review is useless. We establish the reporting cadence that gives founders and managers a real-time read on the business, from the tactical weekly pipeline review to the strategic quarterly board pack.
              </p>
            </div>
            <div className={styles.deliverableList}>
              {REPORTING_CADENCE.map((item) => (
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

          {/* ── AD-HOC VS STRATA ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Ad-Hoc Systems vs. Engineered Infrastructure</h2>
            <div
              className={styles.dataTable}
              style={{ marginTop: 24 }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Ad-Hoc Systems</div>
                <div className={styles.dataTableHeaderCell}>Engineered Infrastructure</div>
              </div>
              {CONTRAST_ROWS.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.ad_hoc}</div>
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
                We do not deliver a list of recommendations for you to implement. We build the system in your CRM, write the playbook, build the dashboards, and train the team.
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
                Revenue systems are the connective tissue of the GTM engine. They operationalise the ICP (via qualification scoring) and the positioning (via the sales playbook). They capture the data needed for continuous pricing calibration. And they provide the feedback loop required to evaluate the success of acquisition campaigns. Without this infrastructure, the rest of the GTM strategy is just theory.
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
            Turn Unpredictable Sales Activity Into a Managed System.
          </h2>
          <p className={styles.ctaSubtext}>
            The infrastructure build begins after the diagnostic phase. Book the diagnostic to identify exactly where your current system is failing.
          </p>
          <div className={styles.ctaBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary} id="cta-revenue-diagnostic">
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
