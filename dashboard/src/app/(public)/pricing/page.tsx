'use client'

import { useState } from 'react'
import styles from '@/app/pricing/pricing.module.css'
import legalStyles from '@/app/privacy/legal.module.css'
import Link from 'next/link'

const TIERS = [
  {
    name: 'STARTER', caption: 'For businesses just entering the content game',
    monthly: 49, annualMo: 34, annualTotal: 408, annualSave: 180,
    cta: 'Get Started', href: '/onboarding', btnClass: styles.btnGhost,
    features: ['5 verified articles/month','Competitor gap scan (3 rivals)','Auto-generated JSON-LD schema','Deploy to 1 site (Next.js or Webflow)','Internal link maintenance','Email support'],
    missing: ['Multi-model fact verification','Revenue attribution dashboard','White-label reports','Priority queue'],
  },
  {
    name: 'GROWTH', caption: 'For consistent content-driven lead generation', offBadge: '20% OFF',
    monthly: 129, annualMo: 99, annualTotal: 1188, annualSave: 360,
    cta: 'Get Started', href: '/onboarding', btnClass: styles.btnAccent,
    features: ['15 verified articles/month','Competitor gap scan (10 rivals)','Multi-model fact verification','Auto-generated JSON-LD schema','Deploy to 2 sites','Automatic internal link repair','Click-rate optimizer (title rewrites)','Priority email support'],
    missing: ['Revenue attribution dashboard','White-label reports'],
  },
  {
    name: 'AUTHORITY', caption: 'For businesses building serious search dominance', popular: true, offBadge: '25% OFF',
    monthly: 299, annualMo: 224, annualTotal: 2688, annualSave: 900,
    cta: 'Get Started', href: '/onboarding', btnClass: styles.btnPopular,
    features: ['40 verified articles/month','Unlimited competitor scanning','Multi-model fact verification','Location-based content variants','Auto-generated JSON-LD schema','Deploy to 5 sites','Automatic internal link repair','Click-rate optimizer','Revenue attribution dashboard','Paystack webhook integration','Priority support + onboarding call'],
    missing: ['White-label reports'],
  },
  {
    name: 'ENTERPRISE', caption: 'For agencies and multi-site operators', enterprise: true, offBadge: '30% OFF',
    monthly: 699, annualMo: 489, annualTotal: 5868, annualSave: 2520,
    cta: 'Contact Team', href: '/contact', btnClass: styles.btnEnterprise,
    features: ['Unlimited verified articles','Unlimited competitor scanning','Multi-model fact verification','Location-based content variants','Deploy to unlimited sites','White-label reports','Revenue attribution dashboard','Custom CMS adapter integration','Dedicated publishing pipeline','Shared workspace (up to 15 seats)','Priority Slack channel + SLA'],
    missing: [],
  },
]

const COMPARE_ROWS = [
  ['Articles/month',       '5',       '15',          '40',          'Unlimited'],
  ['Competitor scans',     '3 rivals','10 rivals',   'Unlimited',   'Unlimited'],
  ['Sites deployed',       '1',       '2',           '5',           'Unlimited'],
  ['JSON-LD schema',       '✓',       '✓',           '✓',           '✓'],
  ['Internal link repair', '✓',       '✓',           '✓',           '✓'],
  ['Multi-model verify',   '–',       '✓',           '✓',           '✓'],
  ['Location variants',    '–',       '–',           '✓',           '✓'],
  ['CTR optimizer',        '–',       '✓',           '✓',           '✓'],
  ['Revenue attribution',  '–',       '–',           '✓',           '✓'],
  ['Paystack webhook',     '–',       '–',           '✓',           '✓'],
  ['White-label reports',  '–',       '–',           '–',           '✓'],
  ['Custom CMS adapter',   '–',       '–',           '–',           '✓'],
  ['Workspace seats',      '1',       '1',           '3',           '15'],
  ['Support',              'Email',   'Priority email','Onboarding','Slack + SLA'],
]

