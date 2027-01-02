import Link from 'next/link'
import styles from './ProofSection.module.css'

const ANCHORS = [
  { num: '150+', label: 'GTM teardowns completed' },
  { num: '368', label: 'Tests across five public proof repos' },
  { num: '8', label: 'Published GTM articles' },
]

const REPOS = [
  {
    name: 'signal-to-sequencer-gate',
    body: 'Signal decay, fit scoring, tier routing, suppression',
    tests: '60 tests',
    href: 'https://github.com/veektrie/signal-to-sequencer-gate',
  },
  {
    name: 'outbound-draft-validator',
    body: 'Fact checks, deliverability, compliance, scored send gate',
    tests: '81 tests',
    href: 'https://github.com/veektrie/outbound-draft-validator',
  },
  {
    name: 'clay-enrichment-waterfall-helper',
    body: 'Waterfall confidence, catch-alls, cost per record',
    tests: '46 tests',
    href: 'https://github.com/veektrie/clay-enrichment-waterfall-helper',
  },
  {
    name: 'hubspot-revops-field-map',
    body: 'HubSpot and Salesforce mapping, sync conflict rules',
    tests: '102 tests',
    href: 'https://github.com/veektrie/hubspot-revops-field-map',
  },
  {
    name: 'inbound-routing-table',
    body: 'Owner clock, fallback routing, escalation, audit trail',
    tests: '79 tests',
    href: 'https://github.com/veektrie/inbound-routing-table',
  },
]

const ARTICLES = [
  {
    title: 'Signals In, Pipeline Out',
    href: 'https://www.linkedin.com/pulse/signals-pipeline-out-my-approach-building-target-account-adugbo-jiuae',
  },
  {
    title: 'Inbound lead routing, owner clock and fallback',
    href: 'https://www.linkedin.com/pulse/owner-clock-fallback-how-id-test-inbound-lead-routing-victory-adugbo-uazfc/',
  },
  {
    title: 'How we run a live cold email campaign',
    href: 'https://www.linkedin.com/pulse/how-id-run-live-cold-email-campaign-guide-breaking-gtm-victory-adugbo-aumse',
  },
  {
    title: 'HubSpot and Salesforce field mapping',
    href: 'https://www.linkedin.com/pulse/same-record-two-crms-hubspot-salesforce-field-mapping-victory-adugbo-4369c/',
  },
  {
    title: 'The stack behind the system, Clay, Apollo, n8n',
    href: 'https://www.linkedin.com/pulse/stack-behind-system-clay-apollo-n8n-ai-native-setup-victory-adugbo-mdhie',
  },
  {
    title: 'GTM data pipelines, refresh log, fail loudly',
    href: 'https://www.linkedin.com/pulse/refresh-log-fail-loudly-how-id-test-gtm-data-pipeline-victory-adugbo-4opuc/',
  },
  {
    title: 'PLG signals, defining product-qualified leads',
    href: 'https://www.linkedin.com/pulse/sign-up-signal-how-id-define-product-qualified-leads-plg-adugbo-tyknc/',
  },
  {
    title: 'Closed-won handoff, sales to customer success',
    href: 'https://www.linkedin.com/pulse/closed-won-handoff-sales-customer-success-template-id-victory-adugbo-wupsc/',
  },
]

export default function ProofSection() {
  return (
    <section id="proof" className={styles.section} aria-labelledby="proof-title">
      <div className={styles.inner}>
        <div className={styles.rule} aria-hidden="true" />
        <h2 id="proof-title" className={styles.title}>
          Proof you can inspect before you talk to us.
        </h2>
        <p className={styles.sub}>
          No borrowed logos, no invented results. Our code is public, our method is published,
          and every artefact below can be opened and checked.
        </p>

        <div className={styles.anchors}>
          {ANCHORS.map((anchor) => (
            <div key={anchor.label} className={styles.anchor}>
              <div className={styles.anchorNum}>{anchor.num}</div>
              <div className={styles.anchorLabel}>{anchor.label}</div>
            </div>
          ))}
        </div>

        <div className={styles.grid}>
          <div className={styles.geo}>
            <div className={styles.geoTag}>SUPPORTING PROOF</div>
            <h3>
              <a href="https://github.com/veektrie/GEO" target="_blank" rel="noreferrer">
                Strata Engine (GEO)
              </a>
            </h3>
            <p>
              Our AI content production and deployment system, supporting proof behind the outbound practice. Python core, Next.js
              dashboard, knowledge graph, CMS adapters and a billing ledger. Public on GitHub,
              engineering proof behind the practice.
            </p>
            <div className={styles.geoMeta}>
              github.com/veektrie/GEO
              <br />
              83 test functions in the engine
            </div>
          </div>

          <div className={styles.repos}>
            <div className={styles.label}>FIVE PROOF REPOS, TESTED PYTHON, DUMMY DATA LABELLED</div>
            {REPOS.map((repo) => (
              <a
                key={repo.name}
                className={styles.repo}
                href={repo.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className={styles.repoText}>
                  <strong>{repo.name}</strong>
                  <span>{repo.body}</span>
                </span>
                <span className={styles.tests}>{repo.tests}</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.articles}>
          <div className={styles.label}>EIGHT PUBLISHED ARTICLES, METHOD IN THE OPEN</div>
          <div className={styles.articleCols}>
            {ARTICLES.map((article) => (
              <a
                key={article.href}
                className={styles.article}
                href={article.href}
                target="_blank"
                rel="noreferrer"
              >
                {article.title}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.outcome}>
          <p>Start where the proof starts: a teardown of your pipeline, in writing.</p>
          <Link href="/#diagnostic-form" className={styles.cta}>
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  )
}
