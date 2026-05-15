import Link from 'next/link'
import type { Metadata } from 'next'
import styles from './case-study.module.css'

export const metadata: Metadata = {
  title: 'Case Studies | Strata Engine',
  description: 'Clinical data-backed teardowns of how Strata dismantled competitor authority across logistics, luxury retail, and new market entry verticals.',
}

const CASE_STUDIES = [
  {
    slug: 'apapa-takeover',
    tag: 'LOGISTICS · B2B',
    title: '"The Apapa Takeover"',
    hook: '0% → 82% ownership of "premium cargo clearance Apapa" in 21 days. Four enterprise leads in the first month.',
    metric: '82%',
    metricLabel: 'SNIPPET CONQUEST RATE',
  },
  {
    slug: 'bespoke-blueprint',
    tag: 'LUXURY RETAIL · B2C',
    title: '"The Bespoke Blueprint"',
    hook: '₦1.2M in attributed Paystack revenue from a single article. AI Overview citation on Day 9.',
    metric: '₦1.2M',
    metricLabel: 'ATTRIBUTED REVENUE · 30 DAYS',
  },
  {
    slug: 'ghost-to-authority',
    tag: 'NEW MARKET ENTRY',
    title: '"Ghost to Authority"',
    hook: 'From 3 indexed entities to 147 in 60 days. Perplexity source attribution from zero domain authority.',
    metric: '4,800%',
    metricLabel: 'GRAPH SATURATION INCREASE',
  },
]

const FEATURED = {
  slug: 'self-generated-receipt',
  tag: '✦ FEATURED · META CASE STUDY',
  title: '"The Self-Generated Receipt"',
  hook: 'Strata initialized the engine on strata.so itself. The engine built the pillars. Strata now ranks for "autonomous content engine Nigeria." No agency. No team. The engine did it.',
  metric: 'Day 5',
  metricLabel: 'FIRST GEMINI CITATION',
}

export default function CaseStudiesIndex() {
  return (
    <div className={styles.indexPage}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/proof">Proof</Link>
        <span>›</span>
        <span style={{ color: 'var(--text-secondary)' }}>Case Studies</span>
      </div>

      {/* Hero */}
      <div className={styles.indexHero}>
        <div className={styles.indexHeroLabel}>STAGE 4 · CASE STUDIES</div>
        <h1 className={styles.indexHeroTitle}>Market Conquest.<br />Clinical Evidence.</h1>
        <p className={styles.indexHeroDesc}>
          Four teardowns. Three verticals. One pattern: the engine identifies the gap, deploys the pillars, captures the snippet, and logs the revenue. Every metric on these pages is traceable to a system log or a Paystack webhook.
        </p>
      </div>

      <div className={styles.indexContent}>
        {/* Featured : Self-Generated Receipt */}
        <Link href={`/proof/case-studies/${FEATURED.slug}`} className={styles.featuredCard}>
          <div>
            <div className={styles.featuredTag}>{FEATURED.tag}</div>
            <div className={styles.featuredTitle}>{FEATURED.title}</div>
            <p className={styles.featuredHook}>{FEATURED.hook}</p>
          </div>
          <div className={styles.featuredMetric}>
            <div className={styles.featuredMetricVal}>{FEATURED.metric}</div>
            <div className={styles.featuredMetricLabel}>{FEATURED.metricLabel}</div>
            <div style={{ marginTop: 16, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)' }}>Read Case Study →</div>
          </div>
        </Link>

        {/* 3-col grid */}
        <div className={styles.caseGrid}>
          {CASE_STUDIES.map(cs => (
            <Link key={cs.slug} href={`/proof/case-studies/${cs.slug}`} className={styles.caseCard}>
              <div className={styles.caseCardVertical}>{cs.tag}</div>
              <div className={styles.caseCardTitle}>{cs.title}</div>
              <p className={styles.caseCardHook}>{cs.hook}</p>
              <div className={styles.caseCardMetric}>
                <div className={styles.caseCardMetricVal}>{cs.metric}</div>
                <div className={styles.caseCardMetricLabel}>{cs.metricLabel}</div>
              </div>
              <div className={styles.readMore}>Read Case Study →</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
