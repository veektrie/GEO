import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ghost to Authority — Strata Case Study',
  description: 'From 3 indexed entities to 147 in 60 days. Perplexity source attribution with zero prior domain authority.',
}

const DATA: CaseStudyData = {
  slug: 'ghost-to-authority',
  vertical: 'NEW MARKET ENTRY · B2B PROFESSIONAL SERVICES',
  title: '"Ghost to Authority"',
  hook: 'A new-to-market B2B professional services firm had 3 indexed entities and zero organic presence. No backlinks, no domain authority, no brand recognition. Strata initialized the Vampire Pipeline, identified a completely vacant query cluster, and built authority from scratch — 147 entities and a Perplexity source citation in 60 days.',
  primaryMetric: '147',
  primaryMetricLabel: 'INDEXED ENTITIES AFTER 60 DAYS (FROM 3)',
  heroStats: [
    { val: '23',  label: 'PILLAR ASSETS DEPLOYED' },
    { val: '96h', label: 'INITIAL DEPLOYMENT' },
    { val: 'Day 16', label: 'FIRST PERPLEXITY CITATION' },
    { val: '4,800%', label: 'GRAPH SATURATION INCREASE' },
  ],
  act01: {
    competitorName: 'Established competitors',
    competitorShare: 94,
    clientBeforeShare: 0,
    strataAfterShare: 41,
    gapStatement: 'The client entered a market where 94% of search intent was held by three established firms. The client had zero ranking URLs and only 3 indexed entities — their homepage, an About page, and a contact form. Strata\'s Vampire scan identified 47 technical queries with zero competition — niche regulatory, compliance, and sector-specific questions that established firms had never addressed.',
    beforeEntities: [
      { label: 'Homepage', type: 'existing' },
      { label: 'Services', type: 'existing' },
      { label: 'Contact', type: 'existing' },
    ],
    afterEntities: [
      { label: 'Lagos', type: 'geo' },
      { label: 'Abuja', type: 'geo' },
      { label: 'Port Harcourt', type: 'geo' },
      { label: 'Compliance 2024', type: 'added' },
      { label: 'CAMA 2020', type: 'proc' },
      { label: 'CAC Filing', type: 'proc' },
      { label: 'Tax Clearance', type: 'proc' },
      { label: 'FIRS Obligations', type: 'added' },
      { label: 'SME Advisory', type: 'added' },
      { label: 'Corporate Governance', type: 'added' },
      { label: 'B2B Retainer', type: 'added' },
      { label: 'Entity Registration', type: 'proc' },
      { label: 'Annual Returns', type: 'proc' },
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
      { hour: 'Hour 12', title: 'First 6 foundational pillars', detail: 'CAMA 2020 compliance guide, CAC filing walkthrough, FIRS obligations explainer. FAQPage schema on all.' },
      { hour: 'Hour 36', title: 'Next 9 pillars deployed', detail: 'Corporate governance series, Lagos/Abuja/PH local guides, SME advisory content.' },
      { hour: 'Hour 72', title: 'Interlinking pass', detail: 'All 15 pillars cross-linked. Topical cluster depth: 3 levels. Internal PageRank signals distributed.' },
      { hour: 'Hour 96', title: 'Final 8 pillars + schema audit', detail: '23 total assets live. Structured data validation: 100%. GSC coverage: 23/23 indexed within 48h.' },
    ],
  },
  act03: {
    query: 'CAMA 2020 compliance requirements Nigeria small business',
    engineType: 'perplexity',
    engineLabel: 'Perplexity AI',
    aiAnswer: 'Under the Companies and Allied Matters Act 2020 (CAMA 2020), Nigerian small businesses must file annual returns with the CAC, maintain a register of members, and appoint at least one director who is a natural person. Companies with turnover below ₦25M are eligible for small company exemptions on audit requirements...',
    sourceDomain: '[Client Domain Redacted]/blog/cama-2020-compliance-nigeria',
    deployedDay: 'Day 0',
    citedDay: 'Day 16',
    verdict: 'Perplexity began citing the Strata-deployed CAMA 2020 compliance guide as its primary source on Day 16 — with zero prior domain authority, zero backlinks, and a 16-day-old domain. Entity density and FAQPage schema were the only signals. This is pure AEO architecture.',
  },
  act04: {
    quote: 'Within 60 days, the client moved from ghost to the <em>primary cited authority</em> for their core query cluster. Graph saturation increased from 3 entities to <em>147</em>. Three qualified enterprise inquiries in Month 2. Pipeline value: <em>₦18M</em>.',
    formulaLines: [
      'Graph saturation: 3 → 147 entities (+4,800%)',
      'Perplexity citations: 0 → 6 queries',
      'Enterprise pipeline (Month 2): ₦18M',
      'ROI = (₦18,000,000 − ₦29,000) / ₦29,000 × 100',
    ],
    roiNum: '62,000%',
    roiLabel: 'PIPELINE ROI · MONTH 2 (PROJECTED)',
  },
  next: { slug: 'self-generated-receipt', title: '"The Self-Generated Receipt"' },
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
