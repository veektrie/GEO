import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../studio.module.css'
import StudioSubpageInteractiveCTA from '@/components/StudioSubpageInteractiveCTA'

// ── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Launch Execution | Market Entry & Outbound Systems | Strata Launch Studio',
  description:
    'Market entry execution for pre-product founders under the Launch Package: waitlist infrastructure, outbound sequences, founder authority, and early customer acquisition.',
  keywords: [
    'Startup Launch Execution',
    'Early Customer Acquisition B2B',
    'Pre-Launch Waitlist Campaign',
    'Founder Outbound Strategy Africa',
    'Launch Studio Execution',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio/launch-execution',
  },
  openGraph: {
    title: 'Launch Execution | Strata Launch Studio',
    description:
      'Early customer acquisition comes from a repeatable distribution engine, not a single launch post.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Launch Execution' }],
  },
  twitter: {
    title: 'Launch Execution | Strata Launch Studio',
    description: 'Systematic launch execution: waitlists, outbound, founder brand, and early customer acquisition.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Launch Execution',
  serviceType: 'Startup Go-to-Market Execution & Customer Acquisition',
  url: 'https://aeostrata.com/services/launch-studio/launch-execution',
  mainEntityOfPage: 'https://aeostrata.com/services/launch-studio/launch-execution',
  category: 'Go-to-Market Execution & Pipeline Generation',
  description:
    'Hands-on execution of startup launch campaigns, waitlist engines, outbound B2B sequences, founder authority distribution, and early customer onboarding systems.',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  areaServed: 'Worldwide',
}

// ── Static Data ───────────────────────────────────────────────────────────────
const EXECUTION_AREAS = [
  {
    num: '01',
    title: 'Waitlist & Viral Pre-Launch',
    desc: 'Custom interactive waitlist infrastructure with referral mechanics, priority access tiers, and automated teaser sequences that build feverish anticipation.',
  },
  {
    num: '02',
    title: 'Early-Stage Outbound Architecture',
    desc: 'Targeted multi-channel outreach across verified email, executive LinkedIn, and WhatsApp B2B cadences designed to book discovery and demo calls directly with decision-makers.',
  },
  {
    num: '03',
    title: 'Founder Brand & Authority',
    desc: 'Ghostwritten thought leadership narratives, behind-the-scenes build-in-public content, and industry op-eds that position founders as undisputed domain experts.',
  },
  {
    num: '04',
    title: 'Strategic Partnership Entry',
    desc: 'Identifying and structuring co-marketing, distribution, or affiliate alliances with non-competing software providers and industry associations to access established buyer pools.',
  },
  {
    num: '05',
    title: 'Community & Ecosystem Infiltration',
    desc: 'Active placement in high-density Slack communities, WhatsApp groups, industry discords, and executive roundtables where target buyers ask for recommendations.',
  },
  {
    num: '06',
    title: 'Feedback Loop & Rapid Iteration',
    desc: 'Structured customer onboarding telemetry, session recordings, and qualitative interview frameworks to capture friction before users churn.',
  },
]

const DELIVERABLES = [
  {
    icon: '◎',
    title: 'Validated Early Customer Pipeline',
    desc: 'A cohort of qualified initial users or accounts engaged through systematic outreach and organic discovery workflows.',
  },
  {
    icon: '◈',
    title: 'Automated Outbound & Nurture System',
    desc: 'Turnkey CRM sequences, personalized email templates, follow-up cadences, and meeting booking funnels handed over to your team.',
  },
  {
    icon: '▣',
    title: 'Content & Authority Asset Kit',
    desc: 'A 90-day library of founder posts, case study drafts, slide decks, one-pagers, and launch press releases ready to distribute.',
  },
  {
    icon: '◆',
    title: 'GTM Engineering Transition Playbook',
    desc: 'Baseline unit economics, CAC benchmarks, channel conversion rates, and the blueprint for scaling into the full Strata GTM Engineering practice.',
  },
]

const COMPARISON_ROWS = [
  { dimension: 'Strategy', studio: 'Systematic multi-channel pipeline build', prAgency: 'One-off press release & hope' },
  { dimension: 'Core Focus', studio: 'Paying customers & validated pipelines', prAgency: 'Vanity impressions & website clicks' },
  { dimension: 'Execution Model', studio: 'Embedded alongside founders weekly', prAgency: 'Detached weekly status report' },
  { dimension: 'Tech & Tooling', studio: 'Modern CRM, webhooks & tracking setup', prAgency: 'Spreadsheet of media contacts' },
  { dimension: 'Next Step Path', studio: 'Seamless continuum into GTM Engineering', prAgency: 'Contract ends with no sustained momentum' },
]

