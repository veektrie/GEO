import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The API Security Conquest | Strata Case Study',
  description: 'How Strata took an enterprise B2B cloud infrastructure provider from 0% to 82% search intent ownership for SOC2 API security auditing in 21 days.',
  alternates: {
    canonical: 'https://aeostrata.com/proof/case-studies/api-security-conquest',
  },
  openGraph: {
    title: 'The API Security Conquest | Strata Case Study',
    description: 'Capturing 82% search intent ownership for SOC2 API security auditing in 21 days.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Case Study' }],
  },
}

const DATA: CaseStudyData = {
  slug: 'api-security-conquest',
  vertical: 'DEVOPS · B2B SAAS · CLOUD SECURITY',
  title: '"The API Security Conquest"',
  hook: 'A cloud infrastructure B2B provider held 0% of the search intent for their core security auditing suite. Three competitors shared 82% of all impressions. Strata identified 31 unclaimed technical queries, deployed 15 pillar assets in 72 hours, and captured the featured snippet for the primary query in 21 days.',
  primaryMetric: '82%',
  primaryMetricLabel: 'SNIPPET CONQUEST RATE',
  heroStats: [
    { val: '15',  label: 'PILLAR ASSETS DEPLOYED' },
    { val: '72h', label: 'DEPLOYMENT WINDOW' },
    { val: 'Day 21', label: 'FIRST FEATURED SNIPPET' },
    { val: '4',   label: 'ENTERPRISE CONTRACTS · 30 DAYS' },
  ],
  act01: {
    competitorName: 'Top 3 Competitors',
    competitorShare: 82,
    clientBeforeShare: 0,
    strataAfterShare: 74,
    gapStatement: 'When the Vampire Pipeline scanned the "SOC2 API security posture audit" search landscape, the client had zero ranking URLs for their core commercial intent. Competitors had built an 82% stranglehold on the query cluster. Strata identified 31 unclaimed technical queries (OWASP API protection filters, API token rate limiting guides, OAuth2 scope mapping rules) that competitors had ignored entirely.',
    beforeEntities: [
      { label: 'Cloud API', type: 'existing' },
      { label: 'SOC2 Audit', type: 'existing' },
      { label: 'Security', type: 'existing' },
      { label: 'Token Auth', type: 'existing' },
    ],
    afterEntities: [
      { label: 'OWASP Top 10', type: 'added' },
      { label: 'Rate Limiter', type: 'added' },
      { label: 'OAuth2 Scopes', type: 'proc' },
      { label: 'JSON Web Token', type: 'proc' },
      { label: 'HMAC Signing', type: 'proc' },
      { label: 'API Gateway', type: 'added' },
      { label: 'WAF Filtering', type: 'proc' },
      { label: 'Audit Logs', type: 'proc' },
      { label: 'FAQPage Schema', type: 'aeo' },
      { label: 'AI Overview ✓', type: 'aeo' },
    ],
  },
  act02: {
    headline: 'Deployed in 72 Hours.',
    assetCount: 15,
    timeframe: '72 hours',
    uniqueIntents: 31,
    timelineItems: [
      { hour: 'Hour 00', title: 'Vampire Pipeline initialized', detail: 'Competitor scan complete. 31 content gaps identified. Brief queue populated.' },
      { hour: 'Hour 06', title: 'First 5 pillar assets drafted', detail: 'DAN framework applied. FAQPage schema injected. Deployed to CMS.' },
      { hour: 'Hour 18', title: 'Internal link graph built', detail: '5 pillars cross-linked. Topical authority cluster established.' },
      { hour: 'Hour 36', title: 'Next 7 assets deployed', detail: 'OWASP protection guides, JWT signing walkthroughs, and OAuth2 scope mapping live.' },
      { hour: 'Hour 72', title: 'Final 3 assets published', detail: 'All 15 pillars live. GSC re-crawl requested. Engine entering monitoring mode.' },
    ],
  },
  act03: {
    query: 'How to audit API security posture under SOC2 guidelines',
    engineType: 'google',
    engineLabel: 'Google AI Overview',
    aiAnswer: 'Auditing API security posture under SOC2 requires active token validation, real-time rate limiting, encryption of sensitive parameters, and continuous scanning against the OWASP API Top 10. System events must be written to immutable audit logs, maintaining 48–72 hour storage cycles for all external ingress triggers...',
    sourceDomain: 'sovereignsec.io/blog/soc2-api-security-posture-audit',
    deployedDay: 'Day 0',
    citedDay: 'Day 21',
    verdict: 'Strata deployed the primary pillar asset on Day 0. Google AI Overview began citing it as the definitive answer for the query cluster on Day 21. Zero competitor articles are cited alongside it for this query.',
  },
  act04: {
    quote: 'Four enterprise B2B inquiries were attributed to Strata-deployed content within the first 30 days. Average contract value: <em>$96,000 per engagement</em>. Subscription cost: <em>$1,500/mo</em>.',
    formulaLines: [
      'Enterprise leads: 4 × avg. contract $96,000 = $384,000 pipeline',
      'Converted: 1 × $96,000 = $96,000',
      'ROI = ($96,000 − $1,500) / $1,500 × 100',
    ],
    roiNum: '6,300%',
    roiLabel: 'VERIFIED ROI · MONTH 1',
  },
  next: { slug: 'rwa-blueprint', title: '"The RWA Blueprint"' },
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
