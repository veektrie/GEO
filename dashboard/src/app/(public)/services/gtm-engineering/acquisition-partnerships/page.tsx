import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Acquisition & Partnership Systems | Strata GTM Engineering',
  description:
    'Build the channels that bring in the right buyers, not just more traffic. Strata builds outbound, demand-generation, and partnership systems designed specifically for complex B2B sales cycles.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/acquisition-partnerships',
  },
  openGraph: {
    title: 'Acquisition & Partnership Systems | Strata GTM Engineering',
    description:
      'Paid channels burn. Partnerships compound. We build the acquisition systems that connect your positioning to your priority ICP.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Acquisition & Partnership Systems' }],
  },
  twitter: {
    title: 'Acquisition & Partnership Systems | Strata',
    description: 'Build the channels that bring in the right buyers, not just more traffic.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Acquisition & Partnership Systems',
  serviceType: 'B2B Acquisition Strategy',
  description:
    'Design and implementation of B2B acquisition systems including signal-based outbound, SEO/AEO-driven demand generation, and structured partnership/distributor programs.',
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

const ACQUISITION_CHANNELS = [
  {
    num: '01',
    title: 'Signal-Based Outbound',
    desc: 'Cold outbound is dead; signal-based outbound is not. We build systems that monitor target accounts for specific buying triggers (funding, hires, compliance deadlines) and automatically dispatch highly contextualized messaging when the signal fires.',
  },
  {
    num: '02',
    title: 'Demand Generation (AEO/SEO)',
    desc: 'Content built for machines and humans. We deploy the Strata Engine to capture high-intent search queries and AI Overview citations, pulling qualified buyers into your ecosystem while they are actively researching the problem.',
  },
  {
    num: '03',
    title: 'Partnership & Distributor Programs',
    desc: 'The highest-converting channel in B2B. We map the ecosystem of non-competitive vendors that already sell to your ICP, build the commercial incentive structure, and create the co-marketing playbooks to activate them.',
  },
  {
    num: '04',
    title: 'Paid Acquisition (Account-Based)',
    desc: 'We do not run broad awareness ads. We run hyper-targeted campaigns against a defined list of named accounts (ABM). The goal is not low cost-per-click; the goal is pipeline velocity within the target account list.',
  },
]

const PARTNERSHIP_TIERS = [
  {
    icon: '◎',
    title: 'Referral Partners',
    desc: 'Agencies, consultants, or complementary software vendors who pass qualified leads in exchange for a revenue share. Low friction to set up, but requires continuous enablement to stay top-of-mind.',
  },
  {
    icon: '◈',
    title: 'Technology Integration Partners',
    desc: 'Companies whose product integrates directly with yours. The shared integration becomes the marketing hook. Converts well because the joint solution solves a larger problem than either product alone.',
  },
  {
    icon: '▣',
    title: 'Strategic Distributors',
    desc: 'Large platforms or enterprise service providers that bundle your product into their offering. Long sales cycles to establish, but can fundamentally alter the growth trajectory of a company once active.',
  },
]

const DELIVERABLES = [
  {
    icon: '◆',
    title: 'Acquisition Architecture Plan',
    desc: 'The strategy document defining which channels to activate, in what order, and what budget is required. Based on the pricing model and ICP established in the previous phases.',
  },
  {
    icon: '◎',
    title: 'Outbound Playbook & Sequences',
    desc: 'The tactical manual for the SDR team: target account lists, signal triggers, contact cadences, and the exact messaging templates to use.',
  },
  {
    icon: '◈',
    title: 'Partnership Program Design',
    desc: 'The commercial structure for partners: commission tiers, co-marketing agreements, deal registration workflows in the CRM, and the partner enablement deck.',
  },
  {
    icon: '▣',
    title: 'Attribution Model setup',
    desc: 'CRM configuration to track the origin of every deal. We build the dashboards that show exactly which channels are producing pipeline and which are burning cash.',
  },
]

const CONTRAST_ROWS = [
  { dimension: 'Goal', traditional: 'Maximize lead volume (MQLs)', strata: 'Maximize qualified pipeline (SQLs)' },
  { dimension: 'Outbound approach', traditional: 'High-volume spray and pray', strata: 'Low-volume, highly contextual signal-based outreach' },
  { dimension: 'Content strategy', traditional: 'Editorial calendars based on guessing', strata: 'Data-driven gap analysis capturing existing demand' },
  { dimension: 'Measurement', traditional: 'Cost per click / Cost per lead', strata: 'Customer Acquisition Cost payback period' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AcquisitionPartnershipsPage() {
  return (
    <>
      <Script
        id="ld-acquisition"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Acquisition & Partnership Systems</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · ACQUISITION & PARTNERSHIPS</div>
          <h1 className={styles.heroTitle}>
            Paid Channels Burn. Partnerships Compound.
          </h1>
          <p className={styles.heroSubtext}>
            Most companies build acquisition backwards. They start by buying traffic before they have a system to convert it. Strata builds the infrastructure first, then deploys the specific acquisition channels (signal-based outbound, demand generation, and structured partnerships) that connect your positioning to your priority segment.
          </p>
          <div className={styles.heroBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
              Start with a Diagnostic
            </a>
            <Link href="#the-channels" className={styles.ctaBtnGhost}>
              Explore the channels ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>3</div>
              <div className={styles.statStripLabel}>Core acquisition motions engineered</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>1</div>
              <div className={styles.statStripLabel}>Integrated attribution model tracking every deal</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>100%</div>
              <div className={styles.statStripLabel}>Focus on pipeline generation, not vanity metrics</div>
            </div>
          </div>

          {/* ── THE PROBLEM WITH TRAFFIC ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Why Lead Generation Fails</h2>
            <div className={styles.prose}>
              <p>
                The standard playbook for B2B growth is to buy attention: hire an SDR team to send thousands of emails, run LinkedIn ads to an eBook, and optimize for Marketing Qualified Leads (MQLs). The result is a CRM full of contacts who have no intention of buying, and a sales team frustrated by poor lead quality.
              </p>
              <div className={styles.pullQuote}>
                <p>Traffic is easy to buy. Trust is not.</p>
              </div>
              <p>
                A mature GTM engine does not optimize for lead volume. It optimizes for pipeline velocity. We build acquisition systems that focus exclusively on the priority ICP defined earlier in the process. If a channel does not produce qualified pipeline, we turn it off, regardless of how many emails it collects.
              </p>
            </div>
          </div>

          {/* ── THE ACQUISITION CHANNELS ── */}
          <div className={styles.chapter} id="the-channels">
            <h2 className={styles.chapterTitle}>The Acquisition Architecture</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Not every company needs every channel. We design the mix based on your average contract value, sales cycle length, and competitive environment.
            </p>
            <div className={styles.coverGrid}>
              {ACQUISITION_CHANNELS.map((channel) => (
                <div key={channel.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{channel.num}</div>
                  <div className={styles.coverCardTitle}>{channel.title}</div>
                  <div className={styles.coverCardDesc}>{channel.desc}</div>
                </div>
              ))}
            </div>

            {/* Case Study Integration */}
            <Link
              href="/services/gtm-engineering/case-studies/cohorte"
              className={styles.caseStudyCard}
              style={{ marginTop: 32, textDecoration: 'none', color: 'inherit' }}
            >
              <div className={styles.caseStudyCardHeader}>
                <div className={styles.caseStudyTitleGroup}>
                  <div className={styles.caseStudyClient}>Case Study: Enterprise AI Infrastructure Startup</div>
                  <div className={styles.caseStudySubhead}>Engineering a Repeatable Outbound Engine for Enterprise AI Sales</div>
                </div>
                <span className={styles.caseStudySectorBadge}>Enterprise B2B AI Outbound</span>
              </div>
              <div className={styles.caseStudyColText}>
                The client required an enterprise outbound system to reach European C-suite technical decision-makers for RAG and LLM safety tools. Strata constructed automated account tiering (Clay and Apify) and multi-channel demand workflows (HubSpot, LinkedIn Sales Navigator, Make).
              </div>
              <div className={styles.caseStudyResultBox}>
                <div className={styles.caseStudyResultTitle}>Empirical Result</div>
                <div className={styles.caseStudyColText}>
                  Reduced enterprise sales cycles by 30% and achieved a 3.5% average positive reply rate from C-suite technical buyers on cold outbound.
                </div>
              </div>
              <div style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)' }}>
                Read Full Teardown →
              </div>
            </Link>
          </div>

          {/* ── PARTNERSHIP SYSTEMS ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Partnership Advantage</h2>
            <div className={styles.prose}>
              <p>
                In complex B2B sales, the buyer already trusts someone else: their consultant, their agency, or the software platform they already use. A structured partnership program allows you to borrow that trust. It is harder to build than a paid ads campaign, but once operational, it produces the highest-converting, lowest-cost pipeline in the business.
              </p>
            </div>
            <div className={styles.deliverableList} style={{ marginTop: 24 }}>
              {PARTNERSHIP_TIERS.map((item) => (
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

          {/* ── TRADITIONAL VS STRATA ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Traditional Marketing vs. GTM Engineering</h2>
            <div
              className={styles.dataTable}
              style={{ marginTop: 24 }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Traditional Marketing</div>
                <div className={styles.dataTableHeaderCell}>GTM Engineering</div>
              </div>
              {CONTRAST_ROWS.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.traditional}</div>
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
                We build the channels and the tracking required to measure them. You receive the playbooks, the commercial structures, and the reporting dashboards.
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
                Acquisition is step six for a reason. It requires every preceding layer to function efficiently. The ICP dictates who we target. The positioning dictates what we say. The pricing dictates which channels we can afford to use. The revenue systems dictate how we track the results. Attempting acquisition before those layers are built is the most common reason growth stalls.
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
            Build the Channels That Bring in the Right Buyers.
          </h2>
          <p className={styles.ctaSubtext}>
            Acquisition systems require a solid foundation. Book the diagnostic to ensure your infrastructure is ready to scale.
          </p>
          <div className={styles.ctaBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary} id="cta-acquisition-diagnostic">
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
