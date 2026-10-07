import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from './studio.module.css'

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Launch Studio | Build Your Product & Enter the African Market | Strata',
  description:
    'Strata Launch Studio is your founding team for the first 90 days. We build your website, engineer your MVP across web, mobile, fintech, and Web3, and map your Africa-first GTM entry — all as one engagement.',
  keywords: [
    'Startup MVP Development Africa',
    'Business Website Build Nigeria',
    'Founder GTM Research Africa',
    'MVP Development Agency Lagos',
    'Go-to-Market Africa Startups',
    'Web3 App Development Africa',
    'Fintech MVP Build Nigeria',
    'Launch Studio Strata',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio',
  },
  openGraph: {
    title: 'Launch Studio | Build Your Product & Enter the African Market | Strata',
    description: 'Your founding team for the first 90 days. Website, MVP, GTM research, and Africa-first launch execution — all in one engagement.',
    url: 'https://aeostrata.com/services/launch-studio',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Launch Studio' }],
  },
  twitter: {
    title: 'Launch Studio | Strata',
    description: 'Your founding team for the first 90 days. We build the product. We map the market. You own it all.',
    card: 'summary_large_image',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Strata Launch Studio',
  serviceType: 'Startup Product & GTM Development',
  description:
    'Launch Studio is a founding-team-as-a-service practice for idea-stage and pre-product founders. Strata builds your business website, engineers your MVP (web, mobile, fintech, and Web3), and delivers a complete Africa-first GTM research package and launch execution plan.',
  areaServed: { '@type': 'Place', name: 'Africa' },
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Launch Studio Service Pillars',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Presence Build', url: 'https://aeostrata.com/services/launch-studio/web-presence' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP Development', url: 'https://aeostrata.com/services/launch-studio/mvp-build' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Research & Market Intelligence', url: 'https://aeostrata.com/services/launch-studio/gtm-research' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Launch Execution', url: 'https://aeostrata.com/services/launch-studio/launch-execution' } },
    ],
  },
}

const LD_FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do I need a technical background to work with Launch Studio?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Launch Studio is specifically built for non-technical founders. We handle all engineering, architecture decisions, and deployment. You stay focused on the business.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I own the code and website after the engagement?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, completely. All code, repositories, domain configurations, and design assets are transferred to you at the end of the engagement with full documentation.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between Launch Studio and GTM Engineering?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Launch Studio is for pre-product or idea-stage founders who need the product built and the market mapped simultaneously. GTM Engineering is for companies with a working product and early pipeline data who need to scale their revenue system.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Strata build mobile apps and Web3 products?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our stack covers web apps (Next.js, React), iOS and Android (Flutter, React Native, Swift), fintech integrations (Paystack, Flutterwave, Stripe, open banking APIs), and Web3/blockchain (Solidity, ethers.js, Base L2).',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Launch Studio Africa-only?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our GTM research methodology is Africa-first — we have deep operational experience in Nigerian, East African, and pan-African markets. We also serve international founders launching into Africa and African founders expanding globally.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is pricing determined?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pricing is scoped per engagement based on the complexity of the product, the number of pillars engaged, and the timeline. Contact us directly to discuss your project and receive a scoped proposal.',
      },
    },
    {
      '@type': 'Question',
      name: 'What happens after Launch Studio?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Launch Studio founders with a validated product and early pipeline data receive priority access to transition into the Strata GTM Engineering practice — the same team continues building your commercial system.',
      },
    },
  ],
}

