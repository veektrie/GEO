import Link from 'next/link'
import styles from './EngagementSection.module.css'

const STEPS = [
  { no: '01 / ENTRY', title: 'Teardown', body: 'One written decision: what leaks, what to fix first, what to stop.', meta: ['ICP, DATA, SENDING, CRM', 'WRITTEN FINDINGS'] },
  { no: '02 / BUILD', title: 'Build', body: 'Targeting, signals, Clay enrichment, sending infrastructure, HubSpot as the record.', meta: ['YOUR ACCOUNTS', 'YOUR TOOLS'] },
  { no: '03 / RUN', title: 'Run', body: 'Campaigns run with your team. Losers get killed. Signals that convert get scaled.', meta: ['WEEKLY REVIEWS', 'MEASURED IN CRM'] },
  { no: '04 / HANDOVER', title: 'Handover', body: 'Every workflow documented, your owner trained, keys handed over.', meta: ['DOCS AND PLAYBOOK', 'TEAM TRAINED'] },
]

const STAYS = [
  { title: 'Domains and mailboxes', body: 'Registered to you, warmed and authenticated' },
  { title: 'CRM and data', body: 'HubSpot or Salesforce, your records' },
  { title: 'Workflows', body: 'Clay tables, sequences, automations' },
  { title: 'Documentation', body: 'A playbook your team can run without us' },
]

export default function EngagementSection() {
  return (
    <section id="engagement" className={styles.section} aria-labelledby="engagement-heading">
      <div className={styles.inner}>
        <div className={styles.rule} />
        <div className={styles.head}>
          <h2 id="engagement-heading">
            Find the leak.
            <br />
            Build the system.
            <br />
            <span className={styles.slab}>Keep the keys.</span>
          </h2>
          <p className={styles.sub}>
            One engagement, four stages. No retainer fog, no rented activity. Everything is built
            inside your accounts, so the pipeline stays yours.
          </p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.spine} aria-hidden="true" />
          <ol className={styles.steps}>
            {STEPS.map((step) => (
              <li key={step.no} className={styles.step}>
                <div className={styles.node} aria-hidden="true" />
                <div className={styles.no}>{step.no}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className={styles.meta}>
                  {step.meta.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.own}>
          <div className={styles.ownLeft}>
            <h3>
              You own the system.
              <br />
              <span className={styles.green}>We just build it.</span>
            </h3>
            <p>Nothing lives in our accounts. If we part ways, your pipeline does not leave with us.</p>
            <Link href="/#diagnostic-form" className={styles.cta}>
              Keep the keys, start the teardown
            </Link>
          </div>
          <div className={styles.ownRight}>
            <div className={styles.label}>WHAT STAYS WITH YOUR TEAM</div>
            {STAYS.map((item) => (
              <div key={item.title} className={styles.item}>
                <div className={styles.tick} aria-hidden="true">+</div>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
