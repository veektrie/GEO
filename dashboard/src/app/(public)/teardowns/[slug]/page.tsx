import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import TeardownMarkdownRenderer from '@/components/TeardownMarkdownRenderer'
import {
  getAdjacentTeardowns,
  getTeardownBySlug,
  TEARDOWNS,
} from '@/data/teardowns'
import styles from '../teardowns.module.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export function generateStaticParams() {
  return TEARDOWNS.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const teardown = getTeardownBySlug(slug)
  if (!teardown) return {}

  const description = teardown.framingLabel
  const canonical = `${SITE_URL}/teardowns/${teardown.slug}`

  return {
    title: `${teardown.title} | Strata`,
    description,
    alternates: { canonical },
    openGraph: {
      title: teardown.title,
      description,
      type: 'article',
      url: canonical,
    },
  }
}

export default async function TeardownDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const teardown = getTeardownBySlug(slug)

  if (!teardown) {
    notFound()
  }

  const { prev, next } = getAdjacentTeardowns(slug)

  return (
    <div className={styles.page}>
      <ReadingProgressBar />

      <header className={styles.articleHero}>
        <div className={styles.articleContainer}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/teardowns">Teardowns</Link>
            <span className={styles.breadcrumbSep}>›</span>
            <span>{teardown.companyName}</span>
          </nav>

          <h1 className={styles.articleTitle}>{teardown.title}</h1>
          {teardown.subtitle && (
            <p className={styles.articleSubtitle}>{teardown.subtitle}</p>
          )}

          <div className={styles.bylineBlock}>
            <div className={styles.bylineRow}>
              <span className={styles.bylineName}>{teardown.byline}</span>
              <span className={styles.bylineDivider} aria-hidden="true" />
              <span className={styles.bylineMeta}>{teardown.date}</span>
              <span className={styles.bylineDivider} aria-hidden="true" />
              <span className={styles.bylineMeta}>
                {teardown.wordCount.toLocaleString()} words
              </span>
              <span className={styles.bylineDivider} aria-hidden="true" />
              <span className={styles.bylineMeta}>
                {teardown.readTimeMinutes} min read
              </span>
            </div>
            <p className={styles.framingUnderByline}>{teardown.framingLabel}</p>
          </div>
        </div>
      </header>

      <main className={styles.articleMain}>
        <div className={styles.articleContainer}>
          <div className={styles.disclaimerBanner}>{teardown.disclaimer}</div>

          <article>
            <TeardownMarkdownRenderer markdown={teardown.bodyMarkdown} />
          </article>

          <nav className={styles.articleFooterNav} aria-label="Teardown Navigation">
            <div className={styles.adjacentGrid}>
              {prev ? (
                <Link
                  href={`/teardowns/${prev.slug}`}
                  className={styles.adjacentLink}
                >
                  <span className={styles.adjacentDir}>← Previous Teardown</span>
                  <span className={styles.adjacentName}>{prev.companyName}</span>
                </Link>
              ) : (
                <span className={styles.adjacentSpacer} aria-hidden="true" />
              )}

              {next ? (
                <Link
                  href={`/teardowns/${next.slug}`}
                  className={`${styles.adjacentLink} ${styles.adjacentLinkNext}`}
                >
                  <span className={styles.adjacentDir}>Next Teardown →</span>
                  <span className={styles.adjacentName}>{next.companyName}</span>
                </Link>
              ) : (
                <span className={styles.adjacentSpacer} aria-hidden="true" />
              )}
            </div>

            <div className={styles.backLinkRow}>
              <Link href="/teardowns" className={styles.backLink}>
                ← Back to all teardowns
              </Link>
            </div>
          </nav>
        </div>
      </main>
    </div>
  )
}
