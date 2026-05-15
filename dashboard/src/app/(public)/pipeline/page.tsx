import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './pipeline.module.css'

export const metadata: Metadata = {
  title: 'Technical Pipeline | Autonomous Execution',
  description:
    'A clinical breakdown of the Strata engine. From competitor vampire extraction to semantic triangulation and headless link topology. View the architecture of the future.',
  openGraph: {
    title: 'Technical Pipeline | Autonomous Execution',
    description: 'From competitor vampire extraction to semantic triangulation and headless link topology.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata Pipeline Architecture' }],
  },
  twitter: {
    title: 'Technical Pipeline | Autonomous Execution',
    description: 'A clinical breakdown of the Strata autonomous engine architecture.',
  },
}

const STEPS = [
  {
    num: '01',
    phase: 'INTELLIGENCE LAYER',
    title: 'Competitor Vampire Extraction',
    desc: 'The engine begins by crawling your top competitors — not to copy them, but to identify every topic cluster they rank for that you do not. This produces a ranked list of content gaps ordered by search intent value, updated weekly as the competitive landscape shifts.',
    inputs:  [{ label: 'INPUT', text: 'competitor URLs' }, { label: 'INPUT', text: 'your domain' }, { label: 'INPUT', text: 'target industry' }],
    outputs: [{ label: 'OUTPUT', text: 'content gap matrix' }, { label: 'OUTPUT', text: 'priority brief queue' }],
    terminal: {
      title: 'strata://extraction — vampire.ts',
      lines: [
        { type: 'cmd',    text: '$ strata extract --competitors rivals.json' },
        { type: 'prompt', text: '> Crawling competitor #1: tradetalk.co.uk...' },
        { type: 'ok',     text: '✓ 847 unique topic clusters indexed' },
        { type: 'prompt', text: '> Crawling competitor #2: shiptrade.ng...' },
        { type: 'ok',     text: '✓ 612 unique topic clusters indexed' },
        { type: 'accent', text: '> Cross-referencing against your domain...' },
        { type: 'ok',     text: '✓ 203 gaps identified. 41 high-priority.' },
        { type: 'data',   text: '  Top gap: "HS code 8471 tariff Nigeria" — 2.4K/mo' },
        { type: 'data',   text: '  Top gap: "cross-border freight cost Lagos" — 1.1K/mo' },
        { type: 'accent', text: '> Brief queue built. 41 articles ready to write.' },
      ],
    },
    stats: [
      { num: '203', label: 'avg content gaps found per domain on first extraction' },
      { num: '72h', label: 'from extraction to first article published' },
      { num: '100%', label: 'gaps based on live competitor ranking data' },
    ],
  },
  {
    num: '02',
    phase: 'VERIFICATION LAYER',
    title: 'Semantic Triangulation',
    desc: 'Every brief in the queue is expanded into a full article draft, then passed through a multi-model verification chain. Claims are checked against at least three independent corroborating sources. Semantic triplets — subject-predicate-object structures — are extracted and stored as the factual backbone of each piece.',
    inputs:  [{ label: 'INPUT', text: 'content brief' }, { label: 'INPUT', text: 'target keyword cluster' }],
    outputs: [{ label: 'OUTPUT', text: 'verified article draft' }, { label: 'OUTPUT', text: 'semantic triplet graph' }],
    terminal: {
      title: 'strata://triangulation — verify.ts',
      lines: [
        { type: 'cmd',    text: '$ strata verify --brief "HS code 8471 tariff Nigeria"' },
        { type: 'prompt', text: '> Drafting article [GPT-4o]...' },
        { type: 'ok',     text: '✓ Initial draft: 1,847 words' },
        { type: 'prompt', text: '> Verifying claim: "HS 8471 attracts 0% import duty"' },
        { type: 'prompt', text: '  Source 1: customs.gov.ng — ✓ confirmed' },
        { type: 'prompt', text: '  Source 2: trade.gov (2024 schedule) — ✓ confirmed' },
        { type: 'prompt', text: '  Source 3: WCO HS database — ✓ confirmed' },
        { type: 'ok',     text: '✓ Claim verified. Triplet stored.' },
        { type: 'accent', text: '> Semantic triplets extracted: 23' },
        { type: 'ok',     text: '✓ Article ready for schema injection.' },
      ],
    },
    stats: [
      { num: '3+', label: 'independent sources verified per factual claim' },
      { num: '23', label: 'avg semantic triplets extracted per article' },
      { num: '99%', label: 'fact verification pass rate on first model pass' },
    ],
  },
  {
    num: '03',
    phase: 'SCHEMA LAYER',
    title: 'JSON-LD Schema Injection',
    desc: 'Once verified, the article receives its machine-readable layer. Strata generates structured JSON-LD markup — Article, FAQPage, BreadcrumbList, and custom entity schemas — automatically from the article\'s semantic structure. This markup is what makes the content visible to AI answer engines, not just traditional search crawlers.',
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
      { num: '0', label: 'manual schema additions required — all generated from article structure' },
      { num: '↑63%', label: 'average AI Overview eligibility increase on structured vs unstructured content' },
    ],
  },
  {
    num: '04',
    phase: 'DEPLOYMENT LAYER',
    title: 'Headless CMS Deployment',
    desc: 'The verified, schema-wrapped article is published directly to your CMS — Next.js via webhook, Webflow via REST API, or WordPress via REST API. The engine handles image selection, internal link injection, and URL slug generation. No CMS login required. No copy-paste. No human in the loop.',
    inputs:  [{ label: 'INPUT', text: 'schema-wrapped article' }, { label: 'INPUT', text: 'CMS credentials (encrypted)' }],
    outputs: [{ label: 'OUTPUT', text: 'live URL' }, { label: 'OUTPUT', text: 'sitemap update' }, { label: 'OUTPUT', text: 'GSC index request' }],
    terminal: {
      title: 'strata://deployment — publish.ts',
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
      { num: '<2s', label: 'average time from article approval to live URL' },
      { num: '5', label: 'sites deployable simultaneously on Authority plan' },
    ],
  },
  {
    num: '05',
    phase: 'MAINTENANCE LAYER',
    title: 'Automatic Internal Link Repair',
    desc: 'Content rots. As new articles are published, older pieces accumulate broken internal links, missed linking opportunities, and anchor text that no longer reflects the site\'s semantic structure. Strata runs a link maintenance cycle on every publish — repairing broken links and injecting new contextual links between related articles automatically.',
    inputs:  [{ label: 'INPUT', text: 'new article published' }, { label: 'INPUT', text: 'existing site graph' }],
    outputs: [{ label: 'OUTPUT', text: 'updated internal link graph' }, { label: 'OUTPUT', text: 'repaired anchor texts' }],
    terminal: {
      title: 'strata://maintenance — links.ts',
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
      { num: '4', label: 'avg new internal links added per article publish cycle' },
      { num: '0', label: '404 broken internal links tolerated — all repaired on detection' },
      { num: '∞', label: 'maintenance cycles — runs automatically on every publish' },
    ],
  },
  {
    num: '06',
    phase: 'ATTRIBUTION LAYER',
    title: 'Revenue Attribution Dashboard',
    desc: 'Every article is stamped with a unique ref_article identifier appended to your Paystack checkout links. When a customer completes a transaction, the Paystack webhook fires back to Strata with the article that initiated the conversion. The Attribution Dashboard maps every pound and naira of revenue to the specific piece of content that earned it.',
    inputs:  [{ label: 'INPUT', text: 'Paystack webhook event' }, { label: 'INPUT', text: 'ref_article parameter' }],
    outputs: [{ label: 'OUTPUT', text: 'revenue per article' }, { label: 'OUTPUT', text: 'conversion rate per article' }],
    terminal: {
      title: 'strata://attribution — webhook.ts',
      lines: [
        { type: 'prompt', text: '> Paystack webhook received: charge.success' },
        { type: 'data',   text: '  amount: ₦185,000' },
        { type: 'data',   text: '  ref_article: 203-hs-code-8471-nigeria' },
        { type: 'prompt', text: '> Attributing revenue to article...' },
        { type: 'ok',     text: '✓ +₦185,000 attributed to /blog/hs-code-8471-nigeria' },
        { type: 'prompt', text: '> Updating dashboard metrics...' },
        { type: 'ok',     text: '✓ Article total revenue: ₦740,000' },
        { type: 'ok',     text: '✓ Conversion rate: 3.2% (142 visits, 5 purchases)' },
        { type: 'accent', text: '> ROI per article: 14.8× monthly subscription cost' },
      ],
    },
    stats: [
      { num: '₦', label: 'revenue attributed per article, tracked via Paystack webhook integration' },
      { num: '1', label: 'parameter (ref_article) automatically injected into all checkout links' },
      { num: '100%', label: 'of published articles enrolled in attribution tracking by default' },
    ],
  },
]

