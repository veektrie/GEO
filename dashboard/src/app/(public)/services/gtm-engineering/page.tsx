import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import styles from './gtm.module.css'
import FrameworkDiagram from './FrameworkDiagram'
import { GTM_ENGINEERING_FAQS, generateFaqSchema } from '@/data/faqs'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'GTM Engineering Services | Architectural Revenue Engines | Strata',
  description:
    'Full-scale GTM engineering: audit, positioning, pricing, acquisition, and revenue systems for founders ready to build repeatable growth, not more marketing activity.',
  keywords: [
    'GTM Engineering',
    'Go-to-Market Infrastructure',
    'Seed to Series B Revenue Systems',
    'B2B Revenue Architecture',
    'Answer Engine Optimization GTM',
    'Fintech RevOps',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering',
  },
  openGraph: {
    title: 'GTM Engineering Services | Architectural Revenue Engines | Strata',
    description: 'Full-scale GTM engineering for founders ready to build repeatable growth.',
    url: 'https://aeostrata.com/services/gtm-engineering',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Engineering' }],
  },
  twitter: {
    title: 'GTM Engineering Services | Architectural Revenue Engines | Strata',
    description: 'Build the system that turns product demand into repeatable, compounding revenue.',
    card: 'summary_large_image',
  },
}

// ── JSON-LD (GEO & AEO Authority Schemas) ───────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'GTM Engineering',
  serviceType: 'Go-to-Market Engineering',
  description:
    'GTM Engineering covering diagnostic audit, ICP development, positioning, competitive intelligence, revenue systems, acquisition, and lifecycle retention for Seed to Series B B2B SaaS, fintech and payments, and AI companies with a validated MVP.',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'GTM Engineering Service Pillars',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Diagnostic Audit', url: 'https://aeostrata.com/services/gtm-engineering/diagnostic' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'ICP Development & Market Segmentation', url: 'https://aeostrata.com/services/gtm-engineering/icp-segmentation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Positioning & Messaging', url: 'https://aeostrata.com/services/gtm-engineering/positioning-messaging' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Competitive Intelligence & Pricing Strategy', url: 'https://aeostrata.com/services/gtm-engineering/competitive-pricing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Revenue Systems: CRM, RevOps & Sales Infrastructure', url: 'https://aeostrata.com/services/gtm-engineering/revenue-systems' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Customer Success, Activation & Expansion Engineering', url: 'https://aeostrata.com/services/gtm-engineering/customer-success' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Engineering Engagement Models', url: 'https://aeostrata.com/services/gtm-engineering/engagement-models' } },
    ],
  },
}

const LD_FAQ = generateFaqSchema(GTM_ENGINEERING_FAQS)

// ── Service Pillars ───────────────────────────────────────────────────────────
// href: null = sub-page not yet live (card renders as static div, not a link)

