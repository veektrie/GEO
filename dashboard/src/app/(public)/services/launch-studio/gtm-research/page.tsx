import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../studio.module.css'
import StudioSubpageInteractiveCTA from '@/components/StudioSubpageInteractiveCTA'

// ── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'GTM Research & Market Intelligence | Strata Launch Studio',
  description:
    'Africa-first market intelligence, ICP definition, competitor positioning mapping, and pricing research. Know who buys, where they are, and what they will pay before you spend on marketing.',
  keywords: [
    'GTM Research Africa',
    'Startup Market Intelligence Nigeria',
    'Ideal Customer Profile B2B Africa',
    'Competitor Positioning Analysis',
    'Launch Studio Market Research',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio/gtm-research',
  },
  openGraph: {
    title: 'GTM Research & Market Intelligence | Strata Launch Studio',
    description:
      'Know who buys, where they are, and what they will pay before you spend a single dollar on acquisition.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Research' }],
  },
  twitter: {
    title: 'GTM Research & Market Intelligence | Strata',
    description: 'Africa-first market intelligence, ICP mapping, and validated 90-day acquisition roadmaps.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'GTM Research & Market Intelligence',
  serviceType: 'Market Research & Go-to-Market Strategy',
  url: 'https://aeostrata.com/services/launch-studio/gtm-research',
  mainEntityOfPage: 'https://aeostrata.com/services/launch-studio/gtm-research',
  category: 'Market Intelligence & GTM Strategy',
  description:
    'Comprehensive early-stage market research covering ICP profiling, competitive positioning, African regulatory landscapes, willingness-to-pay testing, and 90-day acquisition channel roadmaps.',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  areaServed: { '@type': 'Place', name: 'Africa' },
}

// ── Static Data ───────────────────────────────────────────────────────────────
const RESEARCH_DIMENSIONS = [
  {
    num: '01',
    title: 'Granular ICP Definition',
    desc: 'Firmographics, technographics, budget authority, and exact buying triggers. We identify who has the budget, the acute pain, and the urgency to purchase today.',
  },
  {
    num: '02',
    title: 'Pan-African Market Mapping',
    desc: 'Operational intelligence across key markets: Nigeria, Kenya, South Africa, Ghana, and Egypt. Payment behaviors, infrastructure limitations, and regulatory considerations.',
  },
  {
    num: '03',
    title: 'Competitor Gap Analysis',
    desc: 'Deep-dive analysis of 5–10 direct and indirect alternatives. We identify pricing models, feature blindspots, positioning weaknesses, and uncontested market niches.',
  },
  {
    num: '04',
    title: 'Willingness-to-Pay Testing',
    desc: 'Van Westendorp price sensitivity analysis and qualitative interviews with target buyers to determine optimal packaging, tiers, and price elasticity.',
  },
  {
    num: '05',
    title: 'High-Intent Channel Discovery',
    desc: 'Auditing outbound channels, community hubs, executive forums, search demand, and partnership ecosystems where your specific buyers actively seek solutions.',
  },
  {
    num: '06',
    title: '90-Day Execution Playbook',
    desc: 'A sequenced weekly action roadmap detailing exact messaging hooks, outreach cadences, lead magnets, and milestones for acquiring your first 100 customers.',
  },
]

const DELIVERABLES = [
  {
    icon: '◎',
    title: 'GTM Research Dossier',
    desc: 'A structured, forensic document synthesising ICP profiles, buying personas, objection maps, and African market dynamics into one actionable reference.',
  },
  {
    icon: '◈',
    title: 'Competitive Positioning Matrix',
    desc: 'Feature-by-feature and narrative comparison of named competitors, highlighting your defensible differentiators and key counter-positioning angles.',
  },
  {
    icon: '▣',
    title: 'Pricing & Unit Economics Model',
    desc: 'Calibrated pricing tiers, packaging recommendations, CAC:LTV estimates, and discount policies modeled against real market feedback.',
  },
  {
    icon: '◆',
    title: '90-Day Go-to-Market Roadmap',
    desc: 'Step-by-step tactical sprint plan outlining channels to test, expected conversion rates, resource requirements, and acquisition milestones.',
  },
]

