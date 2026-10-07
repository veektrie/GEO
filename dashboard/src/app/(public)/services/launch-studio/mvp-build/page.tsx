import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../studio.module.css'
import StudioSubpageInteractiveCTA from '@/components/StudioSubpageInteractiveCTA'

// ── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'MVP Development | Web, Mobile, Fintech & Web3 | Strata Launch Studio',
  description:
    'We engineer minimum viable products scoped to your core value loop. Web applications, iOS & Android mobile apps, fintech payment integrations, and Web3 infrastructure with complete codebase ownership.',
  keywords: [
    'Startup MVP Development',
    'Fintech MVP Nigeria',
    'Mobile App MVP Flutter',
    'Web3 Smart Contract MVP',
    'Software Development for Founders',
    'Launch Studio MVP Build',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio/mvp-build',
  },
  openGraph: {
    title: 'MVP Development | Strata Launch Studio',
    description:
      'Engineered for the core value loop. Web, mobile, fintech, and Web3 MVPs built in 6–10 weeks with 100% IP transfer.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata MVP Development' }],
  },
  twitter: {
    title: 'MVP Development | Strata Launch Studio',
    description: 'Scoped to proof of value. Web, mobile, fintech, and Web3 MVPs built in 6–10 weeks.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'MVP Development',
  serviceType: 'Startup Software Engineering & Product Prototyping',
  url: 'https://aeostrata.com/services/launch-studio/mvp-build',
  mainEntityOfPage: 'https://aeostrata.com/services/launch-studio/mvp-build',
  category: 'Software Engineering & Prototyping',
  description:
    'Full-lifecycle MVP software engineering across web applications (Next.js, React), mobile applications (Flutter, React Native), fintech payment rails (Paystack, Flutterwave, Stripe), and Web3 protocols (Solidity, Base L2).',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  areaServed: 'Worldwide',
}

// ── Static Data ───────────────────────────────────────────────────────────────
const MVP_CAPABILITIES = [
  {
    num: '01',
    title: 'Web Applications',
    desc: 'Next.js App Router, React, TypeScript, and modern component architectures designed for high concurrency, real-time sync, and fluid UX.',
  },
  {
    num: '02',
    title: 'Cross-Platform Mobile',
    desc: 'Flutter and React Native builds that compile to native iOS and Android apps simultaneously: cutting development time and maintenance overhead in half.',
  },
  {
    num: '03',
    title: 'Fintech & Payment Rails',
    desc: 'Direct integrations with Paystack, Flutterwave, Stripe, NIBSS, Open Banking, virtual accounts, and automated recurring billing infrastructure.',
  },
  {
    num: '04',
    title: 'Web3 & Smart Contracts',
    desc: 'Solidity smart contracts, Hardhat testing suites, ethers.js integration, IPFS decentralized storage, and Base/Ethereum L2 rollups.',
  },
  {
    num: '05',
    title: 'Scalable Cloud Backend',
    desc: 'PostgreSQL, Supabase, Firebase, Redis caching, and serverless Node.js / Go APIs architected with enterprise-grade row-level security (RLS).',
  },
  {
    num: '06',
    title: 'AI & Intelligence Integrations',
    desc: 'Custom LLM agents, vector embeddings (Pinecone, pgvector), RAG knowledge bases, and conversational AI interfaces tailored to your workflow.',
  },
]

const DELIVERABLES = [
  {
    icon: '◎',
    title: 'Fully Functional MVP Application',
    desc: 'Deployed on staging and production environments with automated CI/CD pipelines, SSL certificates, and database migrations.',
  },
  {
    icon: '◈',
    title: 'Tested API & Data Architecture',
    desc: 'Clean RESTful or GraphQL endpoints with complete Postman / OpenAPI collections, automated authentication flows, and error handling.',
  },
  {
    icon: '▣',
    title: 'Admin Dashboard & Telemetry',
    desc: 'Internal management console for user tracking, subscription controls, audit logs, and operational business metrics.',
  },
  {
    icon: '◆',
    title: '100% Code & IP Transfer',
    desc: 'Clean GitHub / GitLab repository handoff with detailed architectural diagrams, setup guides, and walkthrough documentation.',
  },
]

