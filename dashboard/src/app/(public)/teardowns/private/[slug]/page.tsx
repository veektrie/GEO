import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import TeardownCtaBand from '@/components/teardowns/TeardownCtaBand'
import TeardownDiagram from '@/components/teardowns/TeardownDiagram'
import {
  getPrivateTeardown,
  PRIVATE_METHOD_NOTE,
  PRIVATE_TEARDOWN_LABEL,
  PRIVATE_TEARDOWNS,
} from '@/data/teardowns-structured'
import styles from '../../teardowns.module.css'

const SITE_URL = 'https://www.aeostrata.com'

/** Only the approved redacted entries exist. Anything else is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return PRIVATE_TEARDOWNS.map((item) => ({ slug: item.sectorSlug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getPrivateTeardown(slug)
  if (!item) return {}

  const title = `${item.sector}: ${PRIVATE_TEARDOWN_LABEL}`
  const description = `${PRIVATE_TEARDOWN_LABEL}. Sector: ${item.sector}. Company details withheld.`
  const canonical = `${SITE_URL}/teardowns/private/${item.sectorSlug}`

  return {
    title,
    description,
    alternates: { canonical },
    // Kept out of search so a redacted read cannot be matched back to a company.
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
      title,
      description,
      type: 'website',
      url: canonical,
    },
    twitter: {
      images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function PrivateTeardownPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = getPrivateTeardown(slug)
  if (!item) notFound()

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <Link href="/teardowns">Teardowns</Link>
          <span aria-hidden="true">/</span>
          <Link href="/teardowns#private">Private</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.sector}</span>
        </nav>

        <header className={styles.detailHero}>
          <div>
            <h1 className={styles.title}>{item.sector}</h1>
            <p className={styles.label}>{PRIVATE_TEARDOWN_LABEL}</p>
          </div>
          <div className={`${styles.heroTile} ${styles.heroTileDark}`}>
            <TeardownDiagram type={item.diagram} />
          </div>
        </header>

        <section className={styles.verdict}>
          <h2>{item.bottleneck}</h2>
        </section>

        <div className={styles.panels}>
          <section className={styles.panel}>
            <h2>Evidence pattern</h2>
            <ul>
              {item.evidence.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
          <section className={`${styles.panel} ${styles.panelDark}`}>
            <h2>First move</h2>
            <p>{item.firstMove}</p>
          </section>
        </div>

        <section className={styles.note}>
          <h2>What is withheld, and why</h2>
          <p>
            No company name, logo, recipient, exact metric, date, place, customer, integration or
            price. Any one of them could identify the company, so the pattern is shown and the
            identity is not.
          </p>
          <p>{PRIVATE_METHOD_NOTE}</p>
        </section>

        <p>
          <Link href="/teardowns" className={styles.textLink}>
            Back to all teardowns
          </Link>
        </p>

        <TeardownCtaBand heading="Want your leak named?" cta="Request a read like this" />
      </div>
    </div>
  )
}