// ── Service Pillars ───────────────────────────────────────────────────────────
const PILLARS = [
  {
    num: 'A',
    title: 'Web Presence Build',
    hook: 'Not a template. A commercial asset that works from day one.',
    summary:
      'A custom-built Next.js or Webflow business website engineered for conversion. Copy, SEO structure, AEO structured data, and CMS setup are included from the start — so you are discoverable before your first customer arrives.',
    href: '/services/launch-studio/web-presence',
    tag: 'START HERE',
    timeline: '2–4 weeks',
  },
  {
    num: 'B',
    title: 'MVP Development',
    hook: 'Scoped to the core value loop. Nothing more.',
    summary:
      'We build the minimum viable product that proves your core value proposition — web app, mobile (iOS + Android), fintech-integrated, or Web3. Full codebase ownership and documentation handed off at close.',
    href: '/services/launch-studio/mvp-build',
    tag: null,
    timeline: '6–10 weeks',
  },
  {
    num: 'C',
    title: 'GTM Research & Market Intelligence',
    hook: 'Know who buys, where they are, and what they will pay — before you spend a dollar.',
    summary:
      'Africa-first ICP definition, competitive landscape mapping, pricing model research, and channel prioritisation. The output is a GTM Research Dossier and a 90-day acquisition roadmap tied to real demand signals in your market.',
    href: '/services/launch-studio/gtm-research',
    tag: null,
    timeline: '4–6 weeks',
  },
  {
    num: 'D',
    title: 'Launch Execution',
    hook: 'Your first 100 customers do not come from a launch post. They come from a system.',
    summary:
      'Waitlist and pre-launch campaign infrastructure, first-100-customers outbound sequence, founder brand content strategy, and community and partnership entry. Run with you or for you.',
    href: '/services/launch-studio/launch-execution',
    tag: null,
    timeline: 'Ongoing',
  },
]

