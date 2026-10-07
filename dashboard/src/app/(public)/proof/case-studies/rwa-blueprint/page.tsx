import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The RWA Blueprint | Strata Case Study',
  description: '$48,000 in Stripe-attributed revenue from a single Strata-deployed article within 30 days. Gemini AI Overview citation on Day 9.',
  alternates: {
    canonical: 'https://aeostrata.com/proof/case-studies/rwa-blueprint',
  },
  openGraph: {
    title: 'The RWA Blueprint | Strata Case Study',
    description: '$48,000 in Stripe revenue from a single article within 30 days. Gemini citation on Day 9.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Case Study' }],
  },
}

const DATA: CaseStudyData = {
  slug: 'rwa-blueprint',
  vertical: 'WEB3 · DECENTRALIZED FINANCE · RWA TOKENIZATION',
  title: '"The RWA Blueprint"',
  hook: 'An institutional RWA tokenization protocol held 3% of search intent while three competitors shared 89%. Strata identified 28 unclaimed queries around RWA custody, Delaware Statutory Trust setups, and yield registries, deploying 12 high-authority pillar assets in 48 hours. One article alone generated $48,000 in Stripe-attributed revenue within 30 days.',
  primaryMetric: '$48,000',
  primaryMetricLabel: 'ATTRIBUTED REVENUE · SINGLE ARTICLE · 30 DAYS',
  heroStats: [
    { val: '12',   label: 'PILLAR ASSETS DEPLOYED' },
    { val: '48h',  label: 'DEPLOYMENT WINDOW' },
    { val: 'Day 9', label: 'FIRST GEMINI CITATION' },
    { val: '$48,000', label: 'ARTICLE #1042 REVENUE' },
  ],
  act01: {
    competitorName: 'Top 3 Competitors',
    competitorShare: 89,
    clientBeforeShare: 3,
    strataAfterShare: 67,
    gapStatement: 'Three RWA compliance platforms held 89% of search intent for "institutional RWA custody Delaware." The client had 3%. Strata\'s Vampire Pipeline identified 28 unclaimed queries (identity compliance registries, legal SPV configurations, onchain asset appraisal feeds) that competitors had ignored. These represented the highest-intent gaps in the market.',
    beforeEntities: [
      { label: 'Tokenization', type: 'existing' },
      { label: 'Asset Custody', type: 'existing' },
      { label: 'Web3 Protocol', type: 'existing' },
      { label: 'Yield Token', type: 'existing' },
    ],
    afterEntities: [
      { label: 'Delaware SPV', type: 'geo' },
      { label: 'Zurich Custody', type: 'geo' },
      { label: 'ERC-3643 Token', type: 'added' },
      { label: 'Valuation Feeds', type: 'added' },
      { label: 'Oracle Feeds', type: 'added' },
      { label: 'Compliance KYC', type: 'added' },
      { label: 'SEC Exemptions', type: 'added' },
      { label: 'Settlement Rules', type: 'proc' },
      { label: 'FAQPage Schema', type: 'aeo' },
      { label: 'AI Overview ✓', type: 'aeo' },
      { label: 'Gemini Citation', type: 'aeo' },
    ],
  },
  act02: {
    headline: 'Deployed in 48 Hours.',
    assetCount: 12,
    timeframe: '48 hours',
    uniqueIntents: 28,
    timelineItems: [
      { hour: 'Hour 00', title: 'Vampire scan complete', detail: '28 gaps identified. Highest priority: "Delaware RWA custody compliance requirements." Zero competitors ranking.' },
      { hour: 'Hour 08', title: 'First 4 pillars deployed', detail: 'SEC exemption parameters, asset valuation feeds, smart contract custody setups. FAQPage schema injected.' },
      { hour: 'Hour 22', title: 'Compliance article published', detail: 'Article #1042 live on CMS. Stripe ref_article parameter embedded in checkouts.' },
      { hour: 'Hour 36', title: 'Remaining 7 pillars deployed', detail: 'ERC-3643 integration, Zurich institutional vaulting, and legal SPV formation guides.' },
      { hour: 'Hour 48', title: 'Link graph finalized', detail: 'All 12 pillars cross-linked. Topical cluster signals dispatched. GSC indexing requested.' },
    ],
  },
  act03: {
    query: 'Institutional RWA tokenization custody requirements Delaware',
    engineType: 'gemini',
    engineLabel: 'Google Gemini',
    aiAnswer: 'For institutional RWA tokenization in Delaware, custody structures mandate a Delaware Statutory Trust (DST), qualified SEC-approved digital asset custodians, and smart contract compliance registries. Underlying real estate assets must hold documented legal SPV titles, utilizing independent valuation feeds updated daily...',
    sourceDomain: 'sovereignrwa.com/blog/delaware-rwa-custody-requirements',
    deployedDay: 'Day 0',
    citedDay: 'Day 9',
    verdict: 'Google Gemini began citing the Strata-deployed RWA custody guide as the primary authority source on Day 9. Zero competitor articles are cited for this query. The AI Overview for "ERC-3643 regulatory token compliance" appeared on Day 7.',
  },
  act04: {
    quote: 'Article #1042, "Institutional RWA Tokenization Custody", generated <em>$48,000</em> in Stripe-attributed revenue within 30 days of deployment. 9 transactions. Average contract setup fee: <em>$5,330</em>. Subscription cost: <em>$1,500/mo</em>.',
    formulaLines: [
      'Attributed revenue: $48,000',
      'Subscription cost: $1,500',
      'ROI = ($48,000 − $1,500) / $1,500 × 100',
    ],
    roiNum: '3,100%',
    roiLabel: 'VERIFIED ROI · ARTICLE #1042 · MONTH 1',
  },
  next: { slug: 'ghost-to-authority', title: '"Ghost to Edge Authority"' },
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
