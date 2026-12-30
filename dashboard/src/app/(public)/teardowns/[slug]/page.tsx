import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import TeardownMarkdownRenderer from '@/components/TeardownMarkdownRenderer'
import TeardownCtaBand from '@/components/teardowns/TeardownCtaBand'
import TeardownDiagram from '@/components/teardowns/TeardownDiagram'
import TeardownLogo from '@/components/teardowns/TeardownLogo'
import { getTeardownBySlug, TEARDOWNS, type TeardownEntry } from '@/data/teardowns'
import {
  formatTeardownDate,
  getPublicTeardown,
  getRelatedTeardowns,
  TEARDOWN_LABEL,
  type PublicTeardown,
  type ScoreRating,
} from '@/data/teardowns-structured'
import { cleanTeardownBody } from '@/lib/cleanTeardownBody'
import { jsonLd } from '@/lib/jsonLd'
import styles from '../teardowns.module.css'

const SITE_URL = 'https://www.aeostrata.com'
const SELF_DESCRIPTION = 'Self-analysis: Strata, by Strata. We grade our own go-to-market in public.'

export function generateStaticParams() {
  return TEARDOWNS.map((item) => ({ slug: item.slug }))
}

const describe = (item: PublicTeardown) =>
  `${TEARDOWN_LABEL} of ${item.companyName}. ${item.bottleneck}`

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = getTeardownBySlug(slug)
  if (!entry) return {}

  const item = getPublicTeardown(slug)
  const description = item ? describe(item) : SELF_DESCRIPTION
  const canonical = `${SITE_URL}/teardowns/${slug}`

  return {
    title: entry.title,
    description,
    alternates: { canonical },
    robots: item ? undefined : { index: false, follow: true },
    openGraph: {
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
      title: entry.title,
      description,
      type: 'article',
      url: canonical,
      ...(item && {
        publishedTime: item.dateISO,
        modifiedTime: item.updatedISO ?? item.dateISO,
      }),
    },
    twitter: {
      images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
      card: 'summary_large_image',
      title: entry.title,
      description,
    },
  }
}

export default async function TeardownDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const entry = getTeardownBySlug(slug)
  if (!entry) notFound()

  const item = getPublicTeardown(slug)
  return item ? <PublicDetail item={item} /> : <SelfAnalysis entry={entry} />
}

function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className={styles.crumb} aria-label="Breadcrumb">
      <Link href="/teardowns">Teardowns</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  )
}

const RATING_CLASS: Record<ScoreRating, string> = {
  Green: styles.rateGreen,
  Amber: styles.rateAmber,
  Red: styles.rateRed,
}

