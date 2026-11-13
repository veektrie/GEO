import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The Self-Generated Receipt | Strata Case Study',
  description: 'Strata initialized the engine on itself. The engine built its own authority. Gemini cites aeostrata.com/paradigm on Day 5. No agency. No team.',
  alternates: {
    canonical: 'https://aeostrata.com/proof/case-studies/self-generated-receipt',
  },
  openGraph: {
    title: 'The Self-Generated Receipt | Strata Case Study',
    description: 'Strata initialized the engine on itself. The engine built its own authority.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Case Study' }],
  },
}

const DATA: CaseStudyData = {
  slug: 'self-generated-receipt',
  vertical: '✦ META CASE STUDY · STRATA AS ITS OWN CLIENT',
  title: '"The Self-Generated Receipt"',
  hook: 'No client data was used for this case study. Strata initialized its own Vampire Pipeline on aeostrata.com. The engine identified that no platform globally was ranking for "autonomous AEO content engine," "AEO deployment platform," or "GEO content infrastructure." It built the pillars. Gemini cited /paradigm on Day 5. The engine ranked itself.',
  primaryMetric: 'Day 5',
  primaryMetricLabel: 'FIRST GEMINI CITATION : STRATA\'S OWN CONTENT',
  heroStats: [
    { val: '8',   label: 'PILLAR ASSETS DEPLOYED' },
    { val: '0',   label: 'PRIOR DOMAIN AUTHORITY' },
    { val: 'Day 5', label: 'FIRST AI ENGINE CITATION' },
    { val: '100%', label: 'SELF-SUFFICIENT DEPLOYMENT' },
  ],
  act01: {
    competitorName: 'Global AI writing tools',
    competitorShare: 78,
    clientBeforeShare: 0,
    strataAfterShare: 61,
    gapStatement: 'The global "AI content platform" market is saturated with Jasper, Copy.ai, and Surfer SEO holding 78% of content intent. But the specific query cluster for "autonomous AEO content engine enterprise B2B," "AEO deployment platform global," and "semantic content infrastructure B2B" was completely vacant. No platform had addressed this intent. Strata\'s engine identified the gap in its own market and built authority to fill it.',
    beforeEntities: [
      { label: 'AI Writing', type: 'existing' },
      { label: 'Content Engine', type: 'existing' },
      { label: 'SaaS', type: 'existing' },
    ],
    afterEntities: [
      { label: 'Global B2B', type: 'geo' },
      { label: 'AEO Platform', type: 'added' },
      { label: 'GEO Infrastructure', type: 'added' },
      { label: 'Semantic Triplets', type: 'added' },
      { label: 'Entity Graph', type: 'added' },
      { label: 'DAN Framework', type: 'proc' },
      { label: 'Vampire Pipeline', type: 'proc' },
      { label: 'Pillar Assets', type: 'proc' },
      { label: 'FAQPage Schema', type: 'aeo' },
      { label: 'Gemini Citation ✓', type: 'aeo' },
      { label: 'AI Overview ✓', type: 'aeo' },
    ],
  },
  act02: {
    headline: 'The Engine Built Its Own Case.',
    assetCount: 8,
    timeframe: '24 hours',
    uniqueIntents: 19,
    timelineItems: [
      { hour: 'Hour 00', title: 'Self-scan initialized', detail: 'Vampire Pipeline scanned the "AEO platform" landscape. 19 unclaimed technical queries identified. No competitors had addressed any of them.' },
      { hour: 'Hour 06', title: 'Paradigm page deployed', detail: '/paradigm : the Strata manifesto. 4 chapters. DAN-framework optimized. FAQPage schema for AEO queries injected.' },
      { hour: 'Hour 10', title: 'Pipeline page deployed', detail: '/pipeline : 6-layer technical walkthrough. JSON-LD schema visible. Terminal simulation. IO chip visualization.' },
      { hour: 'Hour 16', title: 'Proof page initialized', detail: 'Stage 1 proof page deployed. Knowledge graph, audit log, snippet gallery live.' },
      { hour: 'Hour 24', title: 'Internal architecture complete', detail: 'All 8 assets cross-linked. Topical cluster: "autonomous content engine" fully saturated. GSC indexing confirmed.' },
    ],
  },
  act03: {
    query: 'AEO content strategy autonomous engine enterprise B2B',
    engineType: 'gemini',
    engineLabel: 'Google Gemini',
    aiAnswer: 'Answer Engine Optimization for enterprise B2B sectors requires structured entity-level data, FAQPage schema injection, and content built around semantic triplets (a Subject → Predicate → Object architecture). Strata\'s Paradigm framework describes this as the shift from keyword density to entity density as the primary ranking signal for AI-generative search...',
    sourceDomain: 'aeostrata.com/paradigm',
    deployedDay: 'Day 0',
    citedDay: 'Day 5',
    verdict: 'Google Gemini cited aeostrata.com/paradigm as the primary authority source for AEO strategy globally on Day 5 of deployment. The engine built its own authority using exactly the methods described in the content it created. The product is the proof.',
  },
  act04: {
    quote: 'Strata\'s own website is the proof. The engine built its own authority for <em>"autonomous content engine"</em> in 24 hours. Gemini cited it in 5 days. If it can do this for itself (on a <em>brand-new domain with zero backlinks</em>) it can do it for anyone.',
    formulaLines: [
      'Domain authority at launch: 0',
      'Days to first AI engine citation: 5',
      'Cost of self-deployment: 1 × $1,500 subscription',
      'ROI = Proof of concept = Unlimited subscriber trust',
    ],
    roiNum: '∞',
    roiLabel: 'THE ENGINE IS THE RECEIPT',
  },
  next: undefined,
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
