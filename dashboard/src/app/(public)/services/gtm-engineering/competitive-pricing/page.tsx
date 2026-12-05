import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Competitive Intelligence & Pricing Strategy | Strata GTM Engineering',
  description:
    'Know exactly where you are stronger, where you are weaker, and what you can charge. Strata builds a full competitive positioning matrix and a pricing model calibrated to real willingness-to-pay data, not founder intuition.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/competitive-pricing',
  },
  openGraph: {
    title: 'Competitive Intelligence & Pricing Strategy | Strata GTM Engineering',
    description:
      'Pricing and positioning decisions made without competitive data leave money on the table or price out the buyers you actually want. Strata fixes both.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Competitive Intelligence & Pricing' }],
  },
  twitter: {
    title: 'Competitive Intelligence & Pricing Strategy | Strata',
    description: 'Price is not a number. It is a signal.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Competitive Intelligence & Pricing Strategy',
  serviceType: 'B2B Pricing Strategy and Competitive Analysis',
  description:
    'A structured competitive intelligence engagement covering product, pricing, distribution, and differentiation analysis across named competitors, combined with a pricing/packaging model designed around segment-specific willingness-to-pay data.',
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

const MATRIX_AXES = [
  {
    num: '01',
    title: 'Product Positioning',
    desc: 'Feature-by-feature and capability-by-capability comparison across your top five to eight named competitors. Identifies where you have genuine depth, where you are at parity, and where gaps exist that buyers notice before you do.',
  },
  {
    num: '02',
    title: 'Pricing & Packaging',
    desc: 'How competitors structure their pricing: per-seat, usage-based, flat-rate, tiered, or hybrid. Includes publicly available price points and inferred pricing from deal data where direct information is unavailable.',
  },
  {
    num: '03',
    title: 'Distribution & Channel Mix',
    desc: 'How competitors reach buyers: direct sales, product-led growth, channel partners, or content-driven inbound. Distribution advantages are often more durable than product advantages. They compound over time in ways that are difficult to replicate quickly.',
  },
  {
    num: '04',
    title: 'Claimed Differentiation',
    desc: 'What competitors say about themselves: the language, the claims, the proof points. Mapped against what buyers actually respond to, which is rarely the same as what vendors claim.',
  },
]

const PRICING_MODELS = [
  {
    num: '01',
    title: 'Per-Seat / Per-User',
    desc: 'Revenue scales with headcount. Predictable for both sides. Creates retention pressure as seat counts grow. Works well when value is tied to individual usage rather than organizational outcomes.',
  },
  {
    num: '02',
    title: 'Usage-Based',
    desc: 'Revenue scales with consumption. Lowers the entry barrier and aligns cost to value delivered. Requires strong activation: a customer who does not use the product does not pay, and also does not stay.',
  },
  {
    num: '03',
    title: 'Flat-Rate',
    desc: 'A single price for all features. Simple to sell, simple to understand. Often leaves significant revenue on the table from high-value accounts who would pay substantially more. Works best at the lower end of the market.',
  },
  {
    num: '04',
    title: 'Tiered / Packaged',
    desc: 'Multiple plans at different price points with differentiated feature sets. Creates a natural upgrade path and serves multiple segments from a single pricing structure. Requires careful feature gating: put the wrong capability in the wrong tier and the upgrade motion breaks.',
  },
]

const DELIVERABLES = [
  {
    icon: '◆',
    title: 'Competitive Positioning Matrix',
    desc: 'A structured comparison of your top five to eight named competitors across product, pricing, distribution, and differentiation. Identifies your genuine white space and the areas where competitive pressure is highest.',
  },
  {
    icon: '◎',
    title: 'Willingness-to-Pay Analysis',
    desc: 'A segment-by-segment read of what buyers in your priority ICP will pay, what they have paid to solve adjacent problems, and where price sensitivity clusters. Derived from deal data, loss analysis, and direct buyer research where available.',
  },
  {
    icon: '◈',
    title: 'Pricing Model Recommendation',
    desc: 'A structured recommendation on pricing architecture: which model fits your product, your segment, and your growth stage. Includes packaging structure, entry price, expansion triggers, and upgrade path design.',
  },
  {
    icon: '▣',
    title: 'Competitive Response Guide',
    desc: 'How to handle the specific competitive objections that arise in sales conversations: when a buyer mentions a named competitor, what to say and what evidence to reach for. Built from the intelligence gathered in the matrix, not from generic objection-handling theory.',
  },
]

const WTP_TABLE_ROWS = [
  { signal: 'Historical deal data', what: 'What buyers in your pipeline have already accepted or rejected at various price points' },
  { signal: 'Loss reason analysis', what: 'How many lost deals cited price as the primary reason vs. a post-rationalization of a different underlying objection' },
  { signal: 'Competitive pricing benchmarks', what: 'What the market currently accepts from comparable products at comparable stages' },
  { signal: 'Expansion revenue patterns', what: 'Where existing customers have voluntarily increased spend and the trigger that prompted each upgrade' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CompetitivePricingPage() {
  return (
    <>
      <Script
        id="ld-competitive-pricing"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Competitive Intelligence & Pricing Strategy</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · COMPETITIVE INTELLIGENCE & PRICING</div>
          <h1 className={styles.heroTitle}>
            Price Is Not a Number. It Is a Signal.
          </h1>
          <p className={styles.heroSubtext}>
            Pricing decisions made without competitive data produce one of two outcomes: you leave significant revenue on the table from buyers who would have paid more, or you price yourself past the segment you actually need to win first. Strata builds the competitive intelligence required to price with precision and position with authority.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary}>
              Book Your 24-Hour GTM Teardown
            </Link>
            <Link href="#competitive-matrix" className={styles.ctaBtnGhost}>
              See the methodology ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>5 to 8</div>
              <div className={styles.statStripLabel}>Named competitors mapped across four dimensions</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4</div>
              <div className={styles.statStripLabel}>Pricing model architectures evaluated per engagement</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4</div>
              <div className={styles.statStripLabel}>Structured deliverables covering intelligence and pricing design</div>
            </div>
          </div>

          {/* ── WHY THEY ARE CONNECTED ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Why Competitive Intelligence and Pricing Cannot Be Separated</h2>
            <div className={styles.prose}>
              <p>
                Most companies treat pricing and competitive analysis as separate exercises. Pricing is set in a finance or product meeting. Competitive analysis is handled by marketing. The two outputs rarely inform each other, and the result is a pricing model designed in a vacuum and competitive positioning that ignores the commercial reality of how the market is actually priced.
              </p>
              <div className={styles.pullQuote}>
                <p>Pricing set without competitive context is guesswork with a spreadsheet attached.</p>
              </div>
              <p>
                The decisions are structurally linked. Your pricing sends a signal about who the product is for. A price point that sits 40% above the market average signals enterprise positioning, whether or not your product and sales motion are built for that segment. A price point that sits 30% below the market signals a value play, which changes who takes your calls and how they evaluate you.
              </p>
              <p>
                Strata runs the competitive intelligence and the pricing design as a single engagement. The intelligence informs the pricing. The pricing is validated against the competitive context. Neither output is final until both are aligned.
              </p>
            </div>
          </div>

          {/* ── THE COMPETITIVE MATRIX ── */}
          <div className={styles.chapter} id="competitive-matrix">
            <h2 className={styles.chapterTitle}>The Competitive Intelligence Matrix</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              The matrix maps your five to eight named competitors across four structured dimensions. The output is not a feature comparison table for the sales team. It is a strategic read of where market pressure is highest, where the white space exists, and what the competitive context requires from your pricing and positioning.
            </p>
            <div className={styles.coverGrid}>
              {MATRIX_AXES.map((axis) => (
                <div key={axis.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{axis.num}</div>
                  <div className={styles.coverCardTitle}>{axis.title}</div>
                  <div className={styles.coverCardDesc}>{axis.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── PRICING MODEL ARCHITECTURE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Pricing Model Architecture</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Choosing a pricing model is not a preference. It is a structural decision that determines your expansion economics, your sales cycle dynamics, and your retention profile. Each model has a context where it works and a context where it breaks. Strata evaluates all four against your product, your segment, and your growth stage before making a recommendation.
            </p>
            <div className={styles.coverGrid}>
              {PRICING_MODELS.map((model) => (
                <div key={model.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{model.num}</div>
                  <div className={styles.coverCardTitle}>{model.title}</div>
                  <div className={styles.coverCardDesc}>{model.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── WTP RESEARCH METHOD ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>How Willingness-to-Pay Is Measured</h2>
            <div className={styles.prose}>
              <p>
                Willingness-to-pay is not a survey question. Asking buyers what they would pay produces answers shaped by anchoring bias and social pressure, not actual commercial behavior. Strata reads willingness-to-pay from four behavioral signals that reflect what buyers have actually done, not what they say they would do.
              </p>
            </div>
            <div className={styles.dataTable} style={{ marginTop: 24 }}>
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 2fr' }}>
                <div className={styles.dataTableHeaderCell}>Signal</div>
                <div className={styles.dataTableHeaderCell}>What It Reveals</div>
              </div>
              {WTP_TABLE_ROWS.map((row) => (
                <div key={row.signal} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 2fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.signal}</div>
                  <div className={styles.dataTableCell}>{row.what}</div>
                </div>
              ))}
            </div>
            <div className={styles.prose} style={{ marginTop: 24 }}>
              <p>
                The willingness-to-pay analysis is always run by segment, not across the full customer base. A founder segment and an enterprise procurement segment have fundamentally different price sensitivity profiles. Averaging them produces a price point that serves neither well.
              </p>
            </div>
          </div>

          {/* ── DELIVERABLES ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What the Engagement Delivers</h2>
            <div className={styles.prose}>
              <p>
                The competitive intelligence and pricing engagement produces four outputs. The matrix and the WTP analysis are the foundational intelligence. The pricing recommendation and competitive response guide are the operational tools built directly from that intelligence.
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

          {/* ── SYSTEM CONNECTION ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>How This Connects to the Full System</h2>
            <div className={styles.prose}>
              <p>
                The competitive intelligence matrix feeds directly into positioning: knowing what competitors claim determines what you cannot claim and what territory remains uncontested. The pricing model feeds directly into the CRM qualification criteria: your pricing structure determines which deals are worth pursuing at full sales-cycle cost and which should be routed through a lower-touch motion.
              </p>
              <p>
                Pricing also shapes the acquisition channel mix. A high average contract value justifies a direct outbound motion with a long nurture sequence. A low average contract value requires a product-led or content-led channel where the cost of acquisition stays proportional to the contract size. Neither decision is correct in the abstract. Both depend on knowing the number.
              </p>
              <div className={styles.pullQuote}>
                <p>The pricing model determines which acquisition strategy is financially rational.</p>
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
            Know Exactly Where You Are Stronger and What You Can Charge.
          </h2>
          <p className={styles.ctaSubtext}>
            Every engagement begins with the 24-Hour GTM Teardown, which evaluates your site and brief across eight structural nodes.
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary} id="cta-pricing-diagnostic">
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
