import Link from 'next/link'
import type { Metadata } from 'next'
import styles from './case-study.module.css'

export const metadata: Metadata = {
  title: 'Case Studies | Strata Engine',
  description: 'Clinical data-backed teardowns of how Strata dismantled competitor authority across B2B DevOps, Web3 DeFi, and Deep Tech verticals.',
  alternates: {
    canonical: 'https://aeostrata.com/proof/case-studies',
  },
  openGraph: {
    title: 'Case Studies | Strata Engine',
    description: 'Clinical data-backed teardowns of how Strata dismantled competitor authority across B2B DevOps, Web3 DeFi, and Deep Tech verticals.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Case Studies' }],
  },
}

const CASE_STUDIES = [
  {
    slug: 'api-security-conquest',
    tag: 'DEVOPS · B2B SAAS',
    title: '"The API Security Conquest"',
    hook: '0% → 82% ownership of "SOC2 API security posture audit" in 21 days. Four enterprise inquiries in the first month.',
    metric: '82%',
    metricLabel: 'SNIPPET CONQUEST RATE',
  },
  {
    slug: 'rwa-blueprint',
    tag: 'WEB3 · INSTITUTIONAL DEFI',
    title: '"The RWA Blueprint"',
    hook: '$48,000 in attributed Stripe revenue from a single article. Gemini AI Overview citation on Day 9.',
    metric: '$48,000',
    metricLabel: 'ATTRIBUTED REVENUE · 30 DAYS',
  },
  {
    slug: 'ghost-to-authority',
    tag: 'DEEP TECH · EDGE COMPUTING',
    title: '"Ghost to Edge Authority"',
    hook: 'From 3 indexed WASM entities to 147 in 60 days. Perplexity source attribution from zero prior domain authority.',
    metric: '4,800%',
    metricLabel: 'GRAPH SATURATION INCREASE',
  },
]

const FEATURED = {
  slug: 'self-generated-receipt',
  tag: '✦ FEATURED · META CASE STUDY',
  title: '"The Self-Generated Receipt"',
  hook: 'Strata initialized the engine on aeostrata.com itself. The engine built the pillars. Strata now ranks globally for "autonomous AEO content engine." No agency. No team. The engine did it.',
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
          Four teardowns. Three verticals. One pattern: the engine identifies the gap, deploys the pillars, captures the snippet, and logs the revenue. Every metric on these pages is traceable to a system log or a Stripe webhook.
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
