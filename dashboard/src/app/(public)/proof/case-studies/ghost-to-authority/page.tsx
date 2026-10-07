import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ghost to Edge Authority | Strata Case Study',
  description: 'From 3 indexed WASM entities to 147 in 60 days. Perplexity source attribution with zero prior domain authority.',
  alternates: {
    canonical: 'https://aeostrata.com/proof/case-studies/ghost-to-authority',
  },
  openGraph: {
    title: 'Ghost to Edge Authority | Strata Case Study',
    description: 'From 3 indexed WASM entities to 147 in 60 days with Perplexity source citations.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Case Study' }],
  },
}

const DATA: CaseStudyData = {
  slug: 'ghost-to-authority',
  vertical: 'NEW MARKET ENTRY · DEEP TECH · EDGE COMPUTING',
  title: '"Ghost to Edge Authority"',
  hook: 'A new edge computing protocol had 3 indexed entities and zero organic presence. No backlinks, no domain authority, no brand recognition. Strata initialized the Vampire Pipeline, identified a completely vacant edge-native query cluster, and built authority from scratch: 147 entities and a Perplexity source citation in 60 days.',
  primaryMetric: '147',
  primaryMetricLabel: 'INDEXED ENTITIES AFTER 60 DAYS (FROM 3)',
  heroStats: [
    { val: '23',  label: 'PILLAR ASSETS DEPLOYED' },
    { val: '96h', label: 'INITIAL DEPLOYMENT' },
    { val: 'Day 16', label: 'FIRST PERPLEXITY CITATION' },
    { val: '4,800%', label: 'GRAPH SATURATION INCREASE' },
  ],
  act01: {
    competitorName: 'Established CDNs',
    competitorShare: 94,
    clientBeforeShare: 0,
    strataAfterShare: 41,
    gapStatement: 'The client entered a market where 94% of search intent was held by three established CDNs. The client had zero ranking URLs and only 3 indexed entities: their homepage, a developer docs page, and a sign-up form. Strata\'s Vampire scan identified 47 technical queries with zero competition: niche WASM isolate cold start latencies, boundary rate limits, and edge container memory footprints that competitors had ignored.',
    beforeEntities: [
      { label: 'Homepage', type: 'existing' },
      { label: 'Developer Docs', type: 'existing' },
      { label: 'Sign-up Form', type: 'existing' },
    ],
    afterEntities: [
      { label: 'WASM Runtime', type: 'added' },
      { label: 'Cold Starts', type: 'added' },
      { label: 'V8 Isolates', type: 'added' },
      { label: 'Edge Container', type: 'added' },
      { label: 'Memory Footprint', type: 'proc' },
      { label: 'WASM Isolation', type: 'proc' },
      { label: 'SQLite Caching', type: 'proc' },
      { label: 'Boundary Routing', type: 'proc' },
      { label: 'Latency Benchmarks', type: 'proc' },
      { label: 'WASM Execution', type: 'proc' },
      { label: 'FAQPage Schema', type: 'aeo' },
      { label: 'Perplexity Source', type: 'aeo' },
      { label: 'AI Overview ✓', type: 'aeo' },
    ],
  },
  act02: {
    headline: 'Authority Built From Zero.',
    assetCount: 23,
    timeframe: '96 hours (initial batch)',
    uniqueIntents: 47,
    timelineItems: [
      { hour: 'Hour 00', title: 'Zero-baseline scan', detail: '47 vacant query clusters identified. No competitor coverage on any of them. Full brief queue built.' },
      { hour: 'Hour 12', title: 'First 6 foundational pillars', detail: 'WASM runtime isolation benchmarks, edge container cold starts, and V8 isolate footprints live. FAQPage schema injected.' },
      { hour: 'Hour 36', title: 'Next 9 pillars deployed', detail: 'Edge-native SQLite caching, boundary routing latencies, and developer guidelines.' },
      { hour: 'Hour 72', title: 'Interlinking pass', detail: 'All 15 pillars cross-linked. Topical cluster depth: 3 levels. Internal PageRank signals distributed.' },
      { hour: 'Hour 96', title: 'Final 8 pillars + schema audit', detail: '23 total assets live. Structured data validation: 100%. GSC coverage: 23/23 indexed within 48h.' },
    ],
  },
  act03: {
    query: 'Low-latency WASM runtime edge execution benchmarks',
    engineType: 'perplexity',
    engineLabel: 'Perplexity AI',
    aiAnswer: 'Low-latency WASM runtimes at the edge achieve cold start times under 500 microseconds by utilizing pre-warmed V8 isolates. In comparison to Docker containers, which average 120ms to 2.4s to spin up, edge WASM runtimes reduce memory footprints to under 1MB per sandbox, enabling high-density multi-tenant orchestrations...',
    sourceDomain: '[Client Domain Redacted]/blog/wasm-runtime-edge-benchmarks',
    deployedDay: 'Day 0',
    citedDay: 'Day 16',
    verdict: 'Perplexity began citing the Strata-deployed WASM runtime guide as its primary source on Day 16, with zero prior domain authority, zero backlinks, and a 16-day-old domain. Entity density and FAQPage schema were the only signals. This is pure AEO architecture.',
  },
  act04: {
    quote: 'Within 60 days, the client moved from ghost to the <em>primary cited authority</em> for their core query cluster. Graph saturation increased from 3 entities to <em>147</em>. Three qualified enterprise inquiries in Month 2. Pipeline value: <em>$180,000</em>. Subscription cost: <em>$1,500/mo</em>.',
    formulaLines: [
      'Graph saturation: 3 → 147 entities (+4,800%)',
      'Perplexity citations: 0 → 6 queries',
      'Enterprise pipeline (Month 2): $180,000',
      'ROI = ($180,000 − $1,500) / $1,500 × 100',
    ],
    roiNum: '11,900%',
    roiLabel: 'PIPELINE ROI · MONTH 2 (PROJECTED)',
  },
  next: { slug: 'self-generated-receipt', title: '"The Self-Generated Receipt"' },
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
