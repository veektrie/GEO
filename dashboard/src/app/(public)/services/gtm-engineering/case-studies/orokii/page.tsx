import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../../gtm.module.css'

export const metadata: Metadata = {
  title: '0-to-1 Cross-Border Asset Engine GTM Case Study | Strata GTM Engineering',
  description:
    'Forensic teardown of how Strata executed 0-to-1 GTM strategy for a digital cross-border asset engine, driving 20% YoY acquisition growth and unlocking venture funding in Year 1.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/case-studies/orokii',
  },
  openGraph: {
    title: '0-to-1 Cross-Border Asset Engine GTM Case Study | Strata',
    description: 'Scaling digital cross-border asset infrastructure from beta to venture funded.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Case Study' }],
  },
}

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Taking an Early-Stage Cross-Border Asset Engine from Beta to Funded',
  description: 'GTM engineering case study detailing 0-to-1 outbound systems, cross-functional squad leadership, and executive pipeline dashboarding.',
  url: 'https://aeostrata.com/services/gtm-engineering/case-studies/orokii',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://aeostrata.com/services/gtm-engineering/case-studies/orokii',
  },
  datePublished: '2026-09-25T00:00:00Z',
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

export default function OrokiiCaseStudyPage() {
  return (
    <>
      <Script
        id="ld-cs-orokii"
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
          <span className={styles.breadcrumbCurrent}>Digital Cross-Border Asset Engine</span>
        </nav>

        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>CASE STUDY · DIGITAL ASSET RAILS &amp; 0-TO-1 LAUNCH</div>
          <h1 className={styles.heroTitle}>
            Taking an Early-Stage Cross-Border Asset Engine from Beta to Funded
          </h1>
          <p className={styles.heroSubtext}>
            Owned go-to-market execution for an early-stage cross-border asset engine, driving a 20% year-over-year increase in user acquisition and helping the company secure venture funding within its first year.
          </p>
          <div className={styles.statStrip} style={{ marginTop: 32 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>+20%</div>
              <div className={styles.statStripLabel}>YoY increase in user acquisition</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>Seed VC</div>
              <div className={styles.statStripLabel}>Unlocked venture funding in 12 months</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>+15%</div>
              <div className={styles.statStripLabel}>Landing page activation metric lift</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Chapter 1 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>01 · THE COMMERCIAL FRICTION</div>
            <h2 className={styles.chapterTitle}>The Challenge: 0-to-1 Execution Under Resource Constraints</h2>
            <div className={styles.prose}>
              <p>
                Operating at the earliest stage of company formation, the platform required systematic revenue infrastructure without pre-existing outbound channels or structured operating rhythms across engineering, design, and marketing.
              </p>
              <div className={styles.pullQuote}>
                <p>Growth had to be manufactured from zero while the product moved from beta toward market readiness.</p>
              </div>
            </div>
          </div>

          {/* Chapter 2 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>02 · SYSTEMIC EXECUTION</div>
            <h2 className={styles.chapterTitle}>The Architecture: Multi-Channel Outbound &amp; Squad Alignment</h2>
            <div className={styles.prose}>
              <p>
                Strata designed a multi-channel acquisition infrastructure combining programmatic outbound, referral loops, and search engine optimization.
              </p>
            </div>
            <div className={styles.deliverableList} style={{ marginTop: 24 }}>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>01</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Cross-Functional Squad Leadership</div>
                  <div className={styles.deliverableDesc}>Led a 6-person squad spanning engineering, design, and marketing to align product development directly with commercial release milestones.</div>
                </div>
              </div>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>02</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Executive Performance Dashboards</div>
                  <div className={styles.deliverableDesc}>Constructed pipeline visibility models that gave founders data-backed confidence for capital allocation and investor updates.</div>
                </div>
              </div>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>03</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Funnel Friction Optimization</div>
                  <div className={styles.deliverableDesc}>Partnered with engineering to audit landing page activation drop-offs, executing targeted structural UI and copy adjustments.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 3 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>03 · EMPIRICAL RESULTS</div>
            <h2 className={styles.chapterTitle}>The Result: Market Readiness &amp; Venture Backing</h2>
            <div className={styles.dataTable} style={{ marginTop: 24 }}>
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Metric</div>
                <div className={styles.dataTableHeaderCell}>Pre-System Baseline</div>
                <div className={styles.dataTableHeaderCell}>Post-Strata Architecture</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>User Acquisition Growth</div>
                <div className={styles.dataTableCell}>Unpredictable early beta traffic</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>+20% YoY Acquisition Growth</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Landing Page Activation</div>
                <div className={styles.dataTableCell}>Baseline conversion rate</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>+15% Activation Lift</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Capital Milestones</div>
                <div className={styles.dataTableCell}>Unfunded early beta</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>Secured VC Funding in 12 Months</div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>04 · GTM ENGINE TOPOLOGY</div>
            <h2 className={styles.chapterTitle}>Deployed Technology Stack</h2>
            <div className={styles.deliverablesList} style={{ marginTop: 20 }}>
              <span className={styles.deliverablePill}>Programmatic Outbound</span>
              <span className={styles.deliverablePill}>Referral Loop Systems</span>
              <span className={styles.deliverablePill}>SEO Engine</span>
              <span className={styles.deliverablePill}>Executive Dashboard Models</span>
            </div>
          </div>

          {/* Back link */}
          <Link href="/services/gtm-engineering#case-studies" className={styles.backLink}>
            ← Back to GTM Engineering Case Studies
          </Link>
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Building a 0-to-1 Product Launch?</h2>
          <p className={styles.ctaSubtext}>Book a GTM Diagnostic to align engineering, positioning, and investor traction.</p>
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
