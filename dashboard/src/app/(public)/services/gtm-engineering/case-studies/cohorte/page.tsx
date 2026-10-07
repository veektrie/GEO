import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../../gtm.module.css'

export const metadata: Metadata = {
  title: 'Enterprise AI Sales GTM Case Study | Strata GTM Engineering',
  description:
    'Forensic teardown of how Strata built a repeatable enterprise outbound engine for an AI safety & RAG infrastructure startup, shortening sales cycles by 30%.',
  alternates: {
    canonical: 'https://aeostrata.com/services/gtm-engineering/case-studies/cohorte',
  },
  openGraph: {
    title: 'Enterprise AI Sales GTM Case Study | Strata',
    description: 'Engineering enterprise outbound pipelines for technical AI infrastructure products.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata GTM Case Study' }],
  },
}

const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Engineering a Repeatable Outbound Engine for Enterprise AI Sales',
  description: 'GTM engineering case study detailing automated account scraping, multi-channel outbound orchestration, and technical copywriting.',
  url: 'https://aeostrata.com/services/gtm-engineering/case-studies/cohorte',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://aeostrata.com/services/gtm-engineering/case-studies/cohorte',
  },
  datePublished: '2026-09-20T00:00:00Z',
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

export default function CohorteCaseStudyPage() {
  return (
    <>
      <Script
        id="ld-cs-cohorte"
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
          <span className={styles.breadcrumbCurrent}>Enterprise AI Infrastructure Startup</span>
        </nav>

        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>CASE STUDY · DEEP TECH &amp; ENTERPRISE AI</div>
          <h1 className={styles.heroTitle}>
            Engineering a Repeatable Outbound Engine for Enterprise AI Sales
          </h1>
          <p className={styles.heroSubtext}>
            Built a repeatable outbound infrastructure and enterprise pipeline engine that cut the sales cycle for technical AI products by roughly 30%.
          </p>
          <div className={styles.statStrip} style={{ marginTop: 32 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>-30%</div>
              <div className={styles.statStripLabel}>Enterprise sales cycle length reduction</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>3.5%</div>
              <div className={styles.statStripLabel}>Positive cold reply rate from C-suite</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>500</div>
              <div className={styles.statStripLabel}>European enterprise accounts qualified</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Chapter 1 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>01 · THE COMMERCIAL FRICTION</div>
            <h2 className={styles.chapterTitle}>The Challenge: Technical Friction in C-Suite Sales</h2>
            <div className={styles.prose}>
              <p>
                Selling highly technical AI infrastructure (retrieval-augmented generation and LLM safety tooling) into enterprise European accounts presents a distinct commercial friction: product depth is a key differentiator, but also a barrier to conversion.
              </p>
              <div className={styles.pullQuote}>
                <p>Translating complex architecture into messaging that moved technical decision-makers required an automated outbound system that preserved engineering credibility.</p>
              </div>
            </div>
          </div>

          {/* Chapter 2 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>02 · SYSTEMIC EXECUTION</div>
            <h2 className={styles.chapterTitle}>The Architecture: Account Scraping &amp; Multi-Channel Workflows</h2>
            <div className={styles.prose}>
              <p>
                Strata deployed custom Clay tables powered by automated web scraping and Apify integrations to continuously enrich, qualify, and tier target European enterprise accounts:
              </p>
            </div>
            <div className={styles.deliverableList} style={{ marginTop: 24 }}>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>01</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Account Scraping &amp; Tiering Engine</div>
                  <div className={styles.deliverableDesc}>Programmatic qualification of 500 target European enterprise accounts, filtering effort exclusively to matching ICP profiles.</div>
                </div>
              </div>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>02</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Multi-Channel Workflow Automation</div>
                  <div className={styles.deliverableDesc}>Synchronised HubSpot CRM, LinkedIn Sales Navigator, and Make to orchestrate continuous, automated demand generation.</div>
                </div>
              </div>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>03</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Technical Copy Snippet Engineering</div>
                  <div className={styles.deliverableDesc}>Converted dense AI technical specs into high-converting outbound copy snippets tailored for CTOs, CISOs, and Heads of AI.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 3 */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>03 · EMPIRICAL RESULTS</div>
            <h2 className={styles.chapterTitle}>The Result: Accelerated Enterprise Deals</h2>
            <div className={styles.dataTable} style={{ marginTop: 24 }}>
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Metric</div>
                <div className={styles.dataTableHeaderCell}>Pre-System Baseline</div>
                <div className={styles.dataTableHeaderCell}>Post-Strata Architecture</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Sales Cycle Length</div>
                <div className={styles.dataTableCell}>Legacy manual enterprise sales motion</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>-30% Reduction in Cycle</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>C-Suite Reply Rate</div>
                <div className={styles.dataTableCell}>Standard cold outbound benchmarks (&lt; 1%)</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>3.5% Positive Reply Benchmark</div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>04 · GTM ENGINE TOPOLOGY</div>
            <h2 className={styles.chapterTitle}>Deployed Technology Stack</h2>
            <div className={styles.deliverablesList} style={{ marginTop: 20 }}>
              <span className={styles.deliverablePill}>Clay Architecture</span>
              <span className={styles.deliverablePill}>Apify Web Scrapers</span>
              <span className={styles.deliverablePill}>HubSpot CRM</span>
              <span className={styles.deliverablePill}>LinkedIn Sales Navigator</span>
              <span className={styles.deliverablePill}>Make Automation</span>
            </div>
          </div>

          {/* Back link */}
          <Link href="/services/gtm-engineering#case-studies" className={styles.backLink}>
            ← Back to GTM Engineering Case Studies
          </Link>
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Selling Complex Technical AI Products?</h2>
          <p className={styles.ctaSubtext}>Book a GTM Diagnostic to build automated enterprise pipeline engines.</p>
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
