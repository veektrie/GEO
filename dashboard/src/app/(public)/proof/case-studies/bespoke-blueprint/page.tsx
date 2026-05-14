import CaseStudyPage from '@/components/CaseStudyPage'
import type { CaseStudyData } from '@/components/CaseStudyPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The Bespoke Blueprint — Strata Case Study',
  description: '₦1.2M in Paystack-attributed revenue from a single Strata-deployed article within 30 days. Gemini AI Overview citation on Day 9.',
}

const DATA: CaseStudyData = {
  slug: 'bespoke-blueprint',
  vertical: 'LUXURY RETAIL · B2C · EXECUTIVE TAILORING',
  title: '"The Bespoke Blueprint"',
  hook: 'A Lagos-based bespoke tailoring brand held 3% of search intent while three competitors shared 89%. Strata identified 28 unclaimed queries around executive tailoring, fabric sourcing, and suit processes — and deployed 12 high-authority pillar assets in 48 hours. One article alone generated ₦1.2M in Paystack-attributed revenue within 30 days.',
  primaryMetric: '₦1.2M',
  primaryMetricLabel: 'ATTRIBUTED REVENUE · SINGLE ARTICLE · 30 DAYS',
  heroStats: [
    { val: '12',   label: 'PILLAR ASSETS DEPLOYED' },
    { val: '48h',  label: 'DEPLOYMENT WINDOW' },
    { val: 'Day 9', label: 'FIRST GEMINI CITATION' },
    { val: '₦1.2M', label: 'ARTICLE #1042 REVENUE' },
  ],
  act01: {
    competitorName: 'Top 3 Competitors',
    competitorShare: 89,
    clientBeforeShare: 3,
    strataAfterShare: 67,
    gapStatement: 'Three Lagos tailoring brands held 89% of search intent for "executive bespoke suits Lagos." The client had 3%. Strata\'s Vampire Pipeline identified 28 unclaimed queries — fabric weight guides, climate-appropriate lining choices, the 5-day suit process — that competitors had never addressed. These were the highest-intent, lowest-competition gaps in the market.',
    beforeEntities: [
      { label: 'Tailoring', type: 'existing' },
      { label: 'Lagos', type: 'existing' },
      { label: 'Bespoke', type: 'existing' },
      { label: 'Custom Suits', type: 'existing' },
      { label: 'Men\'s Fashion', type: 'existing' },
    ],
    afterEntities: [
      { label: 'Abuja', type: 'geo' },
      { label: 'Port Harcourt', type: 'geo' },
      { label: 'C-Suite Client', type: 'added' },
      { label: 'Wedding Market', type: 'added' },
      { label: '400g Wool', type: 'mat' },
      { label: 'Yorkshire Mills', type: 'mat' },
      { label: 'French Lining', type: 'mat' },
      { label: 'Lagos Humidity', type: 'added' },
      { label: 'Harmattan Season', type: 'added' },
      { label: '5-Day Process', type: 'proc' },
      { label: 'First Fitting', type: 'proc' },
      { label: 'Pattern Cutting', type: 'proc' },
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
      { hour: 'Hour 00', title: 'Vampire scan complete', detail: '28 gaps identified. Highest priority: "5-day corporate suit process Nigeria." Zero competitors ranking.' },
      { hour: 'Hour 08', title: 'First 4 pillars deployed', detail: 'Executive wardrobe guide, fabric weight explainer, Lagos humidity lining guide. FAQPage schema injected on each.' },
      { hour: 'Hour 22', title: '5-Day Process article published', detail: 'Article #1042 live on Webflow. Paystack ref_article param embedded in CTA links.' },
      { hour: 'Hour 36', title: 'Remaining 7 pillars deployed', detail: 'Wedding market, Abuja executive guide, Yorkshire Mills sourcing explainer.' },
      { hour: 'Hour 48', title: 'Link graph finalized', detail: 'All 12 pillars cross-linked. Topical cluster signals dispatched. GSC indexing requested.' },
    ],
  },
  act03: {
    query: 'Best bespoke tailor Lagos executive suits',
    engineType: 'gemini',
    engineLabel: 'Google Gemini',
    aiAnswer: 'For executive-grade bespoke tailoring in Lagos, suit construction begins with a fabric weight assessment. For Lagos\'s climate, 280–320g wool with a French lining is recommended to resist humidity. The 5-day bespoke process covers measurement, pattern cutting, first fitting, adjustments, and final delivery...',
    sourceDomain: 'veeclothing.ng/guides/executive-wardrobe-lagos',
    deployedDay: 'Day 0',
    citedDay: 'Day 9',
    verdict: 'Google Gemini began citing the Strata-deployed executive wardrobe guide as the primary authority source for Lagos executive tailoring on Day 9. Zero competitor articles are cited for this query. The AI Overview for "5-day corporate suit process Nigeria" appeared on Day 7.',
  },
  act04: {
    quote: 'Article #1042 — "The 5-Day Corporate Suit Process" — generated <em>₦1,200,000</em> in Paystack-attributed revenue within 30 days of deployment. 9 transactions. Average order value: <em>₦133,000</em>. Subscription cost: <em>₦29,000/mo</em>.',
    formulaLines: [
      'Attributed revenue: ₦1,200,000',
      'Subscription cost: ₦29,000',
      'ROI = (₦1,200,000 − ₦29,000) / ₦29,000 × 100',
    ],
    roiNum: '4,038%',
    roiLabel: 'VERIFIED ROI · ARTICLE #1042 · MONTH 1',
  },
  next: { slug: 'ghost-to-authority', title: '"Ghost to Authority"' },
}

export default function Page() {
  return <CaseStudyPage data={DATA} />
}