function PublicDetail({ item }: { item: PublicTeardown }) {
  const canonical = `${SITE_URL}/teardowns/${item.slug}`
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: item.verdict,
    url: canonical,
    mainEntityOfPage: canonical,
    datePublished: item.dateISO,
    dateModified: item.updatedISO ?? item.dateISO,
    author: { '@type': 'Organization', name: 'Strata', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Strata', url: SITE_URL },
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Teardowns', item: `${SITE_URL}/teardowns` },
      { '@type': 'ListItem', position: 2, name: item.companyName, item: canonical },
    ],
  }

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <ReadingProgressBar />

      <div className={styles.wrap}>
        <Breadcrumb current={item.companyName} />

        <header className={styles.detailHero}>
          <div>
            <TeardownLogo logo={{ ...item.logo, iconOnly: false }} companyName={item.companyName} />
            <h1 className={styles.title}>{item.companyName}</h1>
            <p className={styles.sub}>
              {item.sector}. {item.format}.{' '}
              <time dateTime={item.dateISO}>{formatTeardownDate(item.dateISO)}</time>
              {item.updatedISO && (
                <>
                  , facts checked{' '}
                  <time dateTime={item.updatedISO}>{formatTeardownDate(item.updatedISO)}</time>
                </>
              )}
              . {item.readTimeMinutes} min read.
            </p>
            <p className={styles.label}>{TEARDOWN_LABEL}</p>
          </div>
          {item.facts ? (
            <dl className={styles.ledger}>
              {item.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className={styles.heroTile}>
              <TeardownDiagram type={item.diagram} />
            </div>
          )}
        </header>

        <section className={styles.verdict}>
          <h2>{item.headline}</h2>
          <p>{item.verdict}</p>
        </section>

        {item.leakRail && (
          <section>
            <h2 className={styles.sectionTitle}>Where it leaks</h2>
            <ol className={styles.leakRail}>
              {item.leakRail.map((step) => (
                <li key={step.title} className={step.leak ? styles.leakStep : undefined}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  {step.leak && <p className={styles.leakFlag}>The leak</p>}
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className={styles.panels}>
          <section className={styles.panel}>
            <h2>Working</h2>
            <ul>
              {item.evidenceWorking.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
          <section className={styles.panel}>
            <h2>Leaking</h2>
            <ul>
              {item.evidenceLeaking.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        </div>

        {item.scorecard && (
          <section>
            <h2 className={styles.sectionTitle}>Scorecard</h2>
            <p className={styles.sectionNote}>
              Rated red, amber or green from the public surface. A judgement, not a measurement.
            </p>
            <ul className={styles.score}>
              {item.scorecard.map((row) => (
                <li key={row.workstream} className={RATING_CLASS[row.rating]}>
                  <div>
                    <strong>{row.workstream}</strong>
                    <p>{row.evidence}</p>
                  </div>
                  <span className={styles.meter} aria-hidden="true">
                    <i /><i /><i />
                  </span>
                  <em>{row.rating}</em>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className={styles.sectionTitle}>
            {item.roadmap ? 'First move, then roadmap' : 'First move'}
          </h2>
          {item.roadmap ? (
            <ol className={styles.roadmap}>
              {item.roadmap.map((move, index) => (
                <li key={move.title}>
                  <b aria-hidden="true">{index + 1}</b>
                  <h3>{move.title}</h3>
                  <p>{move.firstStep}</p>
                  <p className={styles.followOn}>
                    <strong>Then:</strong> {move.followOn}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.firstMove}>{item.firstMove}</p>
          )}
        </section>

        <section className={styles.note}>
          <h2>How we read this</h2>
          <p>
            Built from public material only. No internal access. Where the record conflicts, we name
            it and leave it open.
          </p>
          <ul>
            {item.conflicts.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section className={styles.fullText}>
          <h2 className={styles.sectionTitle}>Full teardown</h2>
          <p className={styles.fullTitle}>{item.title}</p>
          <p className={styles.byline}>By {item.byline}</p>
          <article>
            <TeardownMarkdownRenderer
              markdown={cleanTeardownBody(item.bodyMarkdown)}
              baseLevel={3}
            />
          </article>
        </section>

        <nav className={styles.related} aria-label="More teardowns">
          <h2 className={styles.sectionTitle}>Read next</h2>
          <ul>
            {getRelatedTeardowns(item.slug).map((other) => (
              <li key={other.slug}>
                <Link href={`/teardowns/${other.slug}`}>
                  <strong>{other.companyName}</strong>
                  <span>{other.headline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/teardowns" className={styles.textLink}>
            Back to all teardowns
          </Link>
        </nav>

        <TeardownCtaBand heading="Your surface, read like this." cta="Find your leak" />
      </div>
    </div>
  )
}

/** Kept reachable, noindex, and out of the library, sitemap, llms files and related links. */
function SelfAnalysis({ entry }: { entry: TeardownEntry }) {
  return (
    <div className={styles.page}>
      <ReadingProgressBar />
      <div className={styles.wrap}>
        <Breadcrumb current={entry.companyName} />
        <header className={styles.selfHero}>
          <h1 className={styles.title}>{entry.title}</h1>
          <p className={styles.sub}>We grade our own go-to-market. {entry.readTimeMinutes} min read.</p>
          <p className={styles.label}>Self-analysis</p>
        </header>
        <article className={styles.fullText}>
          <TeardownMarkdownRenderer markdown={cleanTeardownBody(entry.bodyMarkdown)} />
        </article>
        <p>
          <Link href="/teardowns" className={styles.textLink}>
            Back to all teardowns
          </Link>
        </p>
        <TeardownCtaBand heading="Your surface, read like this." cta="Find your leak" />
      </div>
    </div>
  )
}
