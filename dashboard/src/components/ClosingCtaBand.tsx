import styles from './ClosingCtaBand.module.css'

const LAYERS = [
  { label: '01 TARGET', tools: 'CLAY / APOLLO', className: 'l1' },
  { label: '02 ENRICH', tools: 'VERIFIED DATA', className: 'l2' },
  { label: '03 SEND', tools: 'SMARTLEAD / INSTANTLY', className: 'l3' },
  { label: '04 RECORD', tools: 'HUBSPOT / SALESFORCE', className: 'l4' },
] as const

const LEDGER = [
  { num: '01', lead: 'Every leak named.', body: 'Layer by layer.' },
  { num: '02', lead: 'Priority order.', body: 'Fix first what pays first.' },
  { num: '03', lead: 'You own the system.', body: 'Built in your accounts.' },
]

export default function ClosingCtaBand() {
  return (
    <section className={styles.section} aria-labelledby="closing-cta-heading">
      <div className={styles.inner}>
        <div className={styles.rule} aria-hidden="true" />
        <div className={styles.grid}>
          <div>
            <h2 id="closing-cta-heading" className={styles.heading}>
              Start where
              <br />
              the pipeline
              <br />
              <span className={styles.slab}>breaks.</span>
            </h2>
            <p className={styles.sub}>
              <strong>Start with the teardown.</strong> We name the leak in every layer, in
              priority order. Then your call.
            </p>
            <a className={styles.cta} href="#diagnostic-form">
              Map the break <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
          <div className={styles.layers}>
            {LAYERS.map((layer) => (
              <div key={layer.label} className={`${styles.layer} ${styles[layer.className]}`}>
                <span>{layer.label}</span>
                <span>{layer.tools}</span>
              </div>
            ))}
            <p className={styles.leak}>ONE LAYER LEAKS. THE WHOLE SYSTEM PAYS.</p>
          </div>
        </div>
        <div className={styles.ledger}>
          {LEDGER.map((item) => (
            <div key={item.num}>
              <p className={styles.num}>{item.num}</p>
              <p>
                <strong>{item.lead}</strong> {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
