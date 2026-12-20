import styles from './ClosingCtaBand.module.css'

export default function ClosingCtaBand() {
  return (
    <section className={styles.section} aria-labelledby="closing-cta-heading">
      <div className={styles.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/strata-monumental-hero.jpg" alt="Monumental aqueduct bridge carrying water across a valley" />
        <div className={styles.tag}>
          THE BRIDGE IS THE PIPELINE
          <small>Built in <b>your accounts</b>, kept by your team.</small>
        </div>
      </div>
      <div className={styles.panel}>
        <div className={styles.rule} />
        <h2 id="closing-cta-heading" className={styles.heading}>
          Your pipeline<br />is leaking<br /><span className={styles.slab}>somewhere.</span>
        </h2>
        <p className={styles.sub}><strong>Start with the teardown.</strong> Written findings on targeting, data, sending and CRM wiring, in priority order. Then your call.</p>
        <a className={styles.cta} href="#diagnostic-form">Show me where</a>
        <div className={styles.ledger}>
          <div className={styles.row}><span className={styles.num}>01</span><p><strong>Written findings.</strong> Every leak named, fix for each.</p></div>
          <div className={styles.row}><span className={styles.num}>02</span><p><strong>Company email only.</strong> No personal inboxes.</p></div>
          <div className={styles.row}><span className={styles.num}>03</span><p><strong>You own the system.</strong> Built in your accounts.</p></div>
        </div>
      </div>
    </section>
  )
}