const PILLARS = [
  {
    num: '01',
    title: 'The Diagnostic Audit',
    hook: 'Stop guessing why deals stall. Look at the ledger.',
    summary: 'A forensic audit of pipeline velocity, conversion rates, sales cycle length, and loss reasons. The output is a prioritized breakdown of the exact friction points blocking scale.',
    kpi: 'Time-to-clarity on where to invest next.',
    href: '/services/gtm-engineering/diagnostic',
    tag: 'START HERE',
  },
  {
    num: '02',
    title: 'ICP Development & Market Segmentation',
    hook: 'Stop selling to everyone. Find the segment that pays fastest and expands hardest.',
    summary: 'Segment-by-segment analysis of buying triggers, decision-makers, objections, switching costs, and lifetime value. Ranked by priority with reasoning, not assumption.',
    kpi: 'Sales-cycle length and win rate by segment.',
    href: '/services/gtm-engineering/icp-segmentation',
    tag: null,
  },
  {
    num: '03',
    title: 'Positioning & Messaging',
    hook: 'The claim that makes competitors irrelevant, not just a nicer tagline.',
    summary: 'A defensible positioning statement built from what you can uniquely own, translated into messaging for the website, sales conversations, and outbound.',
    kpi: 'Message-to-conversion lift on landing pages and sales calls.',
    href: '/services/gtm-engineering/positioning-messaging',
    tag: null,
  },
  {
    num: '04',
    title: 'Competitive Intelligence & Pricing Strategy',
    hook: 'Know exactly where you are stronger, where you are weaker, and what you can charge.',
    summary: 'A full competitive positioning matrix across product, pricing, distribution, and differentiation, plus a pricing/packaging model built around actual willingness-to-pay data.',
    kpi: 'Average contract value and demo-to-close rate.',
    href: '/services/gtm-engineering/competitive-pricing',
    tag: null,
  },
  {
    num: '05',
    title: 'Revenue Systems: CRM, RevOps & Sales Infrastructure',
    hook: 'If you cannot see your pipeline, you cannot fix it.',
    summary: 'CRM architecture and pipeline-stage design, lead qualification and scoring systems, sales playbooks, and reporting cadences that give founders a real-time read on what is working.',
    kpi: 'Pipeline visibility and forecast accuracy.',
    href: '/services/gtm-engineering/revenue-systems',
    tag: null,
  },
  {
    num: '06',
    title: 'Acquisition & Partnership Systems',
    hook: 'Build the channels that bring in the right buyers, not just more traffic.',
    summary: "Outbound systems built around named target accounts, demand-generation tied to the ICP's real search behavior, and partnership/referral programs with distributors who already have buyer trust.",
    kpi: 'Cost per qualified lead and partner-sourced pipeline percentage.',
    href: '/services/gtm-engineering/acquisition-partnerships',
    tag: null,
  },
  {
    num: '07',
    title: 'Lifecycle, Activation & Retention',
    hook: 'The system that turns a signed deal into an expanding, referenceable account.',
    summary: 'Onboarding and activation sequencing, lifecycle/retention campaigns, expansion triggers, and a structured customer-reference and case-study program that compounds proof over time.',
    kpi: 'Net revenue retention and reference/review count.',
    href: '/services/gtm-engineering/customer-success',
    tag: null,
  },
]

const FAQS = GTM_ENGINEERING_FAQS

// ── Page ──────────────────────────────────────────────────────────────────────