export default function PipelinePage() {
  return (
    <div className={styles.page}>

      {/* ── HERO ── */}
      <div className={styles.hero}>
        <div className={styles.heroLabel}>THE PIPELINE</div>
        <h1 className={styles.heroTitle}>How the Engine Works.</h1>
        <p className={styles.heroSubtext}>
          Six automated layers, operating continuously. From competitive intelligence to live article to attributed revenue — with no human approval required at any stage.
        </p>

        {/* Overview bar */}
        <div className={styles.overviewBar}>
          {[
            { num: '01', name: 'Vampire Extraction' },
            { num: '02', name: 'Semantic Triangulation' },
            { num: '03', name: 'JSON-LD Injection' },
            { num: '04', name: 'CMS Deployment' },
            { num: '05', name: 'Link Repair' },
            { num: '06', name: 'Revenue Attribution' },
          ].map(s => (
            <div key={s.num} className={styles.overviewStep}>
              <div className={styles.overviewStepNum}>{s.num}</div>
              <div className={styles.overviewStepName}>{s.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── STEPS ── */}
      <div className={styles.stepsBody}>
        {STEPS.map(step => (
          <div key={step.num} className={styles.step}>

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
        <div className={styles.ctaTitle}>Six layers. Zero human bottlenecks.</div>
        <p className={styles.ctaSub}>
          Initialize the engine and let it run. Your first content gap extraction is free.
        </p>
        <div className={styles.ctaBtns}>
          <Link href="/onboarding" className={styles.ctaPrimary}>Initialize Engine ↗</Link>
          <Link href="/pricing" className={styles.ctaGhost}>View Pricing</Link>
        </div>
      </div>

    </div>
  )
}
