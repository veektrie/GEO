import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from './gtm.module.css'
import FrameworkDiagram from './FrameworkDiagram'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'GTM Engineering Services | Strata',
  description:
    'Full-scale GTM engineering: audit, positioning, pricing, acquisition, and revenue systems for founders ready to build repeatable growth, not more marketing activity.',
  openGraph: {
    title: 'GTM Engineering Services | Strata',
    description: 'Full-scale GTM engineering for founders ready to build repeatable growth.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Engineering' }],
  },
  twitter: {
    title: 'GTM Engineering Services | Strata',
    description: 'Build the system that turns product demand into repeatable, compounding revenue.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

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
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Acquisition & Partnership Systems', url: 'https://aeostrata.com/services/gtm-engineering/acquisition-partnerships' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lifecycle, Activation & Retention', url: 'https://aeostrata.com/services/gtm-engineering/lifecycle-retention' } },
    ],
  },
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
    a: 'We work with companies that have a validated product and early pipeline data. Pre-product teams should focus on initial validation. We step in when the system needs to scale.',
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

      <div className={styles.page}>

        {/* ── 1. HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>GTM ENGINEERING · STRATA</div>
          <h1 className={styles.heroTitle}>
            Your Product Works.<br />Your Revenue System Does Not. Yet.
          </h1>
          <p className={styles.heroSubtext}>
            GTM Engineering for founders who are done running more marketing activity and ready to build the system that turns product demand into repeatable, compounding revenue.
          </p>
          <div className={styles.heroBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary} id="cta-hero-diagnostic">
              Get a GTM Diagnostic
            </a>
            <Link href="#service-pillars" className={styles.ctaBtnGhost}>
              Explore the system ↓
            </Link>
          </div>
        </div>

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
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Three Ways to Work Together</h2>
            
            {/* QUALIFICATION FILTER */}
            <div className={styles.qualificationBlock}>
              <div className={styles.qualificationGrid}>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Diagnostic Audit Entry</div>
                  <div className={styles.qualValue}>$3,000 USD</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Minimum Stage</div>
                  <div className={styles.qualValue}>Validated MVP or Seed+</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Objective</div>
                  <div className={styles.qualValue}>Systemic Scale</div>
                </div>
              </div>
            </div>

            <div className={styles.engagementGrid}>
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardTitle}>1. Project-Based Build</div>
                <div className={styles.engagementCardDesc}>
                  A defined, phased engagement (typically 8–13 weeks) to diagnose the system and build the highest-priority pieces: audit, positioning, pricing, and the infrastructure to support them. Best for founders who want the system built and handed off with training.
                </div>
                <Link href="/services/gtm-engineering/engagement-models" className={styles.ctaBtnGhost}>
                  View model details →
                </Link>
              </div>
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardTitle}>2. Fractional Ownership</div>
                <div className={styles.engagementCardDesc}>
                  Ongoing part-time ownership of the full GTM system: ICP, positioning, pricing, CRM, acquisition, and lifecycle. We provide direct execution, not just recommendations. Best for founders who need continuity without a full-time hire.
                </div>
                <Link href="/services/gtm-engineering/engagement-models" className={styles.ctaBtnGhost}>
                  View model details →
                </Link>
              </div>
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardTitle}>3. Embedded Full-Time</div>
                <div className={styles.engagementCardDesc}>
                  A defined mandate with revenue and pipeline accountability, embedded inside your team. Best for companies that have validated enough pipeline and need a dedicated, accountable owner of the full system.
                </div>
                <Link href="/services/gtm-engineering/engagement-models" className={styles.ctaBtnGhost}>
                  View model details →
                </Link>
              </div>
            </div>
          </div>

          {/* ── 7. HOW IT WORKS ── */}
          <div className={styles.sectionHead} id="how-it-works">
            <h2 className={styles.sectionTitle}>From Diagnosis to Repeatable Revenue</h2>
            <div className={styles.timeline}>

              {/* Step 01 is clickable: links to the full Diagnostic page */}
              <Link
                href="/services/gtm-engineering/diagnostic"
                className={styles.timelineStep}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className={styles.timelineStepNum} style={{ color: 'var(--accent)' }}>01</div>
                <div className={styles.timelineStepContent}>
                  <h4>Diagnose (Weeks 1–3)</h4>
                  <p>
                    Confirm the real commercial baseline, lock the ICP and positioning, and audit pricing and competitors.{' '}
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                      Read the full diagnostic methodology →
                    </span>
                  </p>
                </div>
              </Link>

              <div className={styles.timelineStep}>
                <div className={styles.timelineStepNum}>02</div>
                <div className={styles.timelineStepContent}>
                  <h4>Build (Weeks 4–7)</h4>
                  <p>Stand up the CRM, qualification systems, and proof/reference infrastructure.</p>
                </div>
              </div>

              <div className={styles.timelineStep}>
                <div className={styles.timelineStepNum}>03</div>
                <div className={styles.timelineStepContent}>
                  <h4>Activate &amp; Scale (Weeks 8+)</h4>
                  <p>Launch acquisition and partnership channels, measure what works, and build the reporting cadence to keep scaling it.</p>
                </div>
              </div>

            </div>
          </div>

          {/* ── 8. WHO THIS IS FOR ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Strategic Alignment</h2>
            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>WHO WE BUILD FOR</div>
                <ul>
                  <li>Founders with a working product and unproven GTM systems</li>
                  <li>Companies with real pipeline data but no visibility into it</li>
                  <li>Teams ready to narrow focus to their best segment</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>NOT FOR</div>
                <ul>
                  <li>Pre-product companies still validating the build</li>
                  <li>Teams looking for one-off campaign execution only</li>
                  <li>Founders resistant to systemic, data-driven changes</li>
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
