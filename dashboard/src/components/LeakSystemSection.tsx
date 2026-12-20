import Link from 'next/link'
import styles from './LeakSystemSection.module.css'

const LEAKS = [
  { title: 'Wrong accounts', body: 'Static lists, no buying signal, outreach timed by hope.' },
  { title: 'Unverified data', body: 'One provider, no waterfall, bounces and catch-alls sent anyway.' },
  { title: 'Broken sending', body: 'Shared domains, weak authentication, replies lost outside the CRM.' },
]

const STEPS = [
  {
    n: '1',
    title: 'Targeting and buying signals',
    body: 'ICP and TAM tiered by fit, outreach triggered by funding, hiring, leadership and intent signals.',
  },
  {
    n: '2',
    title: 'Enrichment and verification',
    body: 'Waterfall enrichment with confidence scoring. Catch-alls held, invalid addresses suppressed before send.',
  },
  {
    n: '3',
    title: 'Sending infrastructure and HubSpot',
    body: 'Secondary domains, SPF, DKIM and DMARC, warmed inboxes. Every reply routed and recorded in HubSpot.',
  },
]

const STACK = [
  { group: 'Target and enrich', tools: ['Clay', 'Apollo', 'LinkedIn Sales Navigator', 'Buying signals'] },
  { group: 'Send and record', tools: ['Smartlead', 'Instantly', 'HubSpot', 'Salesforce'] },
  { group: 'Automate and build', tools: ['n8n', 'Zapier', 'REST APIs', 'Python', 'JavaScript'] },
  { group: 'Measure', tools: ['GA4', 'Microsoft Clarity'] },
]

export default function LeakSystemSection() {
  return (
    <section id="leak-to-system" className={styles.section} aria-labelledby="leak-system-title">
      <div className={styles.inner}>
        <div className={styles.rule} aria-hidden="true" />
        <h2 id="leak-system-title" className={styles.title}>
          Pipeline leaks where the system breaks. We close the leak.
        </h2>
        <p className={styles.sub}>
          Most outbound fails before the first email: wrong accounts, unverified data, sending
          infrastructure that lands in spam. We build the three parts as one system, in your accounts.
        </p>

        <div className={styles.diagram}>
          <div className={styles.leaks}>
            {LEAKS.map((leak) => (
              <div key={leak.title} className={styles.leak}>
                <strong>{leak.title}</strong>
                <span>{leak.body}</span>
              </div>
            ))}
          </div>

          <div className={styles.arrow} aria-hidden="true">
            <span className={styles.arrowLabel}>THE SYSTEM WE BUILD</span>
            <span className={styles.arrowLine} />
            <span className={styles.arrowLabel}>&#8595;</span>
          </div>

          <div className={styles.steps}>
            {STEPS.map((step) => (
              <div key={step.n} className={styles.step}>
                <span className={styles.stepNumber}>{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>

          <div className={styles.stack}>
            <p className={styles.stackLabel}>THE WHOLE STACK, BUILT IN YOUR ACCOUNTS</p>
            <div className={styles.groups}>
              {STACK.map((item) => (
                <div key={item.group} className={styles.group}>
                  <strong>{item.group}</strong>
                  <span>{item.tools.join(' · ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.outcome}>
          <p>One system from signal to pipeline, documented and handed over to your team.</p>
          <Link href="/#diagnostic-form" className={styles.cta}>
            Request a GTM teardown
          </Link>
        </div>

        <p className={styles.proof}>
          <span>Our GTM engineers ranked top 4%: #137 of 3,392, Grade A.</span>
          <span>aeostrata.com</span>
        </p>
      </div>
    </section>
  )
}
