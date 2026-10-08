import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import styles from './gtm.module.css'
import FrameworkDiagram from './FrameworkDiagram'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'GTM Engineering Services | Architectural Revenue Engines | Strata',
  description:
    'Full-scale GTM engineering: audit, positioning, pricing, acquisition, and revenue systems for founders ready to build repeatable growth, not more marketing activity.',
  keywords: [
    'GTM Engineering',
    'Go-to-Market Infrastructure',
    'Enterprise Revenue Systems',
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
    'A full-stack GTM engineering practice covering diagnostic audit, ICP development, positioning, competitive intelligence, revenue systems, acquisition, and lifecycle retention for B2B companies in fintech, payments, and AI.',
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

const LD_FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "How does GTM Engineering relate to Strata's other offerings?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'GTM Engineering is a distinct practice within Strata. While our core platform focuses on AEO and autonomous content authority, the GTM Engineering team builds the broader revenue systems required to convert that authority into pipeline.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is GTM Engineering different from hiring a marketing agency?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Marketing agencies optimise for campaign activity and lead volume. GTM Engineering optimises for system architecture: we build the CRM workflows, pricing structures, and positioning logic required for revenue to scale efficiently.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you work with early-stage or only growth-stage companies?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We work with companies that have a validated product and early pipeline data. If you are an idea-stage or pre-product founder who needs an MVP, business website, and initial market entry strategy, explore our Launch Studio practice at /services/launch-studio.',
      },
    },
    {
      '@type': 'Question',
      name: 'What industries does Strata specialise in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our core expertise is in deeply technical B2B infrastructure: fintech, payments, B2B AI, and logistics-adjacent platforms, with specific fluency in African and emerging market operations.',
      },
    },
    {
      '@type': 'Question',
      name: 'What needs to be in place before starting GTM Engineering?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You need an active product, a baseline of historical pipeline data (even if messy), and a commitment from leadership to restructure processes based on evidence.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long until we see results from GTM Engineering?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The diagnostic phase completes in weeks 1–3. System build-out occurs in weeks 4–7. Early conversion improvements typically surface within the first 60 days of the new system going live.',
      },
    },
  ],
}

// ── Service Pillars ───────────────────────────────────────────────────────────
// href: null = sub-page not yet live (card renders as static div, not a link)