// ── FAQ ───────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'Do I need a technical background to work with Launch Studio?',
    a: 'No. Launch Studio is specifically built for non-technical founders. We handle all engineering, architecture decisions, and deployment. You stay focused on the business.',
  },
  {
    q: 'Do I own the code and website after the engagement?',
    a: 'Yes, completely. All code, repositories, domain configurations, and design assets are transferred to you at the end of the engagement with full documentation and handoff training.',
  },
  {
    q: 'Can you build both a web app and a mobile app in the same engagement?',
    a: 'Yes. We build cross-platform from the same codebase where possible (React Native or Flutter), which reduces timelines and cost while covering iOS and Android simultaneously.',
  },
  {
    q: 'What tech stack do you build on?',
    a: 'Web: Next.js, React, Webflow. Mobile: Flutter, React Native, Swift (iOS), Kotlin (Android). Backend: Supabase, Firebase, Node.js. Fintech: Paystack, Flutterwave, Stripe, open banking APIs. Web3: Solidity, ethers.js, Hardhat, Base L2.',
  },
  {
    q: 'Is Launch Studio Africa-only?',
    a: 'Our GTM research is Africa-first — we have deep operational experience in Nigerian, East African, and pan-African markets. We also serve international founders launching into Africa and African founders expanding globally.',
  },
  {
    q: 'How is pricing determined?',
    a: 'Pricing is scoped per engagement based on product complexity, pillars engaged, and timeline. Contact us directly to discuss your project and receive a proposal.',
  },
  {
    q: 'How is this different from hiring a freelancer or dev agency?',
    a: 'A freelancer or dev agency delivers code. Launch Studio delivers a market-ready product with a commercial strategy baked in. We scope the build around your GTM goals, not just a feature list — and we stay until you have your first customers, not just a deployed URL.',
  },
  {
    q: 'What happens after Launch Studio?',
    a: 'Founders who complete Launch Studio and have early pipeline data receive priority access to transition into the Strata GTM Engineering practice — the same team continues building your commercial revenue system.',
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────
export default function LaunchStudioPage() {
  return (
    <>
      <Script
        id="ld-studio"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />
      <Script
        id="ld-faq-studio"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_FAQ) }}
      />

      <div className={styles.page}>

        {/* ── 1. HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>LAUNCH STUDIO · STRATA</div>
          <h1 className={styles.heroTitle}>
            Your Founding Team<br />for the First 90 Days.
          </h1>
          <p className={styles.heroSubtext}>
            We build your website, engineer your MVP, and map your Africa-first market entry — so you can focus on the work only you can do. Idea-stage to market-ready, in one engagement.
          </p>
          <div className={styles.heroBtns}>
            <a
              href="mailto:adugbovictory@aeostrata.com?subject=Launch Studio Enquiry"
              className={styles.ctaBtnPrimary}
              id="cta-hero-studio"
            >
              Book a Studio Call →
            </a>
            <Link href="#pillars" className={styles.ctaBtnGhost}>
              Explore what we build ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>

          {/* ── 2. THE PROBLEM ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Most Founders Don&rsquo;t Fail Because the Idea Is Bad</h2>
            <div className={styles.prose}>
              <p>
                They fail because the product never reached the right market, in the right form, at the right time. Building alone takes 18 months and a technical co-founder you do not have. Hiring an agency gives you a website but no commercial strategy. Doing your own GTM research produces a document nobody acts on.
              </p>
              <div className={styles.pullQuote}>
                <p>The founders who win are the ones who build and launch simultaneously — with people who have done it before in their market.</p>
              </div>
              <p>
                Launch Studio is Strata&rsquo;s answer to the pre-product gap. We sit with you from idea to first customer — engineering the product, researching the market, and running the launch — as a single, connected engagement with Africa-first operational intelligence built in.
              </p>
            </div>

            {/* Stat Strip */}
            <div className={styles.statStrip} style={{ marginTop: 40 }}>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>80%</div>
                <div className={styles.statStripLabel}>of African startups cite poor GTM as primary failure reason</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>6–18mo</div>
                <div className={styles.statStripLabel}>average time-to-market without a dedicated build team</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>3x</div>
                <div className={styles.statStripLabel}>faster market entry with embedded product + GTM execution</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>Day 1</div>
                <div className={styles.statStripLabel}>AEO &amp; SEO baked into every deliverable from the start</div>
              </div>
            </div>
          </div>

          {/* ── 3. SERVICE PILLARS ── */}
          <div className={styles.sectionHead} id="pillars">
            <h2 className={styles.sectionTitle}>What We Build With You</h2>
            <p className={styles.sectionDesc}>
              Four service pillars. Each addresses a distinct stage of the founder journey. Engage one or all four — they are designed to connect.
            </p>
            <div className={styles.pillarList}>
              {PILLARS.map((pillar) => (
                <Link
                  key={pillar.num}
                  href={pillar.href}
                  className={styles.pillarItem}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className={styles.pillarNum}>{pillar.num}</div>
                  <div className={styles.pillarBody}>
                    <div className={styles.pillarTitle}>
                      {pillar.title}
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
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: 'var(--text-muted)',
                        marginLeft: 'auto',
                        fontWeight: 400,
                        letterSpacing: '0.05em',
                      }}>
                        {pillar.timeline}
                      </span>
                    </div>
                    <p className={styles.pillarHook}>{pillar.hook}</p>
                    <div className={styles.pillarDesc}>{pillar.summary}</div>
                    <span className={styles.pillarArrow}>Full methodology →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ── 4. TECH STACK ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>The Stack We Build On</h2>
            <p className={styles.sectionDesc}>
              A global-grade engineering stack covering every product type — from web apps to native mobile, from fintech integrations to on-chain infrastructure.
            </p>
            <div className={styles.techGrid}>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Web Applications</div>
                <div className={styles.techItems}>
                  {['Next.js', 'React', 'Webflow', 'TypeScript', 'Node.js'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Mobile — iOS & Android</div>
                <div className={styles.techItems}>
                  {['Flutter', 'React Native', 'Swift', 'Kotlin', 'Expo'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Backend & Data</div>
                <div className={styles.techItems}>
                  {['Supabase', 'Firebase', 'PostgreSQL', 'Redis', 'Prisma'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Fintech & Payments</div>
                <div className={styles.techItems}>
                  {['Paystack', 'Flutterwave', 'Stripe', 'Open Banking APIs', 'NIBSS'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Web3 & On-Chain</div>
                <div className={styles.techItems}>
                  {['Solidity', 'ethers.js', 'Hardhat', 'Base L2', 'IPFS'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>AI & Intelligence</div>
                <div className={styles.techItems}>
                  {['OpenAI API', 'Gemini API', 'LangChain', 'Pinecone', 'RAG Pipelines'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── 5. PROCESS TIMELINE ── */}
          <div className={styles.sectionHead} id="process">
            <h2 className={styles.sectionTitle}>From Idea to First Customer</h2>
            <p className={styles.sectionDesc}>
              A structured 10–16 week engagement that runs the product build and GTM research in parallel — so you launch with a product and a market on the same day.
            </p>

            <div className={styles.phasedTimelineGrid}>
              {/* Step 01 */}
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>01</span>
                  <span className={styles.phasedBadge}>WEEK 1</span>
                </div>
                <h4>Discovery & Scope</h4>
                <p>We map your idea, define the core value loop, align on the target market, and scope the exact build and research deliverables before a single line of code is written.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Idea Brief</span>
                  <span className={styles.deliverablePill}>Scope Document</span>
                  <span className={styles.deliverablePill}>Stack Decision</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Full alignment before build starts</div>
              </div>

              {/* Step 02 */}
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>02</span>
                  <span className={styles.phasedBadge}>WEEKS 2–8</span>
                </div>
                <h4>Build Phase</h4>
                <p>Website and MVP developed in parallel. Weekly check-ins keep you in the loop at every stage. GTM research runs simultaneously so market insights inform product decisions in real time.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Live Website</span>
                  <span className={styles.deliverablePill}>MVP Build</span>
                  <span className={styles.deliverablePill}>GTM Research</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Working product + market dossier</div>
              </div>

              {/* Step 03 */}
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>03</span>
                  <span className={styles.phasedBadge}>WEEKS 9–16</span>
                </div>
                <h4>Launch Execution</h4>
                <p>Waitlist, outbound sequences, founder brand content, and partnership entry executed systematically. We track your first 100 customers from first outreach to signed or activated user.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Acquisition System</span>
                  <span className={styles.deliverablePill}>First 100 Users</span>
                  <span className={styles.deliverablePill}>Channel Validation</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Live product with validated acquisition channel</div>
              </div>

              {/* Step 04 */}
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>04</span>
                  <span className={styles.phasedBadge}>ONGOING</span>
                </div>
                <h4>Handoff & Continuum</h4>
                <p>Full IP transfer with documentation. Founders with early pipeline data transition into the GTM Engineering practice — the same team, the next phase of your commercial system.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Full IP Transfer</span>
                  <span className={styles.deliverablePill}>Documentation</span>
                  <span className={styles.deliverablePill}>GTM Continuum</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Total ownership + optional scale path</div>
              </div>
            </div>
          </div>

          {/* ── 6. ENGAGEMENT MODELS ── */}
          <div className={styles.sectionHead} id="engagement-models">
            <h2 className={styles.sectionTitle}>Engagement Models</h2>
            <p className={styles.sectionDesc}>
              Four tiers designed around your current stage. All pricing is scoped per project — contact us to receive a tailored proposal.
            </p>

            <div className={styles.qualificationBlock}>
              <div className={styles.qualificationGrid}>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Pricing Model</div>
                  <div className={styles.qualValue}>Contact for pricing (scoped per engagement)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Target Stage</div>
                  <div className={styles.qualValue}>Idea-stage to pre-launch founders</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Geography</div>
                  <div className={styles.qualValue}>Africa-first · Global capability</div>
                </div>
              </div>
            </div>

            <div className={styles.engagementGrid}>
              {/* Tier 1 */}
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 1</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>2–4 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Web Presence Sprint</div>
                <div className={styles.engagementCardDesc}>
                  Business website only. Built for credibility and conversion while you finish building the product. AEO-structured and SEO-ready from day one.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders who need to look market-ready immediately while the product is still in development.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Production Website</span>
                  <span className={styles.deliverablePill}>Conversion Copy</span>
                  <span className={styles.deliverablePill}>SEO + AEO Foundation</span>
                </div>
                <a href="mailto:adugbovictory@aeostrata.com?subject=Launch Studio — Tier 1 Enquiry" className={styles.phasedLink}>
                  Contact us about Tier 1 →
                </a>
              </div>

              {/* Tier 2 */}
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 2</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>4–6 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Launch Package</div>
                <div className={styles.engagementCardDesc}>
                  Website plus a complete GTM Research Dossier and 90-day Africa-first acquisition roadmap. The full intelligence layer without the build.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders with a near-ready product who want to launch intelligently with a market strategy in hand.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Website</span>
                  <span className={styles.deliverablePill}>ICP Definition</span>
                  <span className={styles.deliverablePill}>GTM Dossier</span>
                  <span className={styles.deliverablePill}>90-Day Roadmap</span>
                </div>
                <a href="mailto:adugbovictory@aeostrata.com?subject=Launch Studio — Tier 2 Enquiry" className={styles.phasedLink}>
                  Contact us about Tier 2 →
                </a>
              </div>

              {/* Tier 3 — Featured */}
              <div className={`${styles.engagementCard} ${styles.engagementCardFeatured}`}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 3 — MOST COMPREHENSIVE</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>10–16 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Full Studio Engagement</div>
                <div className={styles.engagementCardDesc}>
                  The complete founding-team model. Website, MVP (web, mobile, fintech, or Web3), GTM research, and first-100-customers launch execution — all in one connected engagement. We build it, launch it, and hand it off.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Idea-stage or early-build founders who want Strata as their founding team: one engagement from concept to first paying customer.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Website</span>
                  <span className={styles.deliverablePill}>Full MVP</span>
                  <span className={styles.deliverablePill}>GTM Research</span>
                  <span className={styles.deliverablePill}>Launch Execution</span>
                  <span className={styles.deliverablePill}>IP Transfer</span>
                  <span className={styles.deliverablePill}>Full Documentation</span>
                </div>
                <a href="mailto:adugbovictory@aeostrata.com?subject=Launch Studio — Full Studio Enquiry" className={styles.phasedLink}>
                  Contact us about Full Studio →
                </a>
              </div>

              {/* Tier 4 */}
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 4</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>ONGOING</span>
                </div>
                <div className={styles.engagementCardTitle}>Studio → GTM Continuum</div>
                <div className={styles.engagementCardDesc}>
                  Graduates from Full Studio with early pipeline data transition into Strata&rsquo;s GTM Engineering practice at priority access — the same team continues building your commercial revenue system.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders who complete Launch Studio and want Strata to continue scaling their validated acquisition system.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>GTM Engineering Access</span>
                  <span className={styles.deliverablePill}>Revenue Architecture</span>
                  <span className={styles.deliverablePill}>RevOps Build</span>
                </div>
                <a href="mailto:adugbovictory@aeostrata.com?subject=Launch Studio — GTM Continuum Enquiry" className={styles.phasedLink}>
                  Contact us about the Continuum →
                </a>
              </div>
            </div>
          </div>

          {/* ── 7. WHO THIS IS FOR ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Who Launch Studio Is Built For</h2>
            <p className={styles.sectionDesc}>
              We build for founders who are ready to move — not just plan.
            </p>
            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>WE BUILD FOR</div>
                <ul>
                  <li>Non-technical founders with a validated idea who need the product built without hiring a team</li>
                  <li>Serial entrepreneurs who need a 60-day build sprint and full handoff without long-term commitment</li>
                  <li>Corporate founders leaving a job who want to de-risk launch before going full time</li>
                  <li>Deep-tech or research founders who need their IP wrapped in a commercial product</li>
                  <li>International founders entering the African market needing local GTM intelligence</li>
                  <li>Funded startups that lost a technical co-founder and need MVP rescue + relaunch</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>NOT FOR</div>
                <ul>
                  <li>Teams in the pre-ideation stage with no concept or domain defined yet</li>
                  <li>Companies looking only for ongoing social media management or campaign execution</li>
                  <li>Founders unwilling to be involved in weekly check-ins and decision-making during the build</li>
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
          <h2 className={styles.ctaTitle}>
            Your idea is ready.<br />Your market is waiting.
          </h2>
          <p className={styles.ctaSubtext}>
            Send us what you are building. We will map out exactly how to take it to market — and who will be ready to buy it when you do.
          </p>
          <div className={styles.ctaBtns}>
            <a
              href="mailto:adugbovictory@aeostrata.com?subject=Launch Studio Enquiry"
              className={styles.ctaBtnPrimary}
              id="cta-footer-studio"
            >
              Book a Studio Call →
            </a>
            <Link href="/services/gtm-engineering" className={styles.ctaBtnGhost}>
              Already have a product? GTM Engineering →
            </Link>
          </div>

          {/* Terminal mockup */}
          <div className={styles.ctaTerminal}>
            <div className={styles.ctaTerminalBar}>
              <span /><span /><span />
            </div>
            <div className={styles.ctaTerminalBody}>
              {[
                { c: 'var(--accent)', t: '$ strata launch --init founder-brief' },
                { c: '#32D74B', t: '✓ Idea brief received' },
                { c: '#32D74B', t: '✓ Tech stack selected: Next.js + Flutter' },
                { c: '#32D74B', t: '✓ Market: Lagos → Pan-Africa' },
                { c: '#32D74B', t: '✓ GTM research: queued' },
                { c: 'rgba(255,255,255,0.35)', t: '> Building your founding team...' },
                { c: '#32D74B', t: '✓ STUDIO ENGAGEMENT ACTIVE' },
              ].map((l, i) => (
                <div key={i} className={styles.ctaTerminalLine} style={{ color: l.c }}>{l.t}</div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