const COMPARISON_ROWS = [
  { dimension: 'Build Cycle', studio: '6–10 Weeks', inhouse: '6–12 Months' },
  { dimension: 'Scope Strategy', studio: 'Locked core value loop (zero bloat)', inhouse: 'Feature creep & endless backlog' },
  { dimension: 'Team Composition', studio: 'Principal engineers & architects', inhouse: 'Hiring, payroll & equity overhead' },
  { dimension: 'Fintech / Web3 Stack', studio: 'Pre-built battle-tested modules', inhouse: 'Trial-and-error integrations' },
  { dimension: 'Handoff Ease', studio: 'Complete documentation & clean Git', inhouse: 'Tacit knowledge siloed in heads' },
]

// ── Page Component ────────────────────────────────────────────────────────────
export default function MVPBuildPage() {
  return (
    <>
      <Script
        id="ld-mvp-build"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>
        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/launch-studio">Launch Studio</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>MVP Development</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>LAUNCH STUDIO · PILLAR B</div>
          <h1 className={styles.heroTitle}>
            Scoped to the Core Value Loop. Engineered to Scale.
          </h1>
          <p className={styles.heroSubtext}>
            We build minimum viable products that prove your thesis and delight early adopters: web apps, iOS & Android mobile products, fintech payment engines, and Web3 infrastructure in 6–10 weeks.
          </p>
          <div className={styles.heroBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Book an MVP Discovery Call"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-mvp-build-primary"
              pillarId="mvp-build"
              initialPlatforms={['web-nextjs', 'mobile-flutter']}
              initialTimeline="60_90_days"
            />
            <Link href="#capabilities" className={styles.ctaBtnGhost}>
              Explore engineering stack ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>
          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>6–10w</div>
              <div className={styles.statStripLabel}>End-to-end sprint from technical scoping to production release</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>0%</div>
              <div className={styles.statStripLabel}>Equity taken (you retain 100% intellectual property and code ownership)</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>Cross-Platform</div>
              <div className={styles.statStripLabel}>Web, iOS, Android, Fintech APIs, and On-Chain smart contracts</div>
            </div>
          </div>

          {/* ── THE PROBLEM ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>The Trap of the Over-Engineered MVP</h2>
            <div className={styles.prose}>
              <p>
                Founders often spend 9 months building 30 features before launching to a single user. By the time they launch, they have burned capital, lost momentum, and built features the market never asked for.
              </p>
              <div className={styles.pullQuote}>
                <p>The job of an MVP is not to be feature-complete. It is to facilitate the single exchange of value between you and your customer as fast as possible.</p>
              </div>
              <p>
                Strata ruthlessly protects your timeline and budget. We isolate your core value loop, eliminate unnecessary edge cases, and engineer a robust, beautiful product that lets you start onboarding paying users immediately.
              </p>
            </div>
          </div>

          {/* ── CAPABILITIES ── */}
          <div className={styles.chapter} id="capabilities">
            <h2 className={styles.chapterTitle}>Our Full-Stack Engineering Capabilities</h2>
            <p className={styles.prose} style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 0 }}>
              Whether you are building a B2B SaaS, a consumer mobile app, an African fintech product, or a decentralized protocol, our stack handles it.
            </p>
            <div className={styles.coverGrid}>
              {MVP_CAPABILITIES.map((item) => (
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
            <h2 className={styles.chapterTitle}>What You Receive at Handoff</h2>
            <div className={styles.prose}>
              <p>
                You receive a production-grade application ready for real user traffic and payment processing, completely transferred to your control.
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
            <h2 className={styles.chapterTitle}>Launch Studio MVP Sprint vs Hiring In-House</h2>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '1fr 1fr 1fr' }}
            >
              <div
                className={styles.dataTableHeader}
                style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
              >
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Launch Studio MVP Sprint</div>
                <div className={styles.dataTableHeaderCell}>Hiring In-House Dev Team</div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className={styles.dataTableRow}
                  style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
                >
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.studio}</div>
                  <div className={styles.dataTableCell}>{row.inhouse}</div>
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
            Let&rsquo;s Build Your MVP the Right Way.
          </h2>
          <p className={styles.ctaSubtext}>
            Schedule an engineering scope call. We will review your product requirements and outline a concrete build sprint.
          </p>
          <div className={styles.ctaBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Book an MVP Scope Call"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-mvp-build-footer"
              pillarId="mvp-build"
              initialPlatforms={['web-nextjs', 'mobile-flutter']}
              initialTimeline="60_90_days"
            />
            <Link href="/services/launch-studio/gtm-research" className={styles.ctaBtnGhost}>
              Next: GTM Research &amp; Market Intelligence →
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
