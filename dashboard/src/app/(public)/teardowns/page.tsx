import Link from 'next/link'
import type { Metadata } from 'next'
import {
  SHORT_SERIES_NOTE,
  TEARDOWNS,
  TEARDOWNS_INTRO,
} from '@/data/teardowns'
import styles from './teardowns.module.css'

const SITE_URL = 'https://www.aeostrata.com'

export const metadata: Metadata = {
  title: 'Teardowns',
  description: TEARDOWNS_INTRO,
  alternates: {
    canonical: `${SITE_URL}/teardowns`,
  },
  openGraph: {
    title: 'Teardowns',
    description: TEARDOWNS_INTRO,
    url: `${SITE_URL}/teardowns`,
  },
}

export default function TeardownsIndexPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroLeft}>
              <div className={styles.heroLabel}>Public Distribution Teardowns</div>
              <h1 className={styles.heroTitle}>Teardowns</h1>
              <p className={styles.heroSub}>{TEARDOWNS_INTRO}</p>
            </div>
            <div className={styles.heroRight}>
              <span className={styles.countBadge}>
                37+ Completed · {TEARDOWNS.length} Published · Public Material Only
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className={styles.indexMain}>
        <div className="container">
          <p className={styles.seriesNote}>
            Short teardown series note: {SHORT_SERIES_NOTE}
          </p>

          <div className={styles.cardsGrid}>
            {TEARDOWNS.map((item) => (
              <Link
                key={item.slug}
                href={`/teardowns/${item.slug}`}
                className={styles.card}
              >
                <div>
                  <h2 className={styles.cardCompany}>{item.companyName}</h2>
                  <p className={styles.cardFraming}>{item.framingLabel}</p>
                </div>

                <div className={styles.cardMetaRow}>
                  <div className={styles.cardMetaLeft}>
                    <span className={styles.metaPill}>{item.date}</span>
                    <span className={styles.metaSep}>·</span>
                    <span className={styles.metaPill}>
                      {item.wordCount.toLocaleString()} words
                    </span>
                    <span className={styles.metaSep}>·</span>
                    <span className={styles.metaPill}>{item.readTimeMinutes} min read</span>
                  </div>
                  <span className={styles.readCta}>Read Teardown →</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>
    </div>
  )
}
