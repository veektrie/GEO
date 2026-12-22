import Link from 'next/link'
import styles from './faq.module.css'
import { FAQ_CATEGORY_LABELS, type FAQCategory, type FAQItem } from '@/data/faqs'

interface FaqClientProps {
  faqs: FAQItem[]
}

const CATEGORY_ORDER = Object.keys(FAQ_CATEGORY_LABELS) as FAQCategory[]

/*
 * FAQ page design: homepage FAQ section language at page scale.
 * Detailed answers in collapsible sections (native details/summary, first
 * answer open). Answer text stays in the DOM and identical to the FAQPage
 * schema generated from the same registry, collapsed or not.
 * Server rendered; the file name is kept so page.tsx imports stay stable.
 */
export default function FaqClient({ faqs }: FaqClientProps) {
  let running = 0
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    label: FAQ_CATEGORY_LABELS[category],
    items: faqs.filter((faq) => faq.category === category),
  })).filter((group) => group.items.length > 0)

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.rail}>
            <div className={styles.rule} aria-hidden="true" />
            <h1 className={styles.title}>
              Every question,
              <span className={styles.slab}>answered straight.</span>
            </h1>
            <p className={styles.sub}>
              No agency fog. What the system is, how it runs, and who it is for, in plain
              terms.
            </p>
            <Link href="/#diagnostic-form" className={styles.cta}>
              Skip to the teardown <span aria-hidden="true">→</span>
            </Link>
            <p className={styles.note}>
              {faqs.length} questions. {grouped.length} groups. Open any question for the
              detailed answer our team gives on calls.
            </p>
            <nav className={styles.index} aria-label="FAQ groups">
              {grouped.map((group) => (
                <a key={group.category} href={`#${group.category}`} className={styles.indexRow}>
                  <span>{group.label}</span>
                  <span className={styles.indexCount}>{group.items.length}</span>
                </a>
              ))}
            </nav>
          </div>

          <main className={styles.list}>
            {grouped.map((group) => (
              <section key={group.category} id={group.category} aria-label={group.label}>
                <h2 className={styles.groupHeading}>
                  {group.label}
                  <span className={styles.groupCount}>{group.items.length} questions</span>
                </h2>
                {group.items.map((faq) => {
                  running += 1
                  const number = String(running).padStart(2, '0')
                  const splitAt = faq.answer.indexOf('. ')
                  const lead = splitAt > 0 ? faq.answer.slice(0, splitAt + 1) : faq.answer
                  const rest = splitAt > 0 ? faq.answer.slice(splitAt + 1) : ''
                  return (
                    <details
                      key={faq.id}
                      id={faq.id}
                      className={styles.qa}
                      open={running === 1}
                    >
                      <summary className={styles.qaSummary}>
                        <span className={styles.num}>
                          {number}
                          <i aria-hidden="true" />
                        </span>
                        <h3>{faq.question}</h3>
                        <span className={styles.qaToggle} aria-hidden="true" />
                      </summary>
                      <div className={styles.qaBody}>
                        <p>
                          <strong>{lead}</strong>
                          {rest}
                        </p>
                      </div>
                    </details>
                  )
                })}
              </section>
            ))}
          </main>
        </div>
      </div>

      <section className={styles.dark} aria-labelledby="faq-close">
        <div className={styles.darkInner}>
          <div className={styles.rule} aria-hidden="true" />
          <h2 id="faq-close" className={styles.darkTitle}>
            Still have a pipeline <span className={styles.slab}>leak to name?</span>
          </h2>
          <p className={styles.darkSub}>
            <strong>37+ teardowns completed.</strong> We review every teardown brief
            directly and state the leaks in priority order, in writing.
          </p>
          <Link href="/#diagnostic-form" className={styles.ctaGreen}>
            Get the written review <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