const PILLARS = [
  {
    num: '01',
    title: 'The Diagnostic Audit',
    hook: 'Stop guessing why deals stall. Look at the ledger.',
    summary: 'A forensic audit of pipeline velocity, conversion rates, sales cycle length, and loss reasons. The output is a prioritised breakdown of the exact friction points blocking scale.',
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
    summary: "Outbound systems built around named target accounts, demand-generation tied to the ICP's real search behaviour, and partnership/referral programs with distributors who already have buyer trust.",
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

const FAQS = [
  {
    q: "How does this relate to Strata's other offerings?",
    a: "GTM Engineering is a distinct practice within Strata. While our core platform focuses on AEO and autonomous content authority, the GTM Engineering team builds the broader revenue systems required to convert that authority into pipeline.",
  },
  {
    q: 'How is this different from hiring a marketing agency?',
    a: 'Marketing agencies optimise for campaign activity and lead volume. GTM Engineering optimises for system architecture: we build the CRM workflows, pricing structures, and positioning logic required for revenue to scale efficiently.',
  },
  {
    q: 'Do you work with early-stage or only growth-stage companies?',
    a: (
      <>
        We work with companies that have a validated product and early pipeline data. If you are an idea-stage or pre-product founder who needs an MVP, business website, and initial market entry strategy, explore our{' '}
        <Link href="/services/launch-studio" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
          Launch Studio practice →
        </Link>
      </>
    ),
  },
  {
    q: 'What industries do you specialise in?',
    a: 'Our core expertise is in deeply technical B2B infrastructure: fintech, payments, B2B AI, and logistics-adjacent platforms, with specific fluency in African and emerging market operations.',
  },
  {
    q: 'What do I need to have in place before starting?',
    a: 'You need an active product, a baseline of historical pipeline data (even if messy), and a commitment from leadership to restructure processes based on evidence.',
  },
  {
    q: 'How long until we see results?',
    a: 'The diagnostic phase completes in weeks 1–3. System build-out occurs in weeks 4–7. Early conversion improvements typically surface within the first 60 days of the new system going live.',
  },
]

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
                A full-scale GTM engineering practice for B2B founders ready to replace disconnected marketing activity with a repeatable, compounding revenue architecture.
              </p>
              <div className={styles.templateCtaRow}>
                <a
                  href="mailto:sales@aeostrata.com"
                  className={styles.templatePillBtn}
                  id="cta-hero-diagnostic"
                >
                  <span>Get a GTM Diagnostic</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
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
                  Enterprise sales cycle compression through structured ICP qualification.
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
                  alt="Enterprise Growth Leader"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className={styles.bentoImgCover}
                />
              </div>

              {/* Card 6: Bottom Right (Wide Card with Radar Orbit Avatars) */}
              <div className={styles.bentoWideCard}>
                <div className={styles.bentoWideText}>
                  <h3 className={styles.bentoWideTitle}>
                    The 8-Node<br />Revenue Engine<br />System
                  </h3>
                </div>
                {/* Radar Orbit Visual with 3 floating avatars */}
                <div className={styles.bentoRadarWrapper} aria-hidden="true">
                  <svg className={styles.bentoRadarArcs} viewBox="0 0 240 180" fill="none">
                    <circle cx="230" cy="170" r="60" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.3" />
                    <circle cx="230" cy="170" r="110" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.25" />
                    <circle cx="230" cy="170" r="160" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.2" />
                    <circle cx="230" cy="170" r="210" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.15" />
                  </svg>
                  {/* Floating Avatar 1 */}
                  <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos1}`}>
                    <Image src="/studio-avatar-1.jpg" alt="RevOps Leader" width={36} height={36} className={styles.bentoAvatarImg} />
                  </div>
                  {/* Floating Avatar 2 */}
                  <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos2}`}>
                    <Image src="/studio-avatar-2.jpg" alt="Enterprise Executive" width={36} height={36} className={styles.bentoAvatarImg} />
                  </div>
                  {/* Floating Avatar 3 */}
                  <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos3}`}>
                    <Image src="/studio-avatar-3.jpg" alt="Commercial Architect" width={36} height={36} className={styles.bentoAvatarImg} />
                  </div>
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
                We align market, positioning, ICP, acquisition, conversion, activation, retention, and revenue into a single connected engine. Every dollar and hour spent afterward compounds instead of leaking out.
              </p>
            </div>

            {/* Empirical Proof Metric Bar */}
            <div className={styles.statStrip} style={{ marginTop: 40 }}>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>-25%</div>
                <div className={styles.statStripLabel}>Capital waste reduction via cohort attribution</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>-30%</div>
                <div className={styles.statStripLabel}>Enterprise sales cycle reduction</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>3.5%</div>
                <div className={styles.statStripLabel}>C-Suite positive cold reply benchmark</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>+20%</div>
                <div className={styles.statStripLabel}>YoY user acquisition in 0-to-1 launch phase</div>
              </div>
            </div>
          </div>

          {/* ── 3. THE STRATA ADVANTAGE (AEO INTEGRATION) ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>The Answer Engine Advantage</h2>
            <div className={styles.prose}>
              <p>
                Traditional agencies buy traffic. Strata builds infrastructure that algorithms understand.
              </p>
              <p>
                GTM Engineering connects directly to our core Answer Engine Optimization (AEO) practice. We do not just build your positioning and pricing. We structure your entire revenue system into machine-readable knowledge graphs. When institutional capital queries AI engines for infrastructure solutions, your platform surfaces as the definitive, zero-click answer.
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

          {/* ── 6. ENGAGEMENT MODELS ── */}
          <div className={styles.sectionHead} id="engagement-models">
            <h2 className={styles.sectionTitle}>Three Ways to Work Together</h2>
            <p className={styles.sectionDesc}>
              Flexible commercial models designed for your stage: all anchored by the same diagnostic audit process to guarantee strategic alignment before building.
            </p>
            
            {/* QUALIFICATION FILTER */}
            <div className={styles.qualificationBlock}>
              <div className={styles.qualificationGrid}>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Entry Point</div>
                  <div className={styles.qualValue}>Diagnostic Audit ($3,000 USD)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Target Stage</div>
                  <div className={styles.qualValue}>Validated MVP or Seed to Series B</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Core Focus</div>
                  <div className={styles.qualValue}>Repeatable Revenue Architecture</div>
                </div>
              </div>
            </div>

            <div className={styles.engagementGrid}>
              {/* Card 1 */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>PROJECT BASED</span>
                  <span className={styles.phasedBadge}>8 TO 13 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>1. GTM Engineering Build</div>
                <div className={styles.engagementCardDesc}>
                  A defined, phased engagement to diagnose your commercial system and build high-priority pillars: audit, positioning, pricing, and infrastructure with handoff training.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders who want the system built and handed off with complete team enablement.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Diagnostic Audit</span>
                  <span className={styles.deliverablePill}>Pillar Infrastructure</span>
                  <span className={styles.deliverablePill}>Team Training</span>
                </div>
                <Link href="/services/gtm-engineering/diagnostic" className={styles.phasedLink}>
                  Start with a Diagnostic →
                </Link>
              </div>

              {/* Card 2 */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>FRACTIONAL</span>
                  <span className={styles.phasedBadge}>ONGOING</span>
                </div>
                <div className={styles.engagementCardTitle}>2. Fractional GTM Engineer</div>
                <div className={styles.engagementCardDesc}>
                  Ongoing part-time ownership of the full GTM system (ICP, positioning, pricing, CRM, acquisition, and lifecycle loops) with direct execution, not just advice.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders who need hands-on system continuity and execution without a full-time hire.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Full GTM Ownership</span>
                  <span className={styles.deliverablePill}>Direct Execution</span>
                  <span className={styles.deliverablePill}>Weekly Rhythm</span>
                </div>
                <Link href="/services/gtm-engineering/diagnostic" className={styles.phasedLink}>
                  Start with a Diagnostic →
                </Link>
              </div>

              {/* Card 3 */}
              <div className={styles.engagementCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.engagementBadge}>FULL TIME</span>
                  <span className={styles.phasedBadge}>EMBEDDED</span>
                </div>
                <div className={styles.engagementCardTitle}>3. Embedded Revenue Lead</div>
                <div className={styles.engagementCardDesc}>
                  A defined mandate with revenue and pipeline accountability, embedded inside your team to build and scale your permanent GTM capabilities.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Companies with validated pipeline needing a dedicated, accountable system owner.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Revenue Accountability</span>
                  <span className={styles.deliverablePill}>Embedded Placement</span>
                  <span className={styles.deliverablePill}>Scale Mandate</span>
                </div>
                <Link href="/services/gtm-engineering/diagnostic" className={styles.phasedLink}>
                  Start with a Diagnostic →
                </Link>
              </div>
            </div>
          </div>

          {/* ── CASE STUDIES: PROOF OF SYSTEMIC EXECUTION ── */}
          <div className={styles.sectionHead} id="case-studies">
            <h2 className={styles.sectionTitle}>Case Studies: Proof of Systemic Execution</h2>
            <p className={styles.sectionDesc}>
              Empirical case studies demonstrating how Strata transforms early-stage and technical platforms into scalable, predictable revenue engines. Select any case study to read the full technical teardown.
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
                    <div className={styles.caseStudyClient}>Stablecoin Remittance Platform</div>
                    <div className={styles.caseStudySubhead}>Rebuilding Revenue Infrastructure for Cross-Border Stablecoin Rails</div>
                  </div>
                  <div className={styles.caseStudyMetaGroup}>
                    <span className={styles.caseStudySectorBadge}>Cross-Border Payments</span>
                    <span className={styles.caseStudyEngagement}>Strata GTM Practice</span>
                  </div>
                </div>
                <div className={styles.caseStudyBodyGrid}>
                  <div className={styles.caseStudyColumn}>
                    <div className={styles.caseStudyColTitle}>The Challenge</div>
                    <div className={styles.caseStudyColText}>
                      Operating in a category where trust dictates survival, the platform lacked a coherent lifecycle model, defined market segments, and attribution to separate activated wallets from vanity signups.
                    </div>
                  </div>
                  <div className={styles.caseStudyColumn}>
                    <div className={styles.caseStudyColTitle}>The Systemic Solution</div>
                    <div className={styles.caseStudyColText}>
                      Strata re-architected HubSpot CRM lifecycle stages and sequence attribution. Deployed automated data enrichment pipelines (Clay and Apollo) to map TAM across three core segments and implemented custom event taxonomies.
                    </div>
                  </div>
                </div>
                <div className={styles.caseStudyResultBox}>
                  <div className={styles.caseStudyResultTitle}>Validated System Impact</div>
                  <div className={styles.caseStudyColText}>
                    Cut capital waste by 25% through cohort attribution clarity. Lifted user sign-up velocity by 18% within 90 days of system deployment.
                  </div>
                </div>
                <div className={styles.caseStudyFooter}>
                  <span className={styles.caseStudyStackLabel}>Architecture: HubSpot CRM · Clay · Apollo · Instantly · Custom UTM Taxonomy</span>
                  <span className={styles.phasedLink}>Read Full Teardown →</span>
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
                    <div className={styles.caseStudyClient}>Enterprise AI Infrastructure Startup</div>
                    <div className={styles.caseStudySubhead}>Engineering a Repeatable Outbound Engine for Enterprise AI Sales</div>
                  </div>
                  <div className={styles.caseStudyMetaGroup}>
                    <span className={styles.caseStudySectorBadge}>Enterprise B2B AI</span>
                    <span className={styles.caseStudyEngagement}>Strata GTM Practice</span>
                  </div>
                </div>
                <div className={styles.caseStudyBodyGrid}>
                  <div className={styles.caseStudyColumn}>
                    <div className={styles.caseStudyColTitle}>The Challenge</div>
                    <div className={styles.caseStudyColText}>
                      Selling RAG and LLM safety tools into European enterprise accounts required converting dense technical architecture into outbound messaging that converted without losing engineering authority.
                    </div>
                  </div>
                  <div className={styles.caseStudyColumn}>
                    <div className={styles.caseStudyColTitle}>The Systemic Solution</div>
                    <div className={styles.caseStudyColText}>
                      Constructed automated account tables (Clay and Apify) to tier 500 target European enterprises. Integrated HubSpot CRM, LinkedIn Sales Navigator, and Make for multi-channel demand workflows.
                    </div>
                  </div>
                </div>
                <div className={styles.caseStudyResultBox}>
                  <div className={styles.caseStudyResultTitle}>Validated System Impact</div>
                  <div className={styles.caseStudyColText}>
                    Shortened enterprise sales cycles by 30%. Achieved a 3.5% average positive reply rate from technical executive decision-makers on cold outbound.
                  </div>
                </div>
                <div className={styles.caseStudyFooter}>
                  <span className={styles.caseStudyStackLabel}>Architecture: Clay · Apify · HubSpot CRM · LinkedIn Sales Navigator · Make</span>
                  <span className={styles.phasedLink}>Read Full Teardown →</span>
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
                    <div className={styles.caseStudyClient}>Digital Cross-Border Asset Engine</div>
                    <div className={styles.caseStudySubhead}>Taking an Early-Stage Asset Engine from Beta to Venture Funded</div>
                  </div>
                  <div className={styles.caseStudyMetaGroup}>
                    <span className={styles.caseStudySectorBadge}>Digital Asset Rails</span>
                    <span className={styles.caseStudyEngagement}>Strata GTM Practice</span>
                  </div>
                </div>
                <div className={styles.caseStudyBodyGrid}>
                  <div className={styles.caseStudyColumn}>
                    <div className={styles.caseStudyColTitle}>The Challenge</div>
                    <div className={styles.caseStudyColText}>
                      Early-stage launch requiring 0-to-1 lead generation infrastructure, cross-functional operating rhythms across engineering, design, and marketing, and pipeline visibility for founders.
                    </div>
                  </div>
                  <div className={styles.caseStudyColumn}>
                    <div className={styles.caseStudyColTitle}>The Systemic Solution</div>
                    <div className={styles.caseStudyColText}>
                      Designed multi-channel outbound and referral infrastructure, led a 6-person squad to align beta-to-market execution, and built executive reporting models for capital deployment decisions.
                    </div>
                  </div>
                </div>
                <div className={styles.caseStudyResultBox}>
                  <div className={styles.caseStudyResultTitle}>Validated System Impact</div>
                  <div className={styles.caseStudyColText}>
                    Delivered 20% YoY user acquisition growth. Lifted landing page activation metrics by 15% and unlocked venture funding within 12 months.
                  </div>
                </div>
                <div className={styles.caseStudyFooter}>
                  <span className={styles.caseStudyStackLabel}>Architecture: Programmatic Outbound · Referral Architecture · Executive Dashboards · SEO</span>
                  <span className={styles.phasedLink}>Read Full Teardown →</span>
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
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Strategic Alignment</h2>
            <p className={styles.sectionDesc}>
              We work exclusively with teams where GTM Engineering delivers compounding enterprise value: we do not accept engagements outside our core focus.
            </p>
            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>WHO WE BUILD FOR</div>
                <ul>
                  <li>Founders with a working product and unproven GTM systems</li>
                  <li>Companies with real pipeline data but no visibility into it</li>
                  <li>Teams ready to narrow focus to their best market segment</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>NOT FOR</div>
                <ul>
                  <li>Pre-product companies still validating initial product build</li>
                  <li>Teams looking for one-off campaign execution only</li>
                  <li>Founders resistant to systemic, data-driven operational changes</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ── 9. FAQ ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqAccordion}>
              {FAQS.map((faq, index) => (
                <details key={index} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    {faq.q}
                    <span className={styles.faqIcon}>+</span>
                  </summary>
                  <div className={styles.faqAnswer}>
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>

        {/* ── 10. FINAL CTA ── */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            Your Product Deserves a Revenue System That Works as Hard as It Does.
          </h2>
          <p className={styles.ctaSubtext}>
            Start with a GTM Diagnostic. See exactly where your system is leaking before you spend another dollar fixing the wrong thing.
          </p>
          <div className={styles.ctaBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary} id="cta-footer-diagnostic">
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
