import Link from 'next/link'
import type { Metadata } from 'next'
import { TEARDOWNS, type TeardownKind } from '@/data/teardowns'
import styles from './teardowns.module.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

const INTRO =
  'Teardowns of real companies, from public material. Each one shows how we think about distribution before we build anything. None of these is a paid client engagement.'

export const metadata: Metadata = {
  title: 'Teardowns | Strata',
  description: INTRO,
  alternates: {
    canonical: `${SITE_URL}/teardowns`,
  },
  openGraph: {
    title: 'Teardowns | Strata',
    description: INTRO,
    url: `${SITE_URL}/teardowns`,
  },
}

/*
 * Approved mock short titles, keyed by the existing live slugs only.
 * No entry is added, removed, or linked beyond the current eleven.
 * The Apollo title drops the word the standing copy rule excludes.
 */
const SHORT_TITLES: Record<string, string> = {
  'act101-ai': 'What is working, what is not, and the three moves that matter most.',
  heatmap: 'A distribution teardown.',
  edemics: 'What is working, what is not, and the three moves that matter most.',
  'strata-self-analysis': 'Self-analysis: Strata, by Strata.',
  moniepoint: 'Instant account number, five-level KYC ladder.',
  clay: 'Sell one workflow when the product is a toolbox.',
  paystack: 'Test mode first, compliance second.',
  glean: 'The demo page sells predictability, not search.',
  wise: 'KYC at the till, not the door.',
  'smile-id': 'A developer flow that sells reliability.',
  apollo: 'The Gmail-only line doing the upgrade work.',
}

const GROUPS: Array<{
  kind: TeardownKind
  label: string
  readLabel: string
}> = [
  { kind: 'long-form', label: 'Long-form teardowns', readLabel: 'Read the teardown' },
  { kind: 'self-analysis', label: 'Self-analysis', readLabel: 'Read the self-analysis' },
  { kind: 'short-series', label: 'Short series', readLabel: 'Read the short teardown' },
]

const COVERS: Array<[string, string]> = [
  ['Targeting', 'Right accounts, or a list anyone can buy'],
  ['Buying signals', 'A reason to talk now, or timing by luck'],
  ['Data quality', 'Verified records, or pattern guesses'],
  ['Sending infrastructure', 'Authenticated domains, or the main domain at risk'],
  ['Personalisation', 'Evidence in the first line, or a template swap'],
  ['Reply handling', 'Owned and routed, or sitting in an inbox'],
  ['HubSpot wiring', 'Attribution to pipeline, or activity with no owner'],
]

const FRAMING: Array<[string, string]> = [
  [
    'Teardown, not a paid engagement',
    'Every published teardown carries that line. Case studies are described as what they are, never dressed as client work they were not.',
  ],
  [
    'Public material only',
    'Published teardowns use what anyone can read: site, docs, pricing, product flow. Client data never appears, and client names appear only with consent.',
  ],
  [
    'Your teardown stays yours',
    'A teardown of your pipeline is a written review for your team. It is not published. What happens after it is your call, with the leak map in hand.',
  ],
]

export default function TeardownsIndexPage() {
  let running = 0
  const grouped = GROUPS.map((group) => ({
    ...group,
    items: TEARDOWNS.filter((item) => item.kind === group.kind),
  }))

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.rail}>
            <div className={styles.rule} aria-hidden="true" />
            <h1 className={styles.title}>
              Pipeline leaks,
              <span className={styles.slab}>named in public.</span>
            </h1>
            <p className={styles.sub}>{INTRO}</p>
            <Link href="/#diagnostic-form" className={styles.cta}>
              Get your leak map <span aria-hidden="true">→</span>
            </Link>
            <p className={styles.note}>None of these is a paid client engagement.</p>
            <nav className={styles.index} aria-label="Teardown groups">
              {grouped.map((group) => (
                <a key={group.kind} href={`#${group.kind}`} className={styles.indexRow}>
                  <span>{group.label}</span>
                  <span className={styles.indexCount}>{group.items.length}</span>
                </a>
              ))}
            </nav>
          </div>

          <main className={styles.list}>
            <p className={styles.anchor}>
              <strong>37+ teardowns completed.</strong> Eleven are published below, from
              public material only, with the framing stated on every one.
            </p>

            {grouped.map((group) => (
              <section key={group.kind} id={group.kind} aria-label={group.label}>
                <h2 className={styles.groupHeading}>
                  {group.label}
                  <span className={styles.groupCount}>{group.items.length} published</span>
                </h2>
                {group.items.map((item) => {
                  running += 1
                  const number = String(running).padStart(2, '0')
                  return (
                    <article key={item.slug} className={styles.row}>
                      <div className={styles.num}>
                        {number}
                        <i aria-hidden="true" />
                      </div>
                      <div className={styles.rowBody}>
                        <h3 className={styles.company}>
                          {item.kind === 'self-analysis' ? 'Strata' : item.companyName}
                        </h3>
                        <p className={styles.shortTitle}>
                          {SHORT_TITLES[item.slug] ?? item.title}
                        </p>
                        <p className={styles.framing}>
                          {item.kind === 'self-analysis'
                            ? 'Not a client teardown.'
                            : 'Not a paid engagement.'}
                        </p>
                        <Link href={`/teardowns/${item.slug}`} className={styles.readLink}>
                          {group.readLabel} <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                      <div className={styles.meta}>
                        <span>{item.date}</span>
                        <span>{item.wordCount.toLocaleString()} words</span>
                        <span>{item.readTimeMinutes} min read</span>
                      </div>
                    </article>
                  )
                })}
              </section>
            ))}
          </main>
        </div>
      </div>

      <section className={styles.dark} aria-labelledby="teardown-covers">
        <div className={styles.darkInner}>
          <div className={styles.rule} aria-hidden="true" />
          <h2 id="teardown-covers" className={styles.darkTitle}>
            What a teardown <span className={styles.slab}>covers.</span>
          </h2>
          <p className={styles.darkSub}>
            Seven places pipeline leaks. We name them in priority order and state the fix
            for each, in writing.
          </p>
          <div className={styles.ledger}>
            {COVERS.map(([area, contrast]) => (
              <div key={area} className={styles.ledgerRow}>
                <span className={styles.ledgerArea}>{area}</span>
                <span className={styles.ledgerContrast}>{contrast}</span>
              </div>
            ))}
          </div>
          <Link href="/#diagnostic-form" className={styles.ctaGreen}>
            See where you leak <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className={styles.close} aria-labelledby="honest-framing">
        <div className={styles.inner}>
          <div className={styles.rule} aria-hidden="true" />
          <h2 id="honest-framing" className={styles.closeTitle}>
            Honest framing, <span className={styles.slab}>every time.</span>
          </h2>
          <div className={styles.closeList}>
            {FRAMING.map(([heading, body], index) => (
              <div key={heading} className={styles.closeRow}>
                <div className={styles.num}>
                  {String(index + 1).padStart(2, '0')}
                  <i aria-hidden="true" />
                </div>
                <div>
                  <h3 className={styles.closeHeading}>{heading}</h3>
                  <p className={styles.closeBody}>{body}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/#diagnostic-form" className={styles.cta}>
            Name my leaks <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
