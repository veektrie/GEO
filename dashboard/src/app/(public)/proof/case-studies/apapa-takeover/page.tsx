import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The Apapa Takeover — Strata Case Study',
  description: 'How Strata took a freight company from 0% to 82% search intent ownership for premium cargo clearance at Apapa in 21 days.',
}

const DATA: CaseStudyData = {
  slug: 'apapa-takeover',
  vertical: 'LOGISTICS · B2B · FREIGHT & CLEARANCE',
  title: '"The Apapa Takeover"',
  hook: 'A Lagos-based freight operator held 0% of the search intent for their core service. Three competitors shared 82% of all impressions. Strata identified 31 unclaimed technical queries, deployed 15 pillar assets in 72 hours, and captured the featured snippet for the primary query in 21 days.',
  primaryMetric: '82%',
  primaryMetricLabel: 'SNIPPET CONQUEST RATE',
  heroStats: [
    { val: '15',  label: 'PILLAR ASSETS DEPLOYED' },
    { val: '72h', label: 'DEPLOYMENT WINDOW' },
    { val: 'Day 21', label: 'FIRST FEATURED SNIPPET' },
    { val: '4',   label: 'ENTERPRISE LEADS · 30 DAYS' },
  ],
  act01: {
    competitorName: 'Top 3 Competitors',
    competitorShare: 82,
    clientBeforeShare: 0,
    strataAfterShare: 74,
    gapStatement: 'When the Vampire Pipeline scanned the "premium cargo clearance Apapa" search landscape, the client had zero ranking URLs for their core commercial intent. Competitors had built an 82% stranglehold on the query cluster. Strata identified 31 unclaimed technical queries — HS codes, Form M procedures, pre-clearance timelines — that competitors had ignored entirely.',
    beforeEntities: [
      { label: 'Freight', type: 'existing' },
      { label: 'Lagos', type: 'existing' },
      { label: 'Clearance', type: 'existing' },
      { label: 'Export', type: 'existing' },
    ],
    afterEntities: [
      { label: 'Apapa Wharf', type: 'geo' },
      { label: 'Tin Can Island', type: 'geo' },
      { label: 'Abuja ICD', type: 'geo' },
      { label: 'HS Code 8471', type: 'added' },
      { label: 'Form M', type: 'proc' },
      { label: 'Pre-clearance', type: 'proc' },
      { label: 'Combined Exam Report', type: 'proc' },
      { label: 'Duty Drawback', type: 'proc' },
      { label: 'NCS Handbook', type: 'added' },
      { label: 'ECOWAS CET', type: 'added' },
      { label: 'C-Suite Cargo', type: 'added' },
      { label: '48–72h Processing', type: 'proc' },
      { label: 'Premium Cargo', type: 'added' },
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
      { hour: 'Hour 06', title: 'First 5 pillar assets drafted', detail: 'DAN framework applied. FAQPage schema injected. Deployed to Webflow.' },
      { hour: 'Hour 18', title: 'Internal link graph built', detail: '5 pillars cross-linked. Topical authority cluster established.' },
      { hour: 'Hour 36', title: 'Next 7 assets deployed', detail: 'HS code guides, Form M walkthroughs, and pre-clearance timelines live.' },
      { hour: 'Hour 72', title: 'Final 3 assets published', detail: 'All 15 pillars live. GSC re-crawl requested. Engine entering monitoring mode.' },
    ],
  },
  act03: {
    query: 'How to clear premium cargo at Apapa port Nigeria',
    engineType: 'google',
    engineLabel: 'Google AI Overview',
    aiAnswer: 'Premium cargo clearance at Apapa Wharf requires a Form M filed within 60 days of booking, a Combined Examination Report, and a licensed NCS clearing agent. Pre-cleared commercial shipments process in 48–72 hours. HS Code 8471 attracts 0% import duty under the ECOWAS CET schedule...',
    sourceDomain: 'sovereignfreights.ng/blog/apapa-premium-cargo-clearance',
    deployedDay: 'Day 0',
    citedDay: 'Day 21',
    verdict: 'Strata deployed the primary pillar asset on Day 0. Google AI Overview began citing it as the definitive answer for the query cluster on Day 21. Zero competitor articles are cited alongside it for this query.',
  },
  act04: {
    quote: 'Four enterprise freight inquiries were attributed to Strata-deployed content within the first 30 days. Average contract value: <em>₦4.8M per engagement</em>. Subscription cost: <em>₦29,000/mo</em>.',
    formulaLines: [
      'Enterprise leads: 4 × avg. contract ₦4.8M = ₦19.2M pipeline',
      'Converted: 1 × ₦4.8M = ₦4,800,000',
      'ROI = (₦4,800,000 − ₦29,000) / ₦29,000 × 100',
    ],
    roiNum: '16,455%',
    roiLabel: 'VERIFIED ROI · MONTH 1',
  },
  next: { slug: 'bespoke-blueprint', title: '"The Bespoke Blueprint"' },
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