// ── Page Component ────────────────────────────────────────────────────────────
export default function LaunchExecutionPage() {
  return (
    <>
      <Script
        id="ld-launch-execution"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>
        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/launch-studio">Launch Studio</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Launch Execution</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>LAUNCH STUDIO · PILLAR D</div>
          <h1 className={styles.heroTitle}>
            Traction Does Not Come from a Launch Tweet.
          </h1>
          <p className={styles.heroSubtext}>
            I help structure your early market entry: from waitlists and cold outbound sequences to founder narrative and partner distribution, turning early interest into a repeatable pipeline.
          </p>
          <div className={styles.heroBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Plan Your Launch Execution"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-launch-execution-primary"
              pillarId="launch-execution"
              initialTimeline="30_days"
            />
            <Link href="#execution" className={styles.ctaBtnGhost}>
              Explore execution levers ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>
          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>90-Day</div>
              <div className={styles.statStripLabel}>Africa-first acquisition roadmap &amp; outbound execution cadence</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>Multi-Channel</div>
              <div className={styles.statStripLabel}>Email, LinkedIn, WhatsApp B2B, ecosystem partnerships, and communities</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>Continuum</div>
              <div className={styles.statStripLabel}>Direct bridge into the Strata GTM Engineering revenue practice</div>
            </div>
          </div>

          {/* ── THE PROBLEM ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Silent Post-Launch Reality</h2>
            <div className={styles.prose}>
              <p>
                Many founders believe that once the product is live on Product Hunt or announced on social media, customers will flood in. In reality, launch day yields a brief spike of curious visitors, followed by absolute silence.
              </p>
              <div className={styles.pullQuote}>
                <p>A launch is not a single calendar event. It is a 90-day outbound campaign that turns market awareness into signed contracts and active retention.</p>
              </div>
              <p>
                Strata deploys an active acquisition framework. I construct outbound workflows, tighten founder narrative, target the channels where your buyers live, and set up the repeatable cadence you run internally.
              </p>
            </div>
          </div>

          {/* ── EXECUTION LEVERS ── */}
          <div className={styles.chapter} id="execution">
            <h2 className={styles.chapterTitle}>The Six Levers of Launch Execution</h2>
            <p className={styles.prose} style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 0 }}>
              I run a focused commercial plan to ensure your product lands with qualified buyer conversations.
            </p>
            <div className={styles.coverGrid}>
              {EXECUTION_AREAS.map((area) => (
                <div key={area.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{area.num}</div>
                  <div className={styles.coverCardTitle}>{area.title}</div>
                  <div className={styles.coverCardDesc}>{area.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── DELIVERABLES ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What You Receive at the End</h2>
            <div className={styles.prose}>
              <p>
                You receive not just early customers, but a working commercial apparatus that your team can continue operating indefinitely.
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

          {/* ── COMPARISON TABLE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Launch Studio Execution vs PR / Marketing Agencies</h2>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '1fr 1fr 1fr' }}
            >
              <div
                className={styles.dataTableHeader}
                style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
              >
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Launch Studio Execution</div>
                <div className={styles.dataTableHeaderCell}>Traditional PR Agency</div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className={styles.dataTableRow}
                  style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
                >
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.studio}</div>
                  <div className={styles.dataTableCell}>{row.prAgency}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── BACK LINK ── */}
          <Link href="/services/launch-studio" className={styles.backLink}>
            ← Back to Launch Studio Overview
          </Link>
        </div>

        {/* ── FINAL CTA ── */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            Ready to Launch Your Acquisition System?
          </h2>
          <p className={styles.ctaSubtext}>
            Start with the 24-Hour GTM Teardown. I will map your acquisition channels, clarify your founder narrative, and scope the Launch Package for your pre-product build.
          </p>
          <div className={styles.ctaBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Book a Launch Strategy Call"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-launch-execution-footer"
              pillarId="launch-execution"
              initialTimeline="30_days"
            />
            <Link href="/services/launch-studio" className={styles.ctaBtnGhost}>
              Explore Launch Studio Overview →
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
