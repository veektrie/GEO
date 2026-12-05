import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// SEO Metadata

export const metadata: Metadata = {
  title: 'ICP Development & Market Segmentation | Strata GTM Engineering',
  description:
    'Stop selling to the wrong buyer. Strata\'s ICP development framework segments your market by buying triggers, decision-maker structure, objection patterns, and lifetime value. Ranked by commercial priority.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/icp-segmentation',
  },
  openGraph: {
    title: 'ICP Development & Market Segmentation | Strata GTM Engineering',
    description:
      'Most companies are selling to the wrong buyer at the wrong price. Strata\'s segmentation framework surfaces the customer profile that pays fastest and expands hardest.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata ICP Development' }],
  },
  twitter: {
    title: 'ICP Development & Market Segmentation | Strata',
    description: 'The segment that pays fastest and expands hardest is rarely the one you started with.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'ICP Development & Market Segmentation',
  serviceType: 'Ideal Customer Profile Development',
  description:
    'Segment-by-segment analysis of buying triggers, decision-maker structure, objections, switching costs, and lifetime value. Output is a ranked ICP matrix and persona cards that replace assumption-based targeting with evidence-based focus.',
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

const ICP_DIMENSIONS = [
  {
    num: '01',
    title: 'Buying Triggers',
    desc: 'The specific internal events that make a company ready to buy: a funding round, a leadership change, a compliance deadline, a product launch. Generic outreach ignores triggers. Systems-level GTM is built around them.',
  },
  {
    num: '02',
    title: 'Decision-Maker Map',
    desc: 'Who approves the budget, who influences the decision, and who can veto it. Most B2B companies treat this as a single person. The actual structure is usually three to five people with conflicting priorities.',
  },
  {
    num: '03',
    title: 'Objection Matrix',
    desc: 'The real objections, by segment and deal size, not the polite ones. "We need to think about it" is a symptom. The actual blocker is identifiable, repeatable, and addressable once it is mapped.',
  },
  {
    num: '04',
    title: 'Switching Costs',
    desc: 'What it costs a buyer to leave their current solution: financially, operationally, and politically. Understanding this determines your entry strategy: complement first, replace second.',
  },
  {
    num: '05',
    title: 'Lifetime Value Ranking',
    desc: 'Which segments produce the highest total revenue over the relationship, not just the highest initial contract. Some of the most attractive first-year deals are the worst long-term customers.',
  },
]

const SEGMENT_OUTPUTS = [
  {
    icon: '◈',
    title: 'Scored Segment Table',
    desc: 'Every segment ranked across five commercial dimensions: time to close, average contract value, expansion potential, acquisition cost, and strategic fit. The ranking is data-derived, not intuition-based.',
  },
  {
    icon: '▣',
    title: 'ICP Persona Cards',
    desc: 'One card per priority segment: company profile, decision-maker roles, buying triggers, core objections, and the message that addresses each. These become the input for positioning, outbound, and sales playbook development.',
  },
  {
    icon: '◎',
    title: 'Deprioritization Rationale',
    desc: 'Segments that should be exited or paused, with a clear commercial argument for each. Knowing where not to sell is often more valuable than knowing where to sell.',
  },
  {
    icon: '◆',
    title: 'Priority Segment Brief',
    desc: 'A focused brief on the single highest-priority segment: where to find them, how to reach them, what to say, and what proof they require before they will act.',
  },
]

const SEGMENT_COMPARISON = [
  { dimension: 'Approach', assumption: 'Broad ICP based on first customers', strata: 'Data-ranked segments from live CRM and pipeline analysis' },
  { dimension: 'Output', assumption: 'A buyer persona with demographics', strata: 'A ranked segment matrix with commercial evidence per tier' },
  { dimension: 'Basis', assumption: 'Founder intuition and sales anecdotes', strata: 'Buying triggers, win/loss data, LTV calculation, switching cost mapping' },
  { dimension: 'Use case', assumption: 'Describes who might buy', strata: 'Determines where to focus every sales and marketing resource' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function IcpSegmentationPage() {
  return (
    <>
      <Script
        id="ld-icp"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>ICP Development & Market Segmentation</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · ICP & SEGMENTATION</div>
          <h1 className={styles.heroTitle}>
            Most Companies Are Selling to the Wrong Buyer. At the Wrong Price.
          </h1>
          <p className={styles.heroSubtext}>
            The segment you started with is rarely the segment you should be focused on now. Buying patterns shift. A more profitable, faster-closing cohort emerges, and companies keep ignoring it because they built their process around the first customer they ever won. Strata&apos;s ICP framework replaces that assumption with a ranked, evidence-based read of exactly where your commercial energy belongs.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary}>
              Book Your 24-Hour GTM Teardown
            </Link>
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
              <div className={styles.statStripNum}>5</div>
              <div className={styles.statStripLabel}>Commercial dimensions scored per segment</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>1</div>
              <div className={styles.statStripLabel}>Priority segment to focus on first, clearly identified</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4</div>
              <div className={styles.statStripLabel}>Structured output documents per engagement</div>
            </div>
          </div>

          {/* ── WHY ICP IS THE SECOND STEP ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Segment Problem Nobody Talks About</h2>
            <div className={styles.prose}>
              <p>
                Every company has an ICP. The problem is that most ICPs are descriptions of who has already bought, not an analysis of who should buy next. They are built from early customer data that reflects who was reachable, not who was optimal. And they are rarely updated as the product, the pricing, or the competitive landscape shifts.
              </p>
              <div className={styles.pullQuote}>
                <p>A stale ICP is not neutral. It actively directs resources toward the wrong buyers.</p>
              </div>
              <p>
                The consequence is a pipeline full of deals that are slow to close, hard to expand, and resistant to the standard objection-handling scripts. Not because the product is wrong. Because the segment targeting was never updated after the company figured out what it was actually building.
              </p>
              <p>
                Strata&apos;s ICP development process runs a current-state analysis of every active segment in your CRM, ranks them by commercial evidence, and produces a clear recommendation: where to focus, where to deprioritize, and why. The output informs every downstream system: positioning, outbound, pricing, and the sales playbook.
              </p>
            </div>
          </div>

          {/* ── THE FIVE DIMENSIONS ── */}
          <div className={styles.chapter} id="the-framework">
            <h2 className={styles.chapterTitle}>The Five Dimensions of the ICP Framework</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Each segment in your pipeline is evaluated across five structured dimensions. Together they produce a commercial score that ranks segments by their actual revenue potential, not their surface-level attractiveness.
            </p>
            <div className={styles.coverGrid}>
              {ICP_DIMENSIONS.map((dim) => (
                <div key={dim.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{dim.num}</div>
                  <div className={styles.coverCardTitle}>{dim.title}</div>
                  <div className={styles.coverCardDesc}>{dim.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── ASSUMPTION VS STRATA APPROACH ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Assumption-Based vs. Evidence-Based Segmentation</h2>
            <div className={styles.prose}>
              <p>
                Most ICP exercises are documentation exercises. A team writes down who they think the buyer is, based on the deals they remember closing. Strata&apos;s approach starts from the data and works backward. Every conclusion is traceable to a specific pipeline record, a win/loss interview, or a pricing response pattern.
              </p>
            </div>
            <div
              className={styles.dataTable}
              style={{ marginTop: 24 }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Assumption-Based</div>
                <div className={styles.dataTableHeaderCell}>Strata&apos;s Approach</div>
              </div>
              {SEGMENT_COMPARISON.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.assumption}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.strata}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── WHAT YOU RECEIVE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What the Segmentation Delivers</h2>
            <div className={styles.prose}>
              <p>
                The ICP engagement produces four documents. Each feeds directly into a downstream system: the scored segment table shapes positioning and pricing, the persona cards feed outbound and sales conversations, and the priority brief becomes the brief for every acquisition channel that follows.
              </p>
            </div>
            <div className={styles.deliverableList}>
              {SEGMENT_OUTPUTS.map((item) => (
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
            <h2 className={styles.chapterTitle}>Where ICP Clarity Connects in the System</h2>
            <div className={styles.prose}>
              <p>
                ICP development is not a standalone exercise. It is the input layer for every system that follows. Positioning is built around the priority segment&apos;s specific objections and buying triggers. Pricing is calibrated against their willingness-to-pay data. Outbound is written for their decision-maker structure. Lifecycle sequences are designed around their expansion patterns.
              </p>
              <p>
                Without a current, evidence-based ICP, every downstream system operates on assumptions. The CRM scores the wrong leads as high-priority. The sales playbook addresses the wrong objections. The positioning claims the wrong differentiation. ICP clarity is the prerequisite that makes all other work compound rather than conflict.
              </p>
              <div className={styles.pullQuote}>
                <p>The right segment, clearly defined, is worth more than any individual campaign ever will be.</p>
              </div>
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
            Every Engagement Begins With the 24-Hour GTM Teardown.
          </h2>
          <p className={styles.ctaSubtext}>
            ICP development is grounded in the Diagnostic Audit ($3,000, two to three weeks), unlocked via the 24-Hour GTM Teardown.
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary} id="cta-icp-diagnostic">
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
