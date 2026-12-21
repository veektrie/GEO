import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import { notFound } from 'next/navigation'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import TeardownMarkdownRenderer from '@/components/TeardownMarkdownRenderer'
import {
  getAdjacentTeardowns,
  getTeardownBySlug,
  TEARDOWNS,
} from '@/data/teardowns'
import styles from '../teardowns.module.css'


/*
 * Public editorial clean (Tranche 1 audit). Source entries stay untouched
 * behind the teardown gate; the detail page drops internal working notes
 * that were never meant for readers: prepared-for meeting meta, teardown
 * IDs, plan dates, slug lines, Sources appendices, thin-or-unverified
 * working sections, base-draft references and internal pricing notes.
 * Honest framing stays in the hero: not a paid engagement, or
 * self-analysis where that is the entry.
 */
function cleanTeardownBody(markdown: string): string {
  const dropSection = /^##\s+(sources\b|what was thin|two facts i could not verify)/i
  const metaPara =
    /^(prepared\b|short teardown\b|slug:|\/teardowns\/|date:|teardown id|plan date|facts checked|\*?short teardown|\*?slug:|one disclaimer up front)/i
  const internalSentence =
    /(TD-\d{4}-|base draft|appendix entry|recheck .* before republishing|costed before publication|recommended price)/i

  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const kept: string[] = []
  let skipping = false
  let seenHeading = false
  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      seenHeading = true
      skipping = dropSection.test(line)
      if (skipping) continue
    }
    if (!skipping) kept.push(line)
  }

  const blocks = kept.join('\n').split(/\n{2,}/)
  const out: string[] = []
  let pastFirstHeading = false
  for (const block of blocks) {
    const text = block.trim()
    if (!text) continue
    if (/^#{1,4}\s+/.test(text)) {
      pastFirstHeading = true
      out.push(text)
      continue
    }
    if (!pastFirstHeading && metaPara.test(text)) continue
    if (/teardown id|plan date/i.test(text) && text.length < 220) continue
    if (/^sources\b/i.test(text)) continue
    const sentences = text
      .split(/(?<=[.!?])\s+(?=[A-Z0-9"'])/)
      .filter((sentence) => !internalSentence.test(sentence))
    const cleaned = sentences.join(' ').trim()
    if (cleaned) out.push(cleaned)
  }
  return out.join('\n\n')
}

function cleanFraming(kind: string): string {
  if (kind === 'self-analysis') return 'Self-analysis: Strata, by Strata. Not a client teardown.'
  if (kind === 'long-form') return 'Long-form teardown from public material. Not a paid engagement.'
  return 'Short teardown from public material. Not a paid engagement.'
}

const SITE_URL = 'https://www.aeostrata.com'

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

  const description = cleanFraming(teardown.kind)
  const canonical = `${SITE_URL}/teardowns/${teardown.slug}`

  return {
    title: `${teardown.title}`,
    description,
    alternates: { canonical },
    robots: teardown.kind === 'self-analysis' ? { index: false, follow: true } : undefined,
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
  const canonical = `${SITE_URL}/teardowns/${teardown.slug}`
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: teardown.title,
    description: cleanFraming(teardown.kind),
    url: canonical,
    mainEntityOfPage: canonical,
    author: { '@type': 'Organization', name: 'Strata', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Strata', url: SITE_URL },
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Teardowns', item: `${SITE_URL}/teardowns` },
      { '@type': 'ListItem', position: 2, name: teardown.companyName, item: canonical },
    ],
  }

  return (
    <div className={styles.page}>
      <Script id="ld-teardown-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="ld-teardown-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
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
            <p className={styles.framingUnderByline}>{cleanFraming(teardown.kind)}</p>
          </div>
        </div>
      </header>

      <main className={styles.articleMain}>
        <div className={styles.articleContainer}>
          <article>
            <TeardownMarkdownRenderer markdown={cleanTeardownBody(teardown.bodyMarkdown)} />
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

      <section className={styles.dark}>
        <div className={styles.darkInner}>
          <div className={styles.rule} />
          <h2 className={styles.closeTitle}>Want yours read this way?</h2>
          <p className={styles.darkSub}>
            Same lens, your funnel. <strong>Written findings, fix order, your call next.</strong>
          </p>
          <Link href="/#diagnostic-form" className={styles.ctaGreen}>
            Get your leak map
          </Link>
        </div>
      </section>
    </div>
  )
}
