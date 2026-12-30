import Link from 'next/link'
import type { Metadata } from 'next'
import TeardownCtaBand from '@/components/teardowns/TeardownCtaBand'
import TeardownLibrary from '@/components/teardowns/TeardownLibrary'
import {
  PRIVATE_TEARDOWN_COUNT,
  PRIVATE_TEARDOWN_LABEL,
  PRIVATE_SUMMARY_ROWS,
  PRIVATE_TEARDOWNS,
  PUBLIC_TEARDOWNS,
  TEARDOWN_LABEL,
} from '@/data/teardowns-structured'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd } from '@/lib/seo'
import styles from './teardowns.module.css'

const SITE_URL = 'https://www.aeostrata.com'
const TITLE = 'Teardowns: pipeline leaks, named in public'
const DESCRIPTION =
  'Independent GTM teardowns of real companies in payments, AI, sales and software. Public material only. One bottleneck named, evidence shown, first move given.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/teardowns` },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${SITE_URL}/teardowns`,
  },
  twitter: {
    images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const TAPE = 'ONE BOTTLENECK ✕ FIRST MOVE ✕ PASS MARK ✕ PUBLIC SURFACE ✕ COUNTER-READING ✕ '

const METHOD = [
  { title: 'Public surface', text: 'Site, pricing, proof, product signals.' },
  { title: 'One bottleneck', text: 'Not ten fixes. The constraint first.' },
  { title: 'Counter-reading', text: 'What would prove us wrong.' },
  { title: 'First move', text: 'With a pass mark.' },
]

export default function TeardownsIndexPage() {
  const cards = PUBLIC_TEARDOWNS.map((item) => ({
    slug: item.slug,
    companyName: item.companyName,
    sector: item.sector,
    label: TEARDOWN_LABEL,
    format: item.format,
    category: item.category,
    headline: item.headline,
    bottleneck: item.bottleneck,
    logo: item.logo,
    diagram: item.diagram,
    contains: [
      'Verdict. Evidence.',
      item.leakRail && 'Leak diagram.',
      item.scorecard && 'Scorecard.',
      'First move.',
      item.roadmap && 'Roadmap.',
      'Full teardown.',
    ]
      .filter(Boolean)
      .join(' '),
  }))

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Independent teardowns by Strata',
    numberOfItems: PUBLIC_TEARDOWNS.length,
    itemListElement: PUBLIC_TEARDOWNS.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.companyName,
      url: `${SITE_URL}/teardowns/${item.slug}`,
    })),
  }

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Teardowns', path: '/teardowns' }])) }} />

      <header className={`${styles.wrap} ${styles.hero} ${styles.reveal}`}>
        <div>
          <h1 className={styles.title}>
            Pipeline leaks, <span className={styles.slab}>named in public.</span>
          </h1>
          <p className={styles.sub}>
            We read the public surface. We name the one bottleneck. We show the first move.
          </p>
        </div>
        <dl className={styles.ledger}>
          <div>
            <dt>named, public</dt>
            <dd>{PUBLIC_TEARDOWNS.length}</dd>
          </div>
          <div>
            <dt>private, by sector</dt>
            <dd>{PRIVATE_TEARDOWN_COUNT}</dd>
          </div>
        </dl>
      </header>

      <div className={styles.tape} aria-hidden="true">
        <div>{TAPE.repeat(6)}</div>
      </div>

      <div className={styles.wrap}>
        <TeardownLibrary cards={cards} />

        <section id="private" className={styles.privateSection}>
          <h2 className={styles.sectionTitle}>Private. Sector only.</h2>
          <p className={styles.sectionNote}>
            {PRIVATE_TEARDOWN_COUNT} shown by sector. Nine open as redacted reads, the rest are summary rows. No name, no logo, no identifying metrics.
          </p>
          <ul className={styles.rows}>
            {PRIVATE_TEARDOWNS.map((item) => (
              <li key={item.sectorSlug}>
                <Link href={`/teardowns/private/${item.sectorSlug}`} className={styles.row}>
                  <strong>{item.sector}</strong>
                  <span>{item.bottleneck}</span>
                  <em>{PRIVATE_TEARDOWN_LABEL}</em>
                </Link>
              </li>
            ))}
            {PRIVATE_SUMMARY_ROWS.map((item, index) => (
              <li key={`${item.sector}-${index}`}>
                <div className={styles.row}>
                  <strong>{item.sector}</strong>
                  <span>{item.bottleneck}</span>
                  <em>{PRIVATE_TEARDOWN_LABEL}</em>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>How we read</h2>
          <ol className={styles.method}>
            {METHOD.map((tip, index) => (
              <li key={tip.title} className={styles.tip}>
                <b aria-hidden="true">0{index + 1}</b>
                <h3>{tip.title}</h3>
                <p>{tip.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <TeardownCtaBand heading="Want your leak named?" cta="Request a GTM teardown" />
      </div>
    </div>
  )
}
