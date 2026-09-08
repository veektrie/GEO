import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './gtm.module.css'

export const metadata: Metadata = {
  title: 'GTM Engineering Services | Strata',
  description: 'Full-scale GTM engineering — audit, positioning, pricing, acquisition, and revenue systems for founders ready to build repeatable growth, not more marketing activity.',
  openGraph: {
    title: 'GTM Engineering Services | Strata',
    description: 'Full-scale GTM engineering for founders ready to build repeatable growth.',
  }
}

const PILLARS = [
  {
    title: '1. The Diagnostic Audit',
    hook: 'Stop guessing why deals stall. Look at the ledger.',
    problem: 'Founders build on assumptions. The CRM tells the actual truth about where revenue leaks.',
    included: 'A forensic audit of pipeline velocity, conversion rates, sales cycle length, and loss reasons. The output is a prioritized breakdown of the exact friction points blocking scale.',
    kpi: 'Time-to-clarity on where to invest next.'
  },
  {
    title: '2. ICP Development & Market Segmentation',
    hook: 'Stop selling to everyone. Find the segment that actually pays fastest and expands hardest.',
    problem: 'Companies often keep serving their first customer type long after a more profitable, easier-to-win segment has emerged.',
    included: 'Segment-by-segment analysis of buying triggers, decision-makers, objections, switching costs, and lifetime value, ranked by priority with reasoning.',
    kpi: 'Sales-cycle length and win rate by segment.'
  },
  {
    title: '3. Positioning & Messaging',
    hook: 'The claim that makes competitors irrelevant, not just a nicer tagline.',
    problem: 'Generic category language ("all-in-one platform," "AI-powered") makes companies interchangeable with every competitor saying the same thing.',
    included: 'A defensible positioning statement built from what you can uniquely own, translated into messaging for the website, sales conversations, and outbound.',
    kpi: 'Message-to-conversion lift on landing pages and sales calls.'
  },
  {
    title: '4. Competitive Intelligence & Pricing Strategy',
    hook: 'Know exactly where you\'re stronger, where you\'re weaker, and what you can charge.',
    problem: 'Pricing and positioning decisions made without real competitive data leave money on the table or price out the buyers you actually want.',
    included: 'A full competitive positioning matrix across product, pricing, distribution, and differentiation, plus a pricing/packaging model designed around your actual willingness-to-pay data.',
    kpi: 'Average contract value and demo-to-close rate.'
  },
  {
    title: '5. Revenue Systems: CRM, RevOps & Sales Infrastructure',
    hook: 'If you can\'t see your pipeline, you can\'t fix it.',
    problem: 'Deals get lost to follow-up gaps, forecasting is guesswork, and no one can say which channel or message actually produces revenue.',
    included: 'CRM architecture and pipeline-stage design, lead qualification and scoring systems, sales playbooks, and reporting cadences that give founders a real-time read on what\'s working.',
    kpi: 'Pipeline visibility and forecast accuracy.'
  },
  {
    title: '6. Acquisition & Partnership Systems',
    hook: 'Build the channels that bring in the right buyers, not just more traffic.',
    problem: 'Paid acquisition and cold outbound get expensive and slow without a lower-cost, higher-trust channel underneath them.',
    included: 'Outbound systems built around named target accounts, demand-generation and content systems tied to the ICP\'s real search behavior, and partnership/referral programs.',
    kpi: 'Cost per qualified lead and partner-sourced pipeline percentage.'
  },
  {
    title: '7. Lifecycle, Activation & Retention',
    hook: 'The system that turns a signed deal into an expanding, referenceable account.',
    problem: 'Most GTM investment stops at the close, leaving activation, retention, and expansion to chance.',
    included: 'Onboarding and activation sequencing, lifecycle/retention campaigns, expansion triggers, and a structured customer-reference and case-study program.',
    kpi: 'Net revenue retention and reference/review count.'
  }
]

const FAQS = [
  {
    q: 'How does this relate to Strata\'s other offerings?',
    a: 'GTM Engineering is a distinct practice within Strata. While our core platform focuses on AEO and autonomous content authority, the GTM Engineering team builds the broader revenue systems required to convert that authority into pipeline.'
  },
  {
    q: 'How is this different from hiring a marketing agency?',
    a: 'Marketing agencies optimize for campaign activity and lead volume. GTM Engineering optimizes for system architecture: we build the CRM workflows, pricing structures, and positioning logic required for revenue to scale efficiently.'
  },
  {
    q: 'Do you work with early-stage or only growth-stage companies?',
    a: 'We work with companies that have a validated product and early pipeline data. Pre-product teams should focus on initial validation. We step in when the system needs to scale.'
  },
  {
    q: 'What industries do you specialize in?',
    a: 'Our core expertise is in deeply technical B2B infrastructure: fintech, payments, B2B AI, and logistics-adjacent platforms, with specific fluency in emerging market operations.'
  },
  {
    q: 'What do I need to have in place before starting?',
    a: 'You need an active product, a baseline of historical pipeline data (even if messy), and a commitment from leadership to restructure processes based on evidence.'
  },
  {
    q: 'How long until we see results?',
    a: 'The diagnostic phase completes in weeks 1-3. System build-out occurs in weeks 4-7. Early conversion improvements typically surface within the first 60 days of the new system going live.'
  }
]

