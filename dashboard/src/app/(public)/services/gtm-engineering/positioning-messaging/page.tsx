import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../gtm.module.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Positioning & Messaging | Strata GTM Engineering',
  description:
    'Build a defensible market position, not just a cleaner tagline. Strata\'s positioning framework identifies what you can uniquely own and translates it into messaging that works across your website, sales conversations, and outbound sequences.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/positioning-messaging',
  },
  openGraph: {
    title: 'Positioning & Messaging | Strata GTM Engineering',
    description:
      'Generic category language makes companies interchangeable. Strata builds the positioning claim that makes competitors structurally irrelevant.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Positioning & Messaging' }],
  },
  twitter: {
    title: 'Positioning & Messaging | Strata',
    description: 'Positioning is not a tagline. It is a claim you can defend.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Positioning & Messaging',
  serviceType: 'B2B Positioning Strategy',
  description:
    'A structured positioning engagement covering competitive category analysis, unique ownership identification, and full messaging architecture across website, sales, and outbound channels, delivered by Victory Adugbo, Founding Partner and GTM Architect.',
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

const AUDIT_DIMENSIONS = [
  {
    num: '01',
    title: 'Category Language Audit',
    desc: 'Every claim on your current website and sales materials is reviewed against what your top five competitors say. Shared language is identified and removed from your positioning vocabulary.',
  },
  {
    num: '02',
    title: 'Competitive Differentiation Map',
    desc: 'Where you are genuinely stronger, where you are weaker, and where you are equivalent. Differentiation built on areas of genuine strength survives scrutiny. Differentiation built on marketing language does not.',
  },
  {
    num: '03',
    title: 'Unique Ownership Analysis',
    desc: 'The specific intersection of what you do well, what your priority ICP segment values most, and what your competitors cannot credibly claim. That intersection is the positioning territory you can own.',
  },
  {
    num: '04',
    title: 'Proof Inventory',
    desc: 'The evidence currently available to support your positioning claims: case studies, data points, customer language, and reference patterns. Positioning without proof is a hypothesis. I map what exists and what needs to be built.',
  },
]

const MESSAGING_LAYERS = [
  {
    num: '01',
    title: 'Website Messaging',
    desc: 'Hero headline, sub-headline, and key page copy built around the positioning statement. Not a redesign brief. A precise content update that changes the claim without disrupting the site structure.',
  },
  {
    num: '02',
    title: 'Sales Conversation Guide',
    desc: 'How to open, how to frame the problem, how to connect your differentiation to the specific friction the buyer described. Built for the decision-maker profile identified in the ICP work.',
  },
  {
    num: '03',
    title: 'Outbound Sequence Copy',
    desc: 'Cold and warm outbound messaging built from the positioning statement: subject lines, opening lines, and value propositions that reflect the specific buying trigger for each target segment.',
  },
  {
    num: '04',
    title: 'Objection-Handling Scripts',
    desc: 'The four to six most common objections your sales team faces, addressed from within the positioning framework. Objections do not disappear. They become navigable when the positioning is clear enough to absorb them.',
  },
]

const DELIVERABLES = [
  {
    icon: '◆',
    title: 'Positioning Statement',
    desc: 'A single, defensible claim: what you do, for whom, and why it cannot be said by your nearest competitor. This becomes the reference document every piece of messaging is checked against.',
  },
  {
    icon: '◎',
    title: 'Messaging Architecture',
    desc: 'A structured messaging document covering website, sales conversation, outbound, and objection-handling layers. Each layer adapts the core positioning for its specific context without drifting from the central claim.',
  },
  {
    icon: '◈',
    title: 'Competitive Language Map',
    desc: 'A reference guide of what to say, what not to say, and why. Includes a list of category language to retire and the replacement framing for each.',
  },
  {
    icon: '▣',
    title: 'Proof Gap Analysis',
    desc: 'The evidence currently missing that would strengthen the positioning claim, with a prioritized list of proof assets to build: case studies, data points, and reference formats.',
  },
]

const CONTRAST_ROWS = [
  {
    dimension: 'Starting point',
    generic: 'What the founder wants to say',
    strata: 'What the priority ICP segment actually buys on',
  },
  {
    dimension: 'Validation',
    generic: 'Internal alignment sessions',
    strata: 'Tested against named competitors and actual buyer language',
  },
  {
    dimension: 'Output',
    generic: 'A tagline and a revised homepage hero',
    strata: 'A positioning statement plus full messaging architecture across four channels',
  },
  {
    dimension: 'Durability',
    generic: 'Requires revision every time a competitor copies the language',
    strata: 'Built on owned territory: what competitors cannot credibly claim',
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PositioningMessagingPage() {
  return (
    <>
      <Script
        id="ld-positioning"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>

        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Positioning & Messaging</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>SERVICES · POSITIONING & MESSAGING</div>
          <h1 className={styles.heroTitle}>
            Positioning Is Not a Tagline. It Is a Claim You Can Defend.
          </h1>
          <p className={styles.heroSubtext}>
            Generic category language makes companies interchangeable. &quot;AI-powered,&quot; &quot;all-in-one,&quot; &quot;built for modern teams&quot; describes your five nearest competitors as accurately as it describes you. Strata&apos;s positioning work identifies the specific territory you can own and builds the messaging architecture that holds it across every buyer interaction.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary}>
              Book Your 24-Hour GTM Teardown
            </Link>
            <Link href="#positioning-audit" className={styles.ctaBtnGhost}>
              See the methodology ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>4</div>
              <div className={styles.statStripLabel}>Channels covered in the messaging architecture</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>1</div>
              <div className={styles.statStripLabel}>Defensible positioning claim: specific, owned, competitor-proof</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>5+</div>
              <div className={styles.statStripLabel}>Named competitors benchmarked before the claim is written</div>
            </div>
          </div>

          {/* ── WHY POSITIONING FAILS ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Why Most Positioning Does Not Hold</h2>
            <div className={styles.prose}>
              <p>
                The problem with most B2B positioning is not the writing. It is the starting point. Most companies begin by asking &quot;what do we want to say?&quot; and end up with language that reflects internal enthusiasm rather than external reality. The result is positioning that feels right in a conference room and collapses the first time a buyer says &quot;your competitor says the same thing.&quot;
              </p>
              <div className={styles.pullQuote}>
                <p>Positioning built on shared category language is positioning built on sand.</p>
              </div>
              <p>
                Durable positioning is built from the outside in. It starts with the buyer&apos;s actual decision criteria, maps what competitors can credibly claim, and identifies the intersection where your capability is both genuine and uncontested. That intersection is the territory worth occupying. Everything else is noise.
              </p>
              <p>
                The messaging architecture then takes that positioning claim and adapts it for each context: the website, the sales call, the outbound sequence, and the objection response. Each channel has a different buyer state. The messaging adjusts. The core claim does not.
              </p>
            </div>
          </div>

          {/* ── THE POSITIONING AUDIT ── */}
          <div className={styles.chapter} id="positioning-audit">
            <h2 className={styles.chapterTitle}>The Positioning Audit</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Before a word of new positioning is written, I audit what currently exists and where the competitive white space lies. The audit has four structured components.
            </p>
            <div className={styles.coverGrid}>
              {AUDIT_DIMENSIONS.map((dim) => (
                <div key={dim.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{dim.num}</div>
                  <div className={styles.coverCardTitle}>{dim.title}</div>
                  <div className={styles.coverCardDesc}>{dim.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── MESSAGING ARCHITECTURE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Messaging Architecture</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              A positioning statement is not messaging. It is the foundation messaging is built on. Once the claim is defined and validated, it gets translated into four channel-specific layers. Each layer speaks to a different buyer state with a different level of context and commitment.
            </p>
            <div className={styles.coverGrid}>
              {MESSAGING_LAYERS.map((layer) => (
                <div key={layer.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{layer.num}</div>
                  <div className={styles.coverCardTitle}>{layer.title}</div>
                  <div className={styles.coverCardDesc}>{layer.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── THE CLARITY TEST ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Clarity Test</h2>
            <div className={styles.prose}>
              <p>
                Every line of positioning copy produced by Strata passes three checks before it is delivered. First: can a buyer who has never heard of you read this and immediately understand what you do and who it is for? Second: could your nearest competitor say the same thing without lying? If yes, the line is rewritten. Third: is there a specific, named proof point that supports this claim?
              </p>
              <div className={styles.pullQuote}>
                <p>If a competitor can say it without lying, it does not belong in your positioning.</p>
              </div>
              <p>
                The Clarity Test is not a creative filter. It is a structural one. It exists because vague claims feel safe and specific claims feel exposed. The exposure is the point. A specific claim that competitors cannot match is the only kind of positioning that creates genuine commercial separation.
              </p>
            </div>
          </div>

          {/* ── GENERIC VS STRATA ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Standard Positioning vs. Strata&apos;s Approach</h2>
            <div
              className={styles.dataTable}
              style={{ marginTop: 24 }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Standard Approach</div>
                <div className={styles.dataTableHeaderCell}>Strata&apos;s Approach</div>
              </div>
              {CONTRAST_ROWS.map((row) => (
                <div key={row.dimension} className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={styles.dataTableCell}>{row.generic}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.strata}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── WHAT YOU RECEIVE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What the Engagement Delivers</h2>
            <div className={styles.prose}>
              <p>
                The positioning engagement produces four documents. The positioning statement is the anchor. Everything else is built to make it operational across the channels where it needs to perform.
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
            <h2 className={styles.chapterTitle}>How Positioning Connects to the Full System</h2>
            <div className={styles.prose}>
              <p>
                Positioning is not the last step in GTM. It is the second step, directly after the diagnostic confirms which segment to focus on. Every system that follows depends on it. The CRM qualification criteria use the ICP and positioning to score leads. The outbound sequences open with the positioning claim. The pricing model is presented within the competitive framing the positioning establishes.
              </p>
              <p>
                Companies that skip this step and go straight to acquisition end up with high lead volume and low conversion rates. The pipeline fills with buyers who are not fully qualified or who encounter a message that does not match what they were expecting from the outreach. Fixing conversion at that stage is expensive. Fixing positioning before the pipeline is built costs a fraction of what the correction costs later.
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
            The Claim That Makes Competitors Irrelevant.
          </h2>
          <p className={styles.ctaSubtext}>
            Positioning work follows the 24-Hour GTM Teardown and Diagnostic Audit. Start with the teardown to map your visible structural leaks.
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/#diagnostic-form" className={styles.ctaBtnPrimary} id="cta-positioning-diagnostic">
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