export default function GtmEngineeringPage() {
  return (
    <>
      <Script
        id="ld-gtm"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />
      <Script
        id="ld-faq-gtm"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_FAQ) }}
      />

      <div className={styles.page}>

        {/* ── 1. HERO (TEMPLATE SHOWCASE BENTO - 100% VIEWPORT) ── */}
        <section className={styles.templateHeroWrapper} id="hero" aria-label="GTM Engineering Hero">
          <div className={styles.templateHeroContainer}>
            {/* Header Content */}
            <div className={styles.templateHeader}>
              <h1 className={styles.templateTitle}>
                Your Product Works. Your Revenue<br />System Does Not. Yet.
              </h1>
              <p className={styles.templateSubtitle}>
                GTM Engineering for Seed to Series B B2B SaaS, fintech and payments, and AI companies with a validated MVP ready to replace disconnected marketing activity with repeatable revenue architecture.
              </p>
              <div className={styles.templateCtaRow}>
                <Link
                  href="/#diagnostic-form"
                  className={styles.templatePillBtn}
                  id="cta-hero-diagnostic"
                >
                  <span>Book Your 24-Hour GTM Teardown</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>

            {/* Bento Grid */}
            <div className={styles.templateBentoGrid}>
              {/* Card 1: Top-Left (RevOps Stack) */}
              <div className={styles.bentoCardTopLeft}>
                <div className={styles.bentoIconRow}>
                  {/* HubSpot Icon Badge */}
                  <div className={styles.bentoIconBadge} title="HubSpot CRM">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#FF7A59" />
                      <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
                      <circle cx="12" cy="6" r="2" fill="#FFFFFF" />
                      <path d="M12 8V10" stroke="#FFFFFF" strokeWidth="1.5" />
                    </svg>
                  </div>
                  {/* Clay Data Icon Badge */}
                  <div className={styles.bentoIconBadge} title="Clay Data Enrichment">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#18181B" />
                      <path d="M7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17H7V12Z" fill="#F4F4F5" />
                    </svg>
                  </div>
                  {/* Apollo / Sales Intelligence Icon Badge */}
                  <div className={styles.bentoIconBadge} title="Apollo & Outbound">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#0284C7" />
                      <path d="M12 5L15 11H9L12 5Z" fill="#FFFFFF" />
                      <path d="M7 13H17L12 19L7 13Z" fill="#FFFFFF" />
                    </svg>
                  </div>
                </div>
                <h3 className={styles.bentoCardTitle}>RevOps Architecture</h3>
                <p className={styles.bentoCardDesc}>
                  HubSpot CRM, Clay enrichment, and automated pipeline attribution.
                </p>
              </div>

              {/* Card 2: Bottom-Left (-30% Sales Cycles Metric) */}
              <div className={styles.bentoCardBottomLeft}>
                <div className={styles.bentoBigNum}>-30%</div>
                <p className={styles.bentoCardDesc}>
                  B2B sales cycle compression through structured ICP qualification.
                </p>
              </div>

              {/* Card 3: Center Column (Tall Portrait Card with "Architecture" tag) */}
              <div className={styles.bentoCenterTall}>
                <Image
                  src="/gtm-executive-tall.jpg"
                  alt="Strata GTM Revenue Architecture"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  priority
                  className={styles.bentoImgCover}
                />
                <div className={styles.bentoCenterOverlay}>
                  <span className={styles.bentoPortraitTag}>Architecture</span>
                </div>
              </div>

              {/* Card 4: Top Middle-Right (-25% Lime Stat Card) */}
              <div className={styles.bentoCardLime}>
                <div className={styles.bentoLimeStat}>-25%</div>
                <p className={styles.bentoLimeDesc}>
                  Capital waste reduction delivered via clean cohort attribution &amp; lifecycle tagging.
                </p>
              </div>

              {/* Card 5: Top Far-Right (Operator Photo) */}
              <div className={styles.bentoCardHeadphones}>
                <Image
                  src="/gtm-operator-square.jpg"
                  alt="B2B GTM Operator"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className={styles.bentoImgCover}
                />
              </div>

              {/* Card 6: Bottom Right (Wide Card) */}
              <div className={styles.bentoWideCard}>
                <div className={styles.bentoWideText}>
                  <h3 className={styles.bentoWideTitle}>
                    The 8-Node<br />Revenue Engine<br />System
                  </h3>
                </div>
                {/* Radar Orbit Visual (No multi-person avatars) */}
                <div className={styles.bentoRadarWrapper} aria-hidden="true">
                  <svg className={styles.bentoRadarArcs} viewBox="0 0 240 180" fill="none">
                    <circle cx="230" cy="170" r="60" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.3" />
                    <circle cx="230" cy="170" r="110" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.25" />
                    <circle cx="230" cy="170" r="160" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.2" />
                    <circle cx="230" cy="170" r="210" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.15" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── 2. THE PROBLEM ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>More Activity Is Not the Answer</h2>
            <div className={styles.prose}>
              <p>
                Most companies do not have a marketing problem. They have a systems problem: no clear positioning, no repeatable acquisition engine, no pricing that converts, no CRM that tells them what is actually working, and no path from a closed deal to an expanded one. Running more ads or publishing more content on top of a broken system just produces more expensive noise.
              </p>
              <div className={styles.pullQuote}>
                <p>GTM Engineering fixes the system first.</p>
              </div>
              <p>
                I align market, positioning, ICP, acquisition, conversion, activation, retention, and revenue into a single connected engine. Every dollar and hour spent afterward compounds instead of leaking out.
              </p>
            </div>
          </div>

          {/* ── 3. THE STRATA ADVANTAGE (AEO INTEGRATION) ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>The Answer Engine Advantage</h2>
            <div className={styles.prose}>
              <p>
                Traditional agencies buy traffic. Strata builds infrastructure that algorithms understand.
              </p>
              {/* [PENDING VICTORY APPROVAL] */}
              <p>
                The autonomous AEO pipeline runs in sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, and Headless CMS Deployment, plus automated internal link maintenance on every publish. I deploy the pipeline and measure citation lift on your site. Autonomous AEO is bundled inside GTM Build with ninety days of managed operation included, with no separate software fee.
              </p>
            </div>
          </div>

          {/* ── 4. THE SYSTEM FRAMEWORK ── */}
          <FrameworkDiagram />

          {/* ── 5. SERVICE PILLARS ── */}
          <div className={styles.sectionHead} id="service-pillars">
            <h2 className={styles.sectionTitle}>The Infrastructure Layer</h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 32, maxWidth: 580 }}>
              Seven service pillars. Each addresses a distinct system failure. Select any pillar to read the full methodology, deliverables, and expected outputs for that practice area.
            </p>
            <div className={styles.pillarList}>
              {PILLARS.map((pillar) => {
                const cardContent = (
                  <>
                    <div className={styles.pillarNum}>{pillar.num}</div>
                    <div className={styles.pillarBody}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <h3 className={styles.pillarTitle} style={{ marginBottom: 0 }}>{pillar.title}</h3>
                        {pillar.tag && (
                          <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 9,
                            letterSpacing: '0.12em',
                            color: '#0a0a0a',
                            background: 'var(--accent)',
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontWeight: 700,
                            textTransform: 'uppercase' as const,
                            flexShrink: 0,
                          }}>
                            {pillar.tag}
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 12, fontStyle: 'italic' }}>
                        {pillar.hook}
                      </p>
                      <div className={styles.pillarDesc}>
                        <p>{pillar.summary}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, flexWrap: 'wrap' as const, gap: 10 }}>
                        <div className={styles.pillarKpi}>KPI: {pillar.kpi}</div>
                        {pillar.href && (
                          <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 11,
                            color: 'var(--accent)',
                          }}>
                            Full methodology →
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )

                if (pillar.href) {
                  return (
                    <Link
                      key={pillar.num}
                      href={pillar.href}
                      className={styles.pillarItem}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      {cardContent}
                    </Link>
                  )
                }

                return (
                  <div key={pillar.num} className={styles.pillarItem}>
                    {cardContent}
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── 6. ENGAGEMENT MODELS (CANONICAL 5 OFFERS) ── */}
          <div className={styles.sectionHead} id="engagement-models">
            <h2 className={styles.sectionTitle}>Five Canonical Engagements. Zero Indefinite Retainers.</h2>
            {/* [PENDING VICTORY APPROVAL] */}
            <p className={styles.sectionDesc}>
              Every engagement enters through the 24-Hour GTM Teardown, which routes either to the Diagnostic Audit or, for pre-product founders, to the Launch Package. From the Diagnostic Audit, qualifying teams move to the GTM Build, and at Build handover may continue into the Fractional GTM Engineer retainer. The Fractional retainer is terminal continuity for a system Strata built, on a fixed three-month term renewed only by a new written three-month agreement. A Launch Package graduate who later wants ongoing help takes the teardown again once they have a validated MVP, then the Diagnostic Audit, then the GTM Build.
            </p>
            
            {/* QUALIFICATION FILTER */}
            <div className={styles.qualificationBlock}>
              <div className={styles.qualificationGrid}>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Entry Point</div>
                  <div className={styles.qualValue}>24-Hour GTM Teardown (One business day)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Paid GTM Entry</div>
                  <div className={styles.qualValue}>Diagnostic Audit ($3,000, Two to three weeks)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Pre-Product Feeder</div>
                  <div className={styles.qualValue}>Launch Package (from $7,500: Recommended price, to be costed before publication; 0% equity)</div>
                </div>
              </div>
            </div>

            <div className={styles.engagementGrid}>
              {/* 1. 24-Hour GTM Teardown */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>01 / ENTRY POINT</span>
                  <span className={styles.phasedBadge}>ONE BUSINESS DAY</span>
                </div>
                <div className={styles.engagementCardTitle}>24-Hour GTM Teardown</div>
                <div className={styles.engagementCardDesc}>
                  Written teardown delivered in one business day. Names the most visible structural leaks across Strata&apos;s eight nodes and states whether a deeper audit is warranted.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Duration:</strong> One business day (no price stated).
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Written Leak Review</span>
                  <span className={styles.deliverablePill}>8-Node Scoring</span>
                  <span className={styles.deliverablePill}>Clear Next-Step Outcome</span>
                </div>
                <Link href="/#diagnostic-form" className={styles.phasedLink}>
                  Request 24-Hour GTM Teardown →
                </Link>
              </div>

              {/* 2. Diagnostic Audit */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>02 / $3,000</span>
                  <span className={styles.phasedBadge}>TWO TO THREE WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Diagnostic Audit: $3,000</div>
                <div className={styles.engagementCardDesc}>
                  Paid entry point to all GTM work. Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage. Delivers a prioritised friction ledger.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Duration:</strong> Two to three weeks. Fixed price: $3,000.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Pipeline &amp; Win/Loss Audit</span>
                  <span className={styles.deliverablePill}>ICP &amp; Pricing Review</span>
                  <span className={styles.deliverablePill}>Prioritised Friction Ledger</span>
                </div>
                <Link href="/services/gtm-engineering/diagnostic" className={styles.phasedLink}>
                  Inspect Diagnostic Scope →
                </Link>
              </div>

              {/* 3. GTM Build */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>03 / CORE BUILD</span>
                  <span className={styles.phasedBadge}>EIGHT TO THIRTEEN WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>
                  GTM Build: Starting at $15,000
                </div>
                <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent)', margin: '0 0 12px' }}>
                  Recommended price, to be costed before publication (exact fixed fee quoted in the audit)
                </p>
                <div className={styles.engagementCardDesc}>
                  Three pillars: Category Positioning, RevOps Automation, and Autonomous AEO. Handover of full operational ownership plus AEO deployment with ninety days of managed operation included.
                </div>
                {/* [PENDING VICTORY APPROVAL] */}
                <div className={styles.bestForBox}>
                  <strong>AEO Pipeline &amp; Day 91 Rule:</strong> The pipeline runs Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, and Headless CMS Deployment, plus link maintenance: &ldquo;I deploy the pipeline and measure citation lift on your site.&rdquo; After ninety days of managed operation, you own the deployed assets (schema, content, CMS integrations, engine configuration) and operate them paying your own API costs, or continue on the Fractional retainer. No separate software fee exists.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Category Positioning</span>
                  <span className={styles.deliverablePill}>RevOps Automation</span>
                  <span className={styles.deliverablePill}>Autonomous AEO (90d Managed)</span>
                </div>
                <Link href="/pricing" className={styles.phasedLink}>
                  View Full Pricing &amp; Day 91 Terms →
                </Link>
              </div>

              {/* 4. Fractional GTM Engineer */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>04 / POST-BUILD CONTINUITY</span>
                  <span className={styles.phasedBadge}>FIXED THREE-MONTH TERM</span>
                </div>
                <div className={styles.engagementCardTitle}>
                  Fractional GTM Engineer: $5,000 per month
                </div>
                <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent)', margin: '0 0 12px' }}>
                  Recommended price, to be costed before publication
                </p>
                <div className={styles.engagementCardDesc}>
                  Available only after a GTM Build. Terminal continuity for a system Strata built, on a fixed three-month term, renewable only by a new written agreement.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Term:</strong> Fixed three-month term, renewable only by a new written agreement.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Build Graduates Only</span>
                  <span className={styles.deliverablePill}>Fixed 3-Month Term</span>
                  <span className={styles.deliverablePill}>New Written Agreement to Renew</span>
                </div>
                <Link href="/services/gtm-engineering/engagement-models" className={styles.phasedLink}>
                  Compare GTM Offers →
                </Link>
              </div>

              {/* 5. Launch Package */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>05 / PRE-PRODUCT FOUNDERS</span>
                  <span className={styles.phasedBadge}>FOUR TO SIX WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>
                  Launch Package: from $7,500
                </div>
                <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent)', margin: '0 0 12px' }}>
                  Recommended price, to be costed before publication
                </p>
                <div className={styles.engagementCardDesc}>
                  For pre-product founders. Bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, plus market intelligence dossier and ninety-day Africa-first acquisition roadmap. Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed.
                </div>
                {/* [PENDING VICTORY APPROVAL] */}
                <div className={styles.bestForBox}>
                  <strong>Managed Engine Distinction:</strong> Includes the AEO structured data graph on the website, not the managed engine. A Launch client who wants the managed engine takes the GTM path after a validated MVP.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Bespoke Website &amp; AEO Graph</span>
                  <span className={styles.deliverablePill}>Market Intelligence Dossier</span>
                  <span className={styles.deliverablePill}>90-Day Roadmap · 0% Equity</span>
                </div>
                <Link href="/services/launch-studio" className={styles.phasedLink}>
                  Explore Launch Package →
                </Link>
              </div>
            </div>

            {/* ── TEARDOWN 8 NODES, DECISION TABLE & AUDIT-TO-BUILD 5-ITEM RULE ── */}
            <div className={styles.qualificationBlock} style={{ marginTop: 36 }}>
              <h3 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>
                24-Hour GTM Teardown: Eight Nodes, Leak Counting &amp; Decision Table
              </h3>
              <p style={{ margin: '0 0 12px', fontSize: 14.5, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                <strong>Eight nodes:</strong> Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue. <strong>Counting rule:</strong> one leak is one named gap against one node, counted at most once per node, maximum eight. Example: &ldquo;Positioning node: the homepage doesn&apos;t state who the product is for&rdquo; counts as one leak.
              </p>
              {/* [PENDING VICTORY APPROVAL] */}
              <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                Every teardown checks company stage before leak count and closes with one of four written endings under three rules: (a) pre-product founders with no validated MVP receive the Launch Package (from $7,500, Recommended price, to be costed before publication, four to six weeks, valid 14 days via [Booking link to be supplied by Victory]), regardless of leak count; (b) validated-MVP companies at Seed to Series B with 3 or more leaks receive the Diagnostic Audit ($3,000, two to three weeks, valid 7 days via [Booking link to be supplied by Victory]), while those with fewer than 3 leaks receive a plain statement that no audit is warranted and close with no offer; and (c) validated-MVP companies outside Seed to Series B (pre-seed with an MVP, Series C or later, or enterprise) receive a plain statement that they are not a fit for the current menu and close with no offer.
              </p>
              <h4 style={{ margin: '16px 0 8px', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
                Audit-to-Build Five-Item Rule &amp; Build-to-Fractional Handover
              </h4>
              <p style={{ margin: '0 0 10px', fontSize: 14.5, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                Every item in the Diagnostic Audit friction ledger is tagged to one pillar: <strong>Category Positioning</strong> (ICP fit, pricing), <strong>RevOps Automation</strong> (pipeline data, win and loss patterns, activation leakage), or <strong>Autonomous AEO</strong> (discoverability, schema, answer-engine visibility). 5 or more items across 2 or more pillars triggers the GTM Build at the fixed fee quoted in the audit, valid for 14 days via [Booking link to be supplied by Victory]. 5 or more items in only 1 pillar does NOT trigger the Build. 4 items spread across all 3 pillars does NOT trigger the Build. Otherwise the founder keeps the ledger and a fix list to run themselves and the engagement closes. At Build handover, the Fractional GTM Engineer retainer is offered at $5,000 per month (Recommended price, to be costed before publication) on a fixed three-month term.
              </p>
            </div>
          </div>

          {/* ── CASE STUDIES: SYSTEMIC EXECUTION ── */}
          <div className={styles.sectionHead} id="case-studies">
            <h2 className={styles.sectionTitle}>Case Studies: Systemic Execution</h2>
            <p className={styles.sectionDesc}>
              Empirical case studies demonstrating how Strata transforms technical platforms into scalable, predictable revenue engines. Select any case study to read the full technical teardown.
            </p>

            <div className={styles.caseStudyGrid}>
              {/* Case Study 1 */}
              <Link
                href="/services/gtm-engineering/case-studies/onedosh"
                className={styles.caseStudyCard}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className={styles.caseStudyCardHeader}>
                  <div className={styles.caseStudyTitleGroup}>
                    <div className={styles.caseStudyClient}>OneDosh: Stablecoin Remittance</div>
                    <div className={styles.caseStudySubhead}>HubSpot lifecycle modeling and sequence attribution architecture</div>
                  </div>
                  <div className={styles.caseStudyMetaGroup}>
                    <span className={styles.caseStudySectorBadge}>Stablecoin Remittance</span>
                    <span className={styles.caseStudyEngagement}>Strata GTM Practice</span>
                  </div>
                </div>
                <div className={styles.caseStudyColText} style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                  Rebuilt the HubSpot lifecycle model and attribution layer to isolate active transaction wallets from sign-up noise across corporate and consumer segments. Read the full case study at `/services/gtm-engineering/case-studies/onedosh`.
                </div>
                <div className={styles.caseStudyFooter}>
                  <span className={styles.caseStudyStackLabel}>Architecture: HubSpot CRM · Clay · Apollo · Custom Event Taxonomy</span>
                  <span className={styles.phasedLink}>Read Full Case Study →</span>
                </div>
              </Link>

              {/* Case Study 2 */}
              <Link
                href="/services/gtm-engineering/case-studies/cohorte"
                className={styles.caseStudyCard}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className={styles.caseStudyCardHeader}>
                  <div className={styles.caseStudyTitleGroup}>
                    <div className={styles.caseStudyClient}>Cohorte: Enterprise AI Sales</div>
                    <div className={styles.caseStudySubhead}>Outbound architecture for European enterprise technical leaders</div>
                  </div>
                  <div className={styles.caseStudyMetaGroup}>
                    <span className={styles.caseStudySectorBadge}>Enterprise AI Sales</span>
                    <span className={styles.caseStudyEngagement}>Strata GTM Practice</span>
                  </div>
                </div>
                <div className={styles.caseStudyColText} style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                  Engineered outbound architecture targeting European enterprise technical leaders (CTOs, CISOs) using Clay and custom CRM routing. Read the full case study at `/services/gtm-engineering/case-studies/cohorte`.
                </div>
                <div className={styles.caseStudyFooter}>
                  <span className={styles.caseStudyStackLabel}>Architecture: Clay · Apify · HubSpot CRM · LinkedIn Sales Navigator · Make</span>
                  <span className={styles.phasedLink}>Read Full Case Study →</span>
                </div>
              </Link>

              {/* Case Study 3 */}
              <Link
                href="/services/gtm-engineering/case-studies/orokii"
                className={styles.caseStudyCard}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className={styles.caseStudyCardHeader}>
                  <div className={styles.caseStudyTitleGroup}>
                    <div className={styles.caseStudyClient}>Orokii: Cross-Border Asset Engine</div>
                    <div className={styles.caseStudySubhead}>0-to-1 acquisition infrastructure and early market entry optimization</div>
                  </div>
                  <div className={styles.caseStudyMetaGroup}>
                    <span className={styles.caseStudySectorBadge}>Cross-Border Asset Engine</span>
                    <span className={styles.caseStudyEngagement}>Strata GTM Practice</span>
                  </div>
                </div>
                <div className={styles.caseStudyColText} style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                  Executed 0-to-1 acquisition infrastructure and funnel optimization during pre-launch and early market entry. Read the full case study at `/services/gtm-engineering/case-studies/orokii`.
                </div>
                <div className={styles.caseStudyFooter}>
                  <span className={styles.caseStudyStackLabel}>Architecture: Programmatic Outbound · Referral Architecture · Executive Dashboards</span>
                  <span className={styles.phasedLink}>Read Full Case Study →</span>
                </div>
              </Link>
            </div>
          </div>

          {/* ── THE FRAMEWORK ── */}
          <div className={styles.sectionHead} id="framework">
            <h2 className={styles.sectionTitle}>The Framework Behind Every Engagement</h2>
            <p className={styles.sectionDesc}>
              Every Strata engagement runs through the same 8-node architecture. Each pillar is a system component, not a standalone deliverable: they are designed to connect.
            </p>
            <FrameworkDiagram />
            <div style={{ marginTop: '24px' }}>
              <a href="#how-it-works" className={styles.ctaBtnGhost} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                See how it works in practice →
              </a>
            </div>
          </div>

          {/* ── 7. HOW IT WORKS ── */}
          <div className={styles.sectionHead} id="how-it-works">
            <h2 className={styles.sectionTitle}>From Diagnosis to Repeatable Revenue</h2>
            <p className={styles.sectionDesc}>
              A structured 8 to 13 week engineering cadence designed to remove commercial friction, stand up systems infrastructure, and activate predictable pipeline.
            </p>

            <div className={styles.phasedTimelineGrid}>
              {/* Step 01 */}
              <Link href="/services/gtm-engineering/diagnostic" className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>01</span>
                  <span className={styles.phasedBadge}>WEEKS 1 TO 3</span>
                </div>
                <h4>Diagnose &amp; Architect</h4>
                <p>Confirm commercial baseline, lock ICP and positioning, and audit pricing architecture against key competitors.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>ICP Matrix</span>
                  <span className={styles.deliverablePill}>Pricing Audit</span>
                  <span className={styles.deliverablePill}>Positioning Spec</span>
                </div>
                <div className={styles.phasedLink}>
                  Read diagnostic methodology →
                </div>
              </Link>

              {/* Step 02 */}
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>02</span>
                  <span className={styles.phasedBadge}>WEEKS 4 TO 7</span>
                </div>
                <h4>Build &amp; Integrate</h4>
                <p>Stand up custom CRM pipelines, automated deal qualification systems, and proof reference infrastructure.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>CRM Architecture</span>
                  <span className={styles.deliverablePill}>Lead Scoring</span>
                  <span className={styles.deliverablePill}>Proof Engine</span>
                </div>
                <div className={styles.phasedMeta}>
                  Outcome: End-to-end deal tracking live
                </div>
              </div>

              {/* Step 03 */}
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>03</span>
                  <span className={styles.phasedBadge}>WEEKS 8+</span>
                </div>
                <h4>Activate &amp; Scale</h4>
                <p>Deploy outbound and partner acquisition loops, establish revenue metrics, and build weekly operating cadence.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Acquisition Playbooks</span>
                  <span className={styles.deliverablePill}>Partner Loops</span>
                  <span className={styles.deliverablePill}>Growth Rhythm</span>
                </div>
                <div className={styles.phasedMeta}>
                  Outcome: Repeatable pipeline engine
                </div>
              </div>
            </div>
          </div>

          {/* ── 8. WHO THIS IS FOR ── */}
          <div className={styles.sectionHead} id="who-this-is-for">
            <h2 className={styles.sectionTitle}>Who this is for</h2>
            <p className={styles.sectionDesc}>
              I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks. The Launch Package is a feeder branch for pre-product founders, not a second primary customer.
            </p>
            <p className={styles.sectionDesc}>
              Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff: the intake form collects it for context, not as a cutoff.
            </p>
            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>WHO THIS IS FOR</div>
                <ul>
                  <li>Technical founders, or first GTM hires, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP</li>
                  <li>The product works, and the pipeline leaks</li>
                  <li>Feeder branch: pre-product founders route into the Launch Package, not GTM Engineering</li>
                  <li>No geography or revenue cutoff: Strata works across Africa, Europe, the UK, and North America, and intake collects annual revenue for context only</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.bad}`} id="who-this-is-not-for">
                <h3 className={styles.contrastCellLabel} style={{ margin: '0 0 12px' }}>Who this is not for</h3>
                <ol style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 10 }}>
                  <li>Teams that only want one-off campaign execution.</li>
                  <li>Founders not willing to change processes on the basis of evidence.</li>
                  <li>Pre-product companies from GTM Engineering. Pre-product founders belong in the Launch Package, not in GTM Engineering.</li>
                  <li>Funded enterprises entering new jurisdictions.</li>
                  <li>Buyers who want standalone AEO software.</li>
                  <li>Companies outside Seed to Series B with a validated MVP (pre-seed with an MVP, Series C or later, or enterprise).</li>
                  <li>B2B companies outside SaaS, fintech and payments, and AI.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* ── 9. FAQ ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqAccordion}>
              {GTM_ENGINEERING_FAQS.map((faq) => (
                <details key={faq.id} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    {faq.question}
                    <span className={styles.faqIcon}>+</span>
                  </summary>
                  <div className={styles.faqAnswer}>
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <Link href="/faq" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', textDecoration: 'none' }}>
                View All Platform &amp; Practice FAQs in Knowledge Base →
              </Link>
            </div>
          </div>

        </div>

        {/* ── 10. FINAL CTA ── */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            Every Engagement Starts With the 24-Hour GTM Teardown.
          </h2>
          <p className={styles.ctaSubtext}>
            Submit your public website and short brief. I score it against eight nodes and return a written teardown in one business day with a clear Decision Table outcome.
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary} id="cta-footer-diagnostic">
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