const COMPARISON_ROWS = [
  { dimension: 'Data Source', strata: 'Direct customer interviews & live market tests', desk: 'Recycled Gartner/Statista industry reports' },
  { dimension: 'Actionability', strata: 'Weekly tactical playbook ready to execute', desk: '100-page generic theoretical slides' },
  { dimension: 'African Market Context', strata: 'Deep localized operational understanding', desk: 'US/EU assumptions applied blindly' },
  { dimension: 'Integration with Build', strata: 'Feeds directly into product & website scope', desk: 'Completely disconnected from engineering' },
  { dimension: 'Outcome', strata: 'Pre-qualified pipeline and first target accounts', desk: 'Static PDF on a shared drive' },
]

// ── Page Component ────────────────────────────────────────────────────────────
export default function GTMResearchPage() {
  return (
    <>
      <Script
        id="ld-gtm-research"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>
        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/launch-studio">Launch Studio</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>GTM Research &amp; Market Intelligence</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>LAUNCH STUDIO · PILLAR C</div>
          <h1 className={styles.heroTitle}>
            Know Who Buys Before You Spend a Single Dollar.
          </h1>
          <p className={styles.heroSubtext}>
            We conduct Africa-first market intelligence, define your highest-margin Ideal Customer Profile (ICP), and pressure-test pricing models: delivering a concrete 90-day acquisition roadmap tied to empirical demand.
          </p>
          <div className={styles.heroBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Commission Market Research"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-gtm-research-primary"
              pillarId="gtm-research"
              initialTimeline="30_days"
            />
            <Link href="#dimensions" className={styles.ctaBtnGhost}>
              Explore research methodology ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>
          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4–6w</div>
              <div className={styles.statStripLabel}>Intensive sprint delivering a complete market &amp; pricing dossier</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>Pan-Africa</div>
              <div className={styles.statStripLabel}>Localized operational insight across Lagos, Nairobi, Johannesburg &amp; Cairo</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>90-Day</div>
              <div className={styles.statStripLabel}>Actionable acquisition roadmap with validated messaging hooks</div>
            </div>
          </div>

          {/* ── THE PROBLEM ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Building Without Market Intelligence Is Guesswork</h2>
            <div className={styles.prose}>
              <p>
                Too many African founders launch products based on assumptions borrowed from Silicon Valley playbooks. But African markets have distinct purchasing dynamics: trust deficits, payment rail friction, currency volatility, and relationship-driven enterprise procurement.
              </p>
              <div className={styles.pullQuote}>
                <p>Market intelligence is not about reading industry statistics. It is about understanding the exact friction point that will prevent your first customer from paying you.</p>
              </div>
              <p>
                Strata conducts primary research in your target geography. We interview prospective buyers, map the competitive alternatives they currently use, calibrate pricing resistance, and hand you a battle-tested roadmap for market entry.
              </p>
            </div>
          </div>

          {/* ── RESEARCH PILLARS (6 DIMENSIONS) ── */}
          <div className={styles.chapter} id="dimensions">
            <h2 className={styles.chapterTitle}>The Six Pillars of Our GTM Intelligence</h2>
            <p className={styles.prose} style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 0 }}>
              We examine every dimension of your target ecosystem before launch.
            </p>
            <div className={styles.coverGrid}>
              {RESEARCH_DIMENSIONS.map((item) => (
                <div key={item.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{item.num}</div>
                  <div className={styles.coverCardTitle}>{item.title}</div>
                  <div className={styles.coverCardDesc}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── DELIVERABLES ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What You Receive at the End</h2>
            <div className={styles.prose}>
              <p>
                Our deliverables are engineered for immediate tactical execution, not theoretical academic study.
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
            <h2 className={styles.chapterTitle}>Strata GTM Intelligence vs Generic Desk Research</h2>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '1fr 1fr 1fr' }}
            >
              <div
                className={styles.dataTableHeader}
                style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
              >
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Strata Launch Studio Research</div>
                <div className={styles.dataTableHeaderCell}>Generic Desk Research</div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className={styles.dataTableRow}
                  style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
                >
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.strata}</div>
                  <div className={styles.dataTableCell}>{row.desk}</div>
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
            De-Risk Your Market Entry Today.
          </h2>
          <p className={styles.ctaSubtext}>
            Commission your GTM Research Dossier. Get the clarity and commercial confidence you need before committing your build budget.
          </p>
          <div className={styles.ctaBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Request Research Scoping"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-gtm-research-footer"
              pillarId="gtm-research"
              initialTimeline="30_days"
            />
            <Link href="/services/launch-studio/launch-execution" className={styles.ctaBtnGhost}>
              Next: Launch Execution →
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
