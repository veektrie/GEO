import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import styles from './pipeline.module.css'

export const metadata: Metadata = {
  title: 'The Pipeline | How Strata Works',
  description:
    'Six continuous layers. From competitive intelligence extraction to live publication and attributed revenue: operator-audited publishing pipeline. View the Strata engine architecture.',
  alternates: {
    canonical: 'https://aeostrata.com/pipeline',
  },
  openGraph: {
    title: 'The Pipeline | How Strata Works',
    description: 'Six continuous layers, operating continuously. Competitive intelligence to live publication to attributed revenue.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Engine Architecture' }],
  },
  twitter: {
    title: 'The Pipeline | How Strata Works',
    description: 'Six continuous layers. Operator-audited publishing pipeline with continuous execution.',
  },
}

const LD_TECH_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Six Continuous Layers: Autonomous AEO Engine Architecture',
  description:
    'Architecture blueprint of Strata’s AEO pipeline bundled inside GTM Build: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, Headless CMS Deployment, and automated internal link maintenance.',
  url: 'https://aeostrata.com/pipeline',
  inLanguage: 'en-US',
  publisher: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
}

const STEPS = [
  {
    num: '01',
    phase: 'INTELLIGENCE LAYER',
    title: 'Competitor Extraction',
    desc: 'The engine crawls your top competitors to identify every topic cluster they rank for that you do not. This produces a ranked content gap matrix, ordered by search intent value and refreshed weekly as the competitive landscape shifts.',
    inputs:  [{ label: 'INPUT', text: 'competitor URLs' }, { label: 'INPUT', text: 'your domain' }, { label: 'INPUT', text: 'target industry' }],
    outputs: [{ label: 'OUTPUT', text: 'content gap matrix' }, { label: 'OUTPUT', text: 'priority brief queue' }],
    terminal: {
      title: 'strata://extraction : extract.ts',
      lines: [
        { type: 'cmd',    text: '$ strata extract --competitors rivals.json' },
        { type: 'prompt', text: '> Crawling competitor #1: tradetalk.co.uk...' },
        { type: 'ok',     text: '✓ 847 unique topic clusters indexed' },
        { type: 'prompt', text: '> Crawling competitor #2: shiptrade.ng...' },
        { type: 'ok',     text: '✓ 612 unique topic clusters indexed' },
        { type: 'accent', text: '> Cross-referencing against your domain...' },
        { type: 'ok',     text: '✓ 203 gaps identified. 41 high-priority.' },
        { type: 'data',   text: '  Top gap: "HS code 8471 tariff Nigeria" : 2.4K/mo' },
        { type: 'data',   text: '  Top gap: "cross-border freight cost Lagos" : 1.1K/mo' },
        { type: 'accent', text: '> Brief queue built. 41 articles ready to write.' },
      ],
    },
    stats: [
      { num: '203', label: 'average content gaps identified per domain on first extraction' },
      { num: '72h', label: 'from extraction to first published article' },
      { num: '100%', label: 'gap analysis derived from live competitor ranking data' },
    ],
  },
  {
    num: '02',
    phase: 'VERIFICATION LAYER',
    title: 'Semantic Triangulation',
    desc: 'Each brief is expanded into a full draft and passed through a multi-model verification chain. Every factual claim is checked against a minimum of three independent sources. Semantic triplets (subject, predicate, object) are extracted and stored as the factual backbone of the article.',
    inputs:  [{ label: 'INPUT', text: 'content brief' }, { label: 'INPUT', text: 'target keyword cluster' }],
    outputs: [{ label: 'OUTPUT', text: 'verified article draft' }, { label: 'OUTPUT', text: 'semantic triplet graph' }],
    terminal: {
      title: 'strata://triangulation : verify.ts',
      lines: [
        { type: 'cmd',    text: '$ strata verify --brief "HS code 8471 tariff Nigeria"' },
        { type: 'prompt', text: '> Drafting article [GPT-4o]...' },
        { type: 'ok',     text: '✓ Initial draft: 1,847 words' },
        { type: 'prompt', text: '> Verifying claim: "HS 8471 attracts 0% import duty"' },
        { type: 'prompt', text: '  Source 1: customs.gov.ng : ✓ confirmed' },
        { type: 'prompt', text: '  Source 2: trade.gov (2024 schedule) : ✓ confirmed' },
        { type: 'prompt', text: '  Source 3: WCO HS database : ✓ confirmed' },
        { type: 'ok',     text: '✓ Claim verified. Triplet stored.' },
        { type: 'accent', text: '> Semantic triplets extracted: 23' },
        { type: 'ok',     text: '✓ Article ready for schema injection.' },
      ],
    },
    stats: [
      { num: '3+', label: 'independent sources verified per factual claim, minimum' },
      { num: '23', label: 'average semantic triplets extracted per article' },
      { num: '99%', label: 'fact verification pass rate on first verification pass' },
    ],
  },
  {
    num: '03',
    phase: 'SCHEMA LAYER',
    title: 'JSON-LD Schema Injection',
    desc: 'Once verified, the article receives its machine-readable layer. Strata generates structured JSON-LD markup (Article, FAQPage, BreadcrumbList, and custom entity schemas) directly from the article\'s semantic structure. This is what makes content visible to AI answer engines, not traditional search crawlers alone.',
    inputs:  [{ label: 'INPUT', text: 'verified article' }, { label: 'INPUT', text: 'semantic triplets' }],
    outputs: [{ label: 'OUTPUT', text: 'JSON-LD schema block' }, { label: 'OUTPUT', text: 'FAQ structured markup' }],
    schema: `<span class="schemaPunc">{</span>
  <span class="schemaKey">"@context"</span><span class="schemaPunc">:</span> <span class="schemaStr">"https://schema.org"</span><span class="schemaPunc">,</span>
  <span class="schemaKey">"@type"</span><span class="schemaPunc">:</span> <span class="schemaStr">"Article"</span><span class="schemaPunc">,</span>
  <span class="schemaKey">"headline"</span><span class="schemaPunc">:</span> <span class="schemaStr">"HS Code 8471 Nigeria: Full Tariff Guide"</span><span class="schemaPunc">,</span>
  <span class="schemaKey">"dateModified"</span><span class="schemaPunc">:</span> <span class="schemaStr">"2026-05-13"</span><span class="schemaPunc">,</span>
  <span class="schemaKey">"author"</span><span class="schemaPunc">:</span> <span class="schemaPunc">{</span>
    <span class="schemaKey">"@type"</span><span class="schemaPunc">:</span> <span class="schemaStr">"Organization"</span><span class="schemaPunc">,</span>
    <span class="schemaKey">"name"</span><span class="schemaPunc">:</span> <span class="schemaStr">"Tradetalk Logistics"</span>
  <span class="schemaPunc">},</span>
  <span class="schemaKey">"mainEntity"</span><span class="schemaPunc">:</span> <span class="schemaPunc">{</span>
    <span class="schemaKey">"@type"</span><span class="schemaPunc">:</span> <span class="schemaStr">"FAQPage"</span><span class="schemaPunc">,</span>
    <span class="schemaKey">"mainEntity"</span><span class="schemaPunc">:</span> <span class="schemaPunc">[</span>
      <span class="schemaPunc">{</span>
        <span class="schemaKey">"@type"</span><span class="schemaPunc">:</span> <span class="schemaStr">"Question"</span><span class="schemaPunc">,</span>
        <span class="schemaKey">"name"</span><span class="schemaPunc">:</span> <span class="schemaStr">"What is the import duty on HS code 8471?"</span><span class="schemaPunc">,</span>
        <span class="schemaKey">"acceptedAnswer"</span><span class="schemaPunc">:</span> <span class="schemaPunc">{</span>
          <span class="schemaKey">"@type"</span><span class="schemaPunc">:</span> <span class="schemaStr">"Answer"</span><span class="schemaPunc">,</span>
          <span class="schemaKey">"text"</span><span class="schemaPunc">:</span> <span class="schemaStr">"HS code 8471 attracts 0% import duty in Nigeria..."</span>
        <span class="schemaPunc">}</span>
      <span class="schemaPunc">}</span>
    <span class="schemaPunc">]</span>
  <span class="schemaPunc">}</span>
<span class="schemaPunc">}</span>`,
    stats: [
      { num: '4+', label: 'schema types generated per article (Article, FAQ, BreadcrumbList, Entity)' },
      { num: '0', label: 'manual schema additions required: all markup generated from article structure' },
      { num: '100%', label: 'structured JSON-LD generated directly from verified semantic triplets' },
    ],
  },
  {
    num: '04',
    phase: 'DEPLOYMENT LAYER',
    title: 'Headless CMS Deployment',
    desc: 'The verified, schema-wrapped article publishes directly to your CMS via webhook or REST API. The engine handles image selection, internal link injection, and URL slug generation. No CMS login required. No copy-paste. Operator-audited publishing pipeline.',
    inputs:  [{ label: 'INPUT', text: 'schema-wrapped article' }, { label: 'INPUT', text: 'CMS credentials (encrypted)' }],
    outputs: [{ label: 'OUTPUT', text: 'live URL' }, { label: 'OUTPUT', text: 'sitemap update' }, { label: 'OUTPUT', text: 'GSC index request' }],
    terminal: {
      title: 'strata://deployment : publish.ts',
      lines: [
        { type: 'cmd',    text: '$ strata publish --article 203-hs-code-8471-nigeria.md' },
        { type: 'prompt', text: '> Connecting to CMS: Webflow REST API...' },
        { type: 'ok',     text: '✓ Authenticated. Collection: /blog' },
        { type: 'prompt', text: '> Injecting internal links...' },
        { type: 'ok',     text: '✓ 4 internal links inserted from existing content' },
        { type: 'prompt', text: '> Publishing article...' },
        { type: 'ok',     text: '✓ Published: /blog/hs-code-8471-nigeria-tariff-guide' },
        { type: 'prompt', text: '> Pinging Google Search Console...' },
        { type: 'ok',     text: '✓ Index request submitted' },
        { type: 'accent', text: '> STATUS: LIVE. Engine continues to next brief.' },
      ],
    },
    stats: [
      { num: '3', label: 'CMS platforms supported: Next.js, Webflow, WordPress' },
      { num: '<2s', label: 'average time from publication approval to live URL' },
      { num: '90d', label: 'managed AEO operation included in GTM Build before full client handover' },
    ],
  },
  {
    num: '05',
    phase: 'MAINTENANCE LAYER',
    title: 'Automatic Internal Link Repair',
    desc: 'Content decays. As new articles are published, older pieces accumulate broken links, missed opportunities, and anchor text that no longer reflects the site\'s semantic structure. Strata runs a link maintenance cycle on every publish: repairing broken links and injecting new contextual connections between related articles, automatically.',
    inputs:  [{ label: 'INPUT', text: 'new article published' }, { label: 'INPUT', text: 'existing site graph' }],
    outputs: [{ label: 'OUTPUT', text: 'updated internal link graph' }, { label: 'OUTPUT', text: 'repaired anchor texts' }],
    terminal: {
      title: 'strata://maintenance : links.ts',
      lines: [
        { type: 'cmd',    text: '$ strata links --scan site.tradetalk.co.uk' },
        { type: 'prompt', text: '> Scanning 47 published articles...' },
        { type: 'ok',     text: '✓ Site graph built. 312 internal links indexed.' },
        { type: 'prompt', text: '> Checking new article for link opportunities...' },
        { type: 'ok',     text: '✓ 4 existing articles should link to new piece' },
        { type: 'prompt', text: '> Repairing broken link: /blog/old-tariff-guide (404)' },
        { type: 'ok',     text: '✓ Replaced with: /blog/hs-code-8471-nigeria-tariff-guide' },
        { type: 'accent', text: '> 4 links inserted. 1 broken link repaired.' },
        { type: 'ok',     text: '✓ Link graph updated. Changes published.' },
      ],
    },
    stats: [
      { num: '4', label: 'average new internal links added per article publish cycle' },
      { num: '0', label: 'broken internal links tolerated: all repaired on detection' },
      { num: '∞', label: 'maintenance cycles: runs automatically on every publish' },
    ],
  },
  {
    num: '06',
    phase: 'ATTRIBUTION LAYER',
    title: 'Revenue Attribution Dashboard',
    desc: 'Every article is stamped with a unique ref_article identifier, appended to your checkout links. When a customer completes a transaction, the webhook fires back to Strata with the article that initiated the conversion. The Attribution Dashboard maps every unit of revenue to the specific piece of content that earned it.',
    inputs:  [{ label: 'INPUT', text: 'Stripe webhook event' }, { label: 'INPUT', text: 'ref_article parameter' }],
    outputs: [{ label: 'OUTPUT', text: 'revenue per article' }, { label: 'OUTPUT', text: 'conversion rate per article' }],
    terminal: {
      title: 'strata://attribution : webhook.ts',
      lines: [
        { type: 'prompt', text: '> Stripe webhook received: charge.succeeded' },
        { type: 'data',   text: '  amount: $185' },
        { type: 'data',   text: '  ref_article: 203-hs-code-8471-nigeria' },
        { type: 'prompt', text: '> Attributing revenue to article...' },
        { type: 'ok',     text: '✓ +$185 attributed to /blog/hs-code-8471-nigeria' },
        { type: 'prompt', text: '> Updating dashboard metrics...' },
        { type: 'ok',     text: '✓ Article total revenue: $740' },
        { type: 'ok',     text: '✓ Order event matched via ref_article parameter' },
        { type: 'accent', text: '> Attribution record synced to client pipeline ledger' },
      ],
    },
    stats: [
      { num: '$', label: 'revenue attributed per article, tracked via Stripe webhook' },
      { num: '1', label: 'parameter (ref_article) injected automatically into all checkout links' },
      { num: '100%', label: 'of published articles enrolled in attribution tracking by default' },
    ],
  },
]

