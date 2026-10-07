import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../../gtm.module.css'

export const metadata: Metadata = {
  title: 'Stablecoin Remittance GTM Case Study | Strata GTM Engineering',
  description:
    'Forensic teardown of how Strata re-architected revenue infrastructure for a stablecoin cross-border remittance platform, cutting capital waste by 25% and lifting signup velocity by 18%.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/case-studies/onedosh',
  },
  openGraph: {
    title: 'Stablecoin Remittance GTM Case Study | Strata',
    description: 'Rebuilding GTM revenue infrastructure for stablecoin cross-border rails.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Case Study' }],
  },
}

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Rebuilding Revenue Infrastructure for a Stablecoin Cross-Border Remittance Platform',
  description: 'GTM engineering case study detailing CRM re-architecture, automated enrichment pipelines, and cohort attribution.',
  url: 'https://aeostrata.com/services/gtm-engineering/case-studies/onedosh',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://aeostrata.com/services/gtm-engineering/case-studies/onedosh',
  },
  datePublished: '2026-09-15T00:00:00Z',
  dateModified: '2026-10-07T00:00:00Z',
  inLanguage: 'en-US',
  publisher: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  author: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
}

export default function OneDoshCaseStudyPage() {
  return (
    <>
      <Script
        id="ld-cs-onedosh"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/gtm-engineering">GTM Engineering</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <Link href="/services/gtm-engineering#case-studies">Case Studies</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Stablecoin Remittance Platform</span>
        </nav>

        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>CASE STUDY · FINTECH &amp; PAYMENTS</div>
          <h1 className={styles.heroTitle}>
            Rebuilding Revenue Infrastructure for a Stablecoin Remittance Platform
          </h1>
          <p className={styles.heroSubtext}>
            Rebuilt the go-to-market backbone for a stablecoin-enabled B2B and P2P remittance platform, turning fragmented signal into a predictable pipeline system in under 90 days.
          </p>
          <div className={styles.statStrip} style={{ marginTop: 32 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>-25%</div>
              <div className={styles.statStripLabel}>Capital waste reduction via cohort attribution</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>+18%</div>
              <div className={styles.statStripLabel}>User sign-up velocity lift in 90 days</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>10</div>
              <div className={styles.statStripLabel}>Distinct user cohorts mapped end-to-end</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Chapter 1 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>01 · THE COMMERCIAL FRICTION</div>
            <h2 className={styles.chapterTitle}>The Challenge: Vanity Signals in High-Velocity Fintech</h2>
            <div className={styles.prose}>
              <p>
                Operating in a category where trust and conversion velocity dictate survival, the client needed to capture cross-border stablecoin market share across freelancers, tuition payers, and corporate senders.
              </p>
              <div className={styles.pullQuote}>
                <p>The platform lacked a coherent lifecycle model, defined market segments, or channel analytics to distinguish activated wallets from vanity signups.</p>
              </div>
              <p>
                Without lifecycle attribution, marketing spend was being allocated across channels without clear visibility into which touchpoints produced recurring transaction volume versus unactivated accounts.
              </p>
            </div>
          </div>

          {/* Chapter 2 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>02 · SYSTEMIC EXECUTION</div>
            <h2 className={styles.chapterTitle}>The Architecture: CRM Re-Architecture &amp; Data Pipelines</h2>
            <div className={styles.prose}>
              <p>
                Strata re-architected the company&apos;s HubSpot CRM from the ground up: restructuring lifecycle stages, custom properties, and multi-touch sequence attribution so that every touchpoint fed a single source of revenue truth.
              </p>
              <p>
                In parallel, we constructed an automated enrichment pipeline using Clay and Apollo to map the full total addressable market (TAM) across three payment segments:
              </p>
            </div>
            <div className={styles.deliverableList} style={{ marginTop: 24 }}>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>01</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Freelancer Cross-Border Remittance</div>
                  <div className={styles.deliverableDesc}>Targeting global contractors receiving international payouts with low fee sensitivity and high transaction frequency.</div>
                </div>
              </div>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>02</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>International Tuition Payments</div>
                  <div className={styles.deliverableDesc}>Mapping high-value educational remittance flows with specific seasonal funding windows.</div>
                </div>
              </div>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>03</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Corporate B2B Transfers</div>
                  <div className={styles.deliverableDesc}>Structuring outbound sequences for mid-market businesses executing recurring cross-border payroll.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 3 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>03 · EMPIRICAL RESULTS</div>
            <h2 className={styles.chapterTitle}>The Result: Elimination of Capital Waste</h2>
            <div className={styles.prose}>
              <p>
                By mapping 10 distinct user cohorts from first contact through wallet activation using custom UTM and event taxonomies, Strata exposed non-performing acquisition spend.
              </p>
            </div>
            <div className={styles.dataTable} style={{ marginTop: 24 }}>
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Metric</div>
                <div className={styles.dataTableHeaderCell}>Pre-System Baseline</div>
                <div className={styles.dataTableHeaderCell}>Post-Strata Architecture</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Capital Efficiency</div>
                <div className={styles.dataTableCell}>Unattributed spend across vanity channels</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>-25% Capital Waste Cut</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Signup Velocity</div>
                <div className={styles.dataTableCell}>Baseline acquisition rate</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>+18% Lift in 90 Days</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Funnel Visibility</div>
                <div className={styles.dataTableCell}>Isolated activity logs</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>10 Cohorts Tracked End-to-End</div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>04 · GTM ENGINE TOPOLOGY</div>
            <h2 className={styles.chapterTitle}>Deployed Technology Stack</h2>
            <div className={styles.deliverablesList} style={{ marginTop: 20 }}>
              <span className={styles.deliverablePill}>HubSpot CRM</span>
              <span className={styles.deliverablePill}>Clay Data Architecture</span>
              <span className={styles.deliverablePill}>Apollo Enrichment</span>
              <span className={styles.deliverablePill}>Instantly Outbound</span>
              <span className={styles.deliverablePill}>Custom UTM &amp; Event Taxonomy</span>
            </div>
          </div>

          {/* Back link */}
          <Link href="/services/gtm-engineering#case-studies" className={styles.backLink}>
            ← Back to GTM Engineering Case Studies
          </Link>
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Ready to Rebuild Your Revenue Backbone?</h2>
          <p className={styles.ctaSubtext}>Book a GTM Diagnostic to identify capital leakages and build predictable pipeline.</p>
          <div className={styles.ctaBtns}>
            <a href="mailto:sales@aeostrata.com" className={styles.ctaBtnPrimary}>
              Book a GTM Diagnostic
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
