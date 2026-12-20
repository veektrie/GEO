import Image from 'next/image'
import Link from 'next/link'
import styles from './FitSection.module.css'

const FIT = [
  { title: 'B2B SaaS, fintech or payments', body: 'Past product-market fit, selling to businesses' },
  { title: 'The product works, pipeline leaks', body: 'Wrong accounts, unverified data, broken sending' },
  { title: 'A sales team ready for replies', body: 'Qualified conversations get worked, fast' },
  { title: 'You want to own the system', body: 'Built in your accounts, documented, handed over' },
]

const NOT_FIT = [
  { title: 'Pre-product', body: 'Still finding your first customers' },
  { title: 'No sales team', body: 'Nobody to follow up qualified replies' },
  { title: 'You want volume spam', body: 'Bought lists and blast sends are not the system' },
  { title: 'You want rented activity', body: 'Seats and sends billed monthly, nothing owned' },
]

export default function FitSection() {
  return (
    <section id="fit" className={styles.section} aria-labelledby="fit-heading">
      <div className={styles.photo}>
        <Image
          src="/strata-monumental-hero.jpg"
          alt="Monumental aqueduct arches carrying a bridge across a valley, the pipeline between product and revenue"
          fill
          sizes="100vw"
          className={styles.photoImg}
        />
        <div className={styles.rule} aria-hidden="true" />
        <h2 id="fit-heading" className={styles.title}>
          Product works.
          <br />
          Pipeline <span className={styles.slab}>leaks.</span>
        </h2>
        <p className={styles.sub}>
          That gap is the whole job. <strong>If it sounds familiar, we should talk.</strong> If it
          does not, we will say so plainly.
        </p>
        <div className={`${styles.tag} ${styles.tagProduct}`}>
          YOUR PRODUCT
          <small>Customers stay. Revenue holds.</small>
        </div>
        <div className={styles.leak} aria-hidden="true">
          <div className={styles.drops}>···</div>
          <div className={styles.leakLabel}>THE LEAK</div>
        </div>
        <div className={`${styles.tag} ${styles.tagPipeline}`}>
          YOUR PIPELINE
          <small>Qualified conversations, worked fast.</small>
        </div>
      </div>

      <div className={styles.below}>
        <div className={styles.grid}>
          <div className={styles.fit}>
            <div className={styles.label}>FIT</div>
            <h3>
              Built for you <span className={styles.thin}>if</span>
            </h3>
            {FIT.map((item) => (
              <div key={item.title} className={styles.fitem}>
                <div className={styles.mark} aria-hidden="true">+</div>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.notfit}>
            <div className={`${styles.label} ${styles.labelMuted}`}>NOT FIT</div>
            <h4>Not for you if</h4>
            {NOT_FIT.map((item) => (
              <div key={item.title} className={styles.nitem}>
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.close}>
          <p>
            Sound like your side of the bridge? Start with the{' '}
            <span className={styles.slab}>teardown.</span>
          </p>
          <Link href="/#diagnostic-form" className={styles.cta}>
            Check your fit
          </Link>
        </div>
      </div>
    </section>
  )
}