const FAQS = [
  { q: 'What counts as one "verified article"?', a: 'One article is a piece of content written by the Strata engine and passed through its multi-model fact verification layer before being published to your CMS. Articles range from 800 to 2,500 words depending on the topic\'s competitive depth.' },
  { q: 'Can I pause my subscription?', a: 'Yes. You can pause the engine from your dashboard at any time. Pausing stops new articles from being queued but does not cancel your subscription or affect billing. Unused capacity from a paused period does not roll over.' },
  { q: 'What CMS platforms are supported?', a: 'Strata currently supports Next.js (via webhook), Webflow (via REST API), and WordPress (via REST API). Custom adapter integrations are available on the Enterprise plan.' },
  { q: 'What is Competitor Vampire Extraction?', a: 'Vampire Extraction is Strata\'s proprietary process of analysing competitor domains to identify content gaps — topics they rank for that you don\'t. The engine then queues article briefs, prioritised by search intent.' },
  { q: 'Will articles on one account affect another?', a: 'Never. Each Operator account is fully isolated via Supabase Row Level Security. Your semantic data, competitor intelligence, and content vectors are not shared with or accessible by any other account.' },
  { q: 'How does revenue attribution work?', a: 'Strata appends a ref_article parameter to your Paystack checkout links. When a transaction completes, the webhook reports back which article drove the conversion. The Attribution Dashboard then displays revenue per article.' },
  { q: 'Can I change plans mid-cycle?', a: 'Yes. Upgrading mid-cycle prorates the charge immediately and increases your Allocated Capacity. Downgrading takes effect at the next billing cycle.' },
]

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  return (
    <div className={styles.pricingPage}>
      <main>
        <div className={styles.pricingHeader}>
          <div className={legalStyles.legalBadge}>PRICING</div>
          <h1 className={styles.pricingHeadline}>Simple, Transparent Pricing.</h1>
          <p className={styles.pricingSubhead}>
            One flat subscription runs your entire content operation.<br />
            No agency markups. No per-article fees. No surprises.
          </p>
          <div className={styles.toggleRow}>
            <span className={!annual ? styles.toggleActive : styles.toggleLabel}>Monthly</span>
            <button className={styles.toggleBtn} onClick={() => setAnnual(p => !p)} aria-label="Toggle annual billing">
              <span className={`${styles.toggleKnob} ${annual ? styles.toggleKnobOn : ''}`} />
            </button>
            <span className={annual ? styles.toggleActive : styles.toggleLabel}>Annual</span>
            {annual && <span className={styles.saveBadge}>30% OFF</span>}
          </div>
        </div>

        <div className="container">
          <div className={styles.cardsGrid}>
            {TIERS.map(tier => (
              <div key={tier.name} className={`${styles.card} ${tier.popular ? styles.cardPopular : ''} ${tier.enterprise ? styles.cardEnterprise : ''}`}>
                {tier.popular    && <div className={styles.popularBadge}>✦ MOST POPULAR</div>}
                {tier.enterprise && <div className={styles.enterpriseBadge}>★ BEST VALUE</div>}
                <div className={styles.cardName}>
                  {tier.name}
                  {tier.offBadge && annual && <span className={styles.offBadge}>{tier.offBadge}</span>}
                </div>
                <div className={styles.cardCaption}>{tier.caption}</div>
                <div className={styles.cardPrice}>
                  {annual && <span className={styles.oldPrice}>${tier.monthly}</span>}
                  <span className={styles.price}>${annual ? tier.annualMo : tier.monthly}</span>
                  <span className={styles.per}>/mo</span>
                </div>
                <div className={styles.billing}>
                  {annual ? `Billed $${tier.annualTotal.toLocaleString()}/yr · Save $${tier.annualSave.toLocaleString()}` : 'Billed monthly'}
                </div>
                <Link href={tier.href} className={`${styles.cardBtn} ${tier.btnClass}`}>{tier.cta}</Link>
                <div className={styles.cardDivider} />
                <ul className={styles.featureList}>
                  {tier.features.map(f => <li key={f}><span className={styles.check}>✓</span>{f}</li>)}
                  {tier.missing.map(f  => <li key={f} className={styles.featureDim}><span className={styles.cross}>✕</span>{f}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.compareSection}>
            <h2 className={styles.compareSectionTitle}>Full Feature Comparison</h2>
            <div className={styles.compareTable}>
              <div className={styles.compareHeader}>
                <div />
                {['Starter','Growth','Authority','Enterprise'].map(n => <div key={n} className={styles.compareHeaderCell}>{n}</div>)}
              </div>
              {COMPARE_ROWS.map(([label, ...vals]) => (
                <div key={label} className={styles.compareRow}>
                  <div className={styles.compareLabel}>{label}</div>
                  {vals.map((v, i) => (
                    <div key={i} className={`${styles.compareVal} ${v==='✓' ? styles.compareYes : v==='–' ? styles.compareNo : ''}`}>{v}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.faqSection}>
            <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqGrid}>
              {FAQS.map(f => (
                <div key={f.q} className={styles.faqCard}>
                  <div className={styles.faqQ}>{f.q}</div>
                  <div className={styles.faqA}>{f.a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.bottomCta}>
            <div className={styles.bottomCtaText}>Ready to own your search rankings?</div>
            <Link href="/onboarding" className={styles.bottomCtaBtn}>Initialize Engine ↗</Link>
            <div className={styles.bottomCtaMeta}>No credit card required · First extraction free · Deploy in 72 hours</div>
          </div>
        </div>
      </main>
    </div>
  )
}