export default function PipelinePage() {
  return (
    <div className={styles.page}>
      <Script
        id="ld-pipeline"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_TECH_SERVICE) }}
      />

      {/* ── 1. HERO (TEMPLATE SHOWCASE BENTO - 100% VIEWPORT) ── */}
      <section className={styles.templateHeroWrapper} id="hero" aria-label="The Engine Architecture Hero">
        <div className={styles.templateHeroContainer}>
          {/* Header Content */}
          <div className={styles.templateHeader}>
            <h1 className={styles.templateTitle}>
              Six Continuous Layers: From Competitor Extraction to Publishing and Attribution
            </h1>
            <p className={styles.templateSubtitle}>
              Operators can audit the pipeline and require approval before a brief is published, then let the engine run continuously.
            </p>
            <div className={styles.templateCtaRow}>
              <a
                href="#layers"
                className={styles.templatePillBtn}
                id="cta-hero-engine-layers"
              >
                <span>Explore the 6 Layers</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 3.5V12.5M8 12.5L12.5 8M8 12.5L3.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Bento Grid */}
          <div className={styles.templateBentoGrid}>
            {/* Card 1: Top-Left (Autonomous Triangulation) */}
            <div className={styles.bentoCardTopLeft}>
              <div className={styles.bentoIconRow}>
                {/* Multi-Model LLM Triangulation Badge */}
                <div className={styles.bentoIconBadge} title="Multi-Model LLM Triangulation">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect width="24" height="24" rx="6" fill="#18181B" />
                    <path d="M12 4L13.8 9.5L19 12L13.8 14.5L12 20L10.2 14.5L5 12L10.2 9.5L12 4Z" fill="#F4F4F5" />
                  </svg>
                </div>
                {/* Semantic Triplet Graph Badge */}
                <div className={styles.bentoIconBadge} title="Semantic Triplet Graph (Subject-Predicate-Object)">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect width="24" height="24" rx="6" fill="#0D9488" />
                    <circle cx="8" cy="8" r="2.5" fill="#FFFFFF" />
                    <circle cx="16" cy="8" r="2.5" fill="#FFFFFF" />
                    <circle cx="12" cy="16" r="2.5" fill="#FFFFFF" />
                    <path d="M8 8L12 16L16 8" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>
                </div>
                {/* Headless Webhook & CMS Badge */}
                <div className={styles.bentoIconBadge} title="Headless CMS Webhook & JSON-LD">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect width="24" height="24" rx="6" fill="#0284C7" />
                    <path d="M6 9L12 5L18 9L12 13L6 9Z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M6 13L12 17L18 13" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <h3 className={styles.bentoCardTitle}>Autonomous Triangulation</h3>
              <p className={styles.bentoCardDesc}>
                Multi-model cross-referencing against 3+ independent sources per factual claim.
              </p>
            </div>

            {/* Card 2: Bottom-Left (Deterministic Execution Metric) */}
            <div className={styles.bentoCardBottomLeft}>
              <div className={styles.bentoBigNum}>100%</div>
              <p className={styles.bentoCardDesc}>
                Gap analysis and brief queues derived from live competitor ranking data.
              </p>
            </div>

            {/* Card 3: Center Column (Tall Systems Architect Card) */}
            <div className={styles.bentoCenterTall}>
              <Image
                src="/engine-architect-tall.jpg"
                alt="Strata Autonomous Engine Systems Architect"
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                priority
                className={styles.bentoImgCover}
              />
              <div className={styles.bentoCenterOverlay}>
                <span className={styles.bentoPortraitTag}>The Engine</span>
              </div>
            </div>

            {/* Card 4: Top Middle-Right (Lime Pipeline Card) */}
            <div className={styles.bentoCardLime}>
              <div className={styles.bentoLimeStat}>6 Layers</div>
              <p className={styles.bentoLimeDesc}>
                Sequential AEO pipeline from Competitor Extraction to Headless CMS Deployment and link maintenance.
              </p>
            </div>

            {/* Card 5: Top Far-Right (AI Infrastructure Engineer Photo) */}
            <div className={styles.bentoCardHeadphones}>
              <Image
                src="/engine-engineer-square.jpg"
                alt="AI Telemetry & Verification Engineer"
                fill
                sizes="(max-width: 768px) 100vw, 280px"
                className={styles.bentoImgCover}
              />
            </div>

            {/* Card 6: Bottom Right (Wide Card with Radar Orbit Avatars) */}
            <div className={styles.bentoWideCard}>
              <div className={styles.bentoWideText}>
                <h3 className={styles.bentoWideTitle}>
                  The 6-Stage<br />Autonomous AEO<br />Pipeline
                </h3>
              </div>
              {/* Radar Orbit Visual with 3 floating citation avatars */}
              <div className={styles.bentoRadarWrapper} aria-hidden="true">
                <svg className={styles.bentoRadarArcs} viewBox="0 0 240 180" fill="none">
                  <circle cx="230" cy="170" r="60" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.3" />
                  <circle cx="230" cy="170" r="110" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.25" />
                  <circle cx="230" cy="170" r="160" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.2" />
                  <circle cx="230" cy="170" r="210" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.15" />
                </svg>
                {/* Floating Node 1 (Google Citation Node) */}
                <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos1}`} title="Google AI Overview Node" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--accent)', background: '#0b0d12' }}>
                  G
                </div>
                {/* Floating Node 2 (Perplexity Citation Node) */}
                <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos2}`} title="Perplexity Citation Node" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: '#00f5ff', background: '#0b0d12' }}>
                  P
                </div>
                {/* Floating Node 3 (ChatGPT Search Citation Node) */}
                <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos3}`} title="ChatGPT Citation Node" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: '#ffffff', background: '#0b0d12' }}>
                  C
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ARCHITECTURE MATRIX OVERVIEW ── */}
      <section className={styles.overviewSection} id="layers" aria-label="Engine Layers Overview">
        <div className={styles.heroLabel}>ARCHITECTURE MATRIX</div>
        <h2 className={styles.overviewTitle}>The Six Continuous Layers</h2>
        <p className={styles.overviewSubtitle}>
          The AEO pipeline runs in sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, and Headless CMS Deployment, plus automated internal link maintenance. Deployed inside GTM Build with ninety days of managed operation before full client ownership at Day 91.
        </p>

        {/* Overview bar with clickable navigation */}
        <div className={styles.overviewBar}>
          {[
            { num: '01', name: 'Competitor Extraction' },
            { num: '02', name: 'Semantic Triangulation' },
            { num: '03', name: 'JSON-LD Injection' },
            { num: '04', name: 'CMS Deployment' },
            { num: '05', name: 'Link Repair' },
            { num: '06', name: 'Revenue Attribution' },
          ].map(s => (
            <a key={s.num} href={`#step-${s.num}`} className={styles.overviewStep}>
              <div className={styles.overviewStepNum}>{s.num}</div>
              <div className={styles.overviewStepName}>{s.name}</div>
            </a>
          ))}
        </div>
      </section>

      {/* ── 3. STEPS DEEP DIVE ── */}
      <div className={styles.stepsBody}>
        {STEPS.map(step => (
          <div key={step.num} id={`step-${step.num}`} className={styles.step}>

            {/* Bubble */}
            <div className={styles.stepNumWrap}>
              <div className={styles.stepBubble}>{step.num}</div>
            </div>

            {/* Content */}
            <div className={styles.stepContent}>
              <div className={styles.stepPhase}>{step.phase}</div>
              <h2 className={styles.stepTitle}>{step.title}</h2>
              <p className={styles.stepDesc}>{step.desc}</p>

              {/* IO chips */}
              <div className={styles.ioRow}>
                {step.inputs.map((chip, i) => (
                  <div key={i} className={styles.ioChip}>
                    <span className={`${styles.ioChipLabel} ${styles.input}`}>{chip.label}</span>
                    <span className={styles.ioChipText}>{chip.text}</span>
                  </div>
                ))}
                {step.outputs.map((chip, i) => (
                  <div key={i} className={styles.ioChip}>
                    <span className={`${styles.ioChipLabel} ${styles.output}`}>{chip.label}</span>
                    <span className={styles.ioChipText}>{chip.text}</span>
                  </div>
                ))}
              </div>

              {/* Terminal OR Schema */}
              {step.terminal && (
                <div className={styles.terminal}>
                  <div className={styles.terminalBar}>
                    <div className={`${styles.termDot} ${styles.red}`} />
                    <div className={`${styles.termDot} ${styles.yellow}`} />
                    <div className={`${styles.termDot} ${styles.green}`} />
                    <span className={styles.terminalTitle}>{step.terminal.title}</span>
                  </div>
                  <div className={styles.terminalBody}>
                    {step.terminal.lines.map((line, i) => (
                      <div key={i} className={`${styles.termLine} ${styles[`term${line.type.charAt(0).toUpperCase() + line.type.slice(1)}`]}`}>
                        {line.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step.schema && (
                <div
                  className={styles.schemaBlock}
                  dangerouslySetInnerHTML={{ __html: step.schema }}
                />
              )}

              {/* Stats */}
              <div className={styles.stepStats} style={{ marginTop: 24 }}>
                {step.stats.map((stat, i) => (
                  <div key={i} className={styles.stepStat}>
                    <div className={styles.stepStatNum}>{stat.num}</div>
                    <div className={styles.stepStatLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className={styles.cta}>
        <div className={styles.ctaTitle}>Six layers. Bundled inside GTM Build.</div>
        <p className={styles.ctaSub}>
          Every engagement starts with the 24-Hour GTM Teardown. The AEO pipeline is bundled inside GTM Build for Seed to Series B B2B SaaS, fintech and payments, and AI companies with a validated MVP, and is not sold as standalone AEO software.
        </p>
        <div className={styles.ctaBtns}>
          <Link href="/#diagnostic-form" className={styles.ctaPrimary}>Book Your 24-Hour GTM Teardown ↗</Link>
          <Link href="/pricing" className={styles.ctaGhost}>View Pricing</Link>
        </div>
      </div>

    </div>
  )
}
