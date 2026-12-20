import Link from 'next/link'
import { getFeaturedFaqs } from '@/data/faqs'
import styles from './HomeFaqSection.module.css'

export default function HomeFaqSection() {
  const faqs = getFeaturedFaqs()

  return (
    <section id="faq" className={styles.section} aria-labelledby="home-faq-heading">
      <div className={styles.inner}>
        <div className={styles.rule} aria-hidden="true" />
        <div className={styles.grid}>
          <div className={styles.intro}>
            <h2 id="home-faq-heading" className={styles.title}>
              Questions,
              <br />
              answered
              <br />
              <span className={styles.slab}>straight.</span>
            </h2>
            <p className={styles.sub}>
              No agency fog. <strong>What the system is, how it runs, and who it is for,</strong>{' '}
              in plain terms.
            </p>
            <Link href="/faq" className={styles.cta}>
              Still have a question <span aria-hidden="true">?</span>
            </Link>
            <p className={styles.note}>
              Five of twenty-five.
              <br />
              <Link href="/faq" className={styles.noteLink}>
                Full FAQ page
              </Link>
            </p>
          </div>

          <div className={styles.list}>
            {faqs.map((faq, index) => (
              <article key={faq.id} className={styles.qa}>
                <div className={styles.num} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                  <i />
                </div>
                <div>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