export default function GtmEngineeringPage() {
  return (
    <div className={styles.page}>
      {/* ── 1. HERO ── */}
      <div className={styles.hero}>
        <div className={styles.heroLabel}>GTM ENGINEERING</div>
        <h1 className={styles.heroTitle}>
          Your Product Works.<br />Your Revenue System Does Not. Yet.
        </h1>
        <p className={styles.heroSubtext}>
          GTM Engineering for founders who are done running more marketing activity and ready to build the system that turns product demand into repeatable, compounding revenue.
        </p>
        <div className={styles.heroBtns}>
          <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
            Get a GTM Diagnostic
          </a>
          <Link href="#how-it-works" className={styles.ctaBtnGhost}>
            See how it works ↗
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

        {/* ── 3. THE SYSTEM ── */}
        <div className={styles.frameworkFlow}>
          <div className={styles.frameworkNode}>Market</div>
          <div className={styles.frameworkNode}>Positioning</div>
          <div className={styles.frameworkNode}>ICP</div>
          <div className={styles.frameworkNode}>Acquisition</div>
          <div className={styles.frameworkNode}>Conversion</div>
          <div className={styles.frameworkNode}>Activation</div>
          <div className={styles.frameworkNode}>Retention</div>
          <div className={styles.frameworkNode}>Revenue</div>
        </div>

        {/* ── 4. SERVICE PILLARS ── */}
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>The Infrastructure Layer</h2>
          <div className={styles.pillarList}>
            {PILLARS.map((pillar, index) => (
              <div key={index} className={styles.pillarItem}>
                <div className={styles.pillarNum}>0{index + 1}</div>
                <div className={styles.pillarBody}>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <div className={styles.pillarDesc}>
                    <p><strong>Hook:</strong> {pillar.hook}</p>
                    <p><strong>The Friction:</strong> {pillar.problem}</p>
                    <p><strong>The Build:</strong> {pillar.included}</p>
                  </div>
                  <div className={styles.pillarKpi}>KPI: {pillar.kpi}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 5. ENGAGEMENT MODELS ── */}
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Three Ways to Work Together</h2>
          <div className={styles.engagementGrid}>
            <div className={styles.engagementCard}>
              <div className={styles.engagementCardTitle}>1. Project-Based Build</div>
              <div className={styles.engagementCardDesc}>
                A defined, phased engagement (typically 8–13 weeks) to diagnose the system and build the highest-priority pieces: audit, positioning, pricing, and the infrastructure to support them. Best for founders who want the system built and handed off with training.
              </div>
              <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnGhost}>Start with a Diagnostic</a>
            </div>
            <div className={styles.engagementCard}>
              <div className={styles.engagementCardTitle}>2. Fractional Ownership</div>
              <div className={styles.engagementCardDesc}>
                Ongoing part-time ownership of the full GTM system: ICP, positioning, pricing, CRM, acquisition, and lifecycle. We provide direct execution, not just recommendations. Best for founders who need continuity without a full-time hire.
              </div>
              <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnGhost}>Start with a Diagnostic</a>
            </div>
            <div className={styles.engagementCard}>
              <div className={styles.engagementCardTitle}>3. Embedded Full-Time</div>
              <div className={styles.engagementCardDesc}>
                A defined mandate with revenue and pipeline accountability, embedded inside your team. Best for companies that have validated enough pipeline and need a dedicated, accountable owner of the full system.
              </div>
              <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnGhost}>Start with a Diagnostic</a>
            </div>
          </div>
        </div>

        {/* ── 6. HOW IT WORKS ── */}
        <div className={styles.sectionHead} id="how-it-works">
          <h2 className={styles.sectionTitle}>From Diagnosis to Repeatable Revenue</h2>
          <div className={styles.timeline}>
            <div className={styles.timelineStep}>
              <div className={styles.timelineStepNum}>01</div>
              <div className={styles.timelineStepContent}>
                <h4>Diagnose (Weeks 1-3)</h4>
                <p>Confirm the real commercial baseline, lock the ICP and positioning, and audit pricing and competitors.</p>
              </div>
            </div>
            <div className={styles.timelineStep}>
              <div className={styles.timelineStepNum}>02</div>
              <div className={styles.timelineStepContent}>
                <h4>Build (Weeks 4-7)</h4>
                <p>Stand up the CRM, qualification systems, and proof/reference infrastructure.</p>
              </div>
            </div>
            <div className={styles.timelineStep}>
              <div className={styles.timelineStepNum}>03</div>
              <div className={styles.timelineStepContent}>
                <h4>Activate & Scale (Weeks 8+)</h4>
                <p>Launch acquisition and partnership channels, measure what works, and build the reporting cadence to keep scaling it.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── 7. WHO THIS IS FOR ── */}
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Strategic Alignment</h2>
          <div className={styles.contrastBox}>
            <div className={`${styles.contrastCell} ${styles.good}`}>
              <div className={styles.contrastCellLabel}>WHO WE BUILD FOR</div>
              <ul>
                <li>Founders with a working product and unproven GTM systems</li>
                <li>Companies with real pipeline data but no visibility</li>
                <li>Teams ready to narrow focus to their best segment</li>
              </ul>
            </div>
            <div className={`${styles.contrastCell} ${styles.bad}`}>
              <div className={styles.contrastCellLabel}>NOT FOR</div>
              <ul>
                <li>Pre-product companies still validating the build</li>
                <li>Teams looking for one-off campaign execution</li>
                <li>Founders resistant to systemic changes</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── 8. FAQ ── */}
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

      {/* ── 9. FINAL CTA ── */}
      <div className={styles.cta}>
        <h2 className={styles.ctaTitle}>Your Product Deserves a Revenue System That Works as Hard as It Does.</h2>
        <p className={styles.ctaSubtext}>
          Start with a GTM Diagnostic. See exactly where your system is leaking before you spend another dollar fixing the wrong thing.
        </p>
        <div className={styles.ctaBtns}>
          <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
            Book a GTM Diagnostic
          </a>
        </div>
      </div>

    </div>
  )
}
