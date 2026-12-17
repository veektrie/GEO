import React from 'react'
import styles from './TeardownDecisionBlock.module.css'

const EIGHT_NODES = [
  { num: '01', name: 'Market' },
  { num: '02', name: 'Positioning' },
  { num: '03', name: 'ICP' },
  { num: '04', name: 'Acquisition' },
  { num: '05', name: 'Conversion' },
  { num: '06', name: 'Activation' },
  { num: '07', name: 'Retention' },
  { num: '08', name: 'Revenue' },
]

const PILLARS = [
  {
    title: 'Targeting and Signals',
    desc: 'ICP fit, TAM, account tiering and buying-signal findings.',
  },
  {
    title: 'Enrichment and Deliverability',
    desc: 'Data quality, verification, sending infrastructure and inbox health findings.',
  },
  {
    title: 'HubSpot RevOps',
    desc: 'Lifecycle, routing, scoring and pipeline reporting findings.',
  },
]

interface TeardownDecisionBlockProps {
  headingLevel?: 'h2' | 'h3'
  showBuildRule?: boolean
}

export default function TeardownDecisionBlock({
  headingLevel = 'h3',
  showBuildRule = true,
}: TeardownDecisionBlockProps) {
  const Heading = headingLevel

  return (
    <div className={styles.wrapper} id="decision-table">
      <div className={styles.headerRow}>
        <div className={styles.eyebrow}>The Entry Point</div>
        <Heading className={styles.title}>
          GTM Teardown: Eight Nodes, One Written Decision
        </Heading>
        <p className={styles.subtitle}>
          Every engagement starts with a written teardown. I review your public site, positioning and pipeline against eight revenue nodes, name the leaks I find, and close with a clear written recommendation for what should happen next.
        </p>
      </div>

      <div className={styles.nodesSection}>
        <div className={styles.subLabel}>Eight Revenue Nodes</div>
        <div className={styles.nodesGrid}>
          {EIGHT_NODES.map((node) => (
            <div key={node.num} className={styles.nodeCell}>
              <span className={styles.nodeNum}>{node.num}</span>
              <span className={styles.nodeName}>{node.name}</span>
            </div>
          ))}
        </div>

        <div className={styles.countingGrid}>
          <div className={styles.ruleCard}>
            <strong>What counts as a leak:</strong> one named gap against one node, with the evidence for it stated in the teardown.
          </div>
          <div className={styles.ruleCard}>
            <strong>Example leak:</strong> &ldquo;Positioning node: the homepage doesn&apos;t state who the product is for.&rdquo;
          </div>
        </div>
      </div>

      <div className={styles.tableSection}>
        <div className={styles.subLabel}>What the Teardown Can Conclude</div>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Finding</th>
                <th scope="col">Written Ending</th>
                <th scope="col">Next Step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className={styles.stageText}>Structural leaks across the outbound system</span>
                </td>
                <td>
                  A detailed review of pipeline: targeting, signals, enrichment, deliverability and HubSpot wiring, with a prioritised fix list.
                </td>
                <td>
                  <div>
                    <a
                      href="mailto:adugbovictory@aeostrata.com?subject=GTM%20Teardown%20Request"
                      className={styles.bookingLink}
                    >
                      Request a GTM teardown →
                    </a>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span className={styles.stageText}>A sound system with isolated gaps</span>
                </td>
                <td>
                  A plain statement of the gaps and a fix list you can run internally. No larger engagement is recommended.
                </td>
                <td>
                  <span className={styles.noOffer}>Fix list only</span>
                </td>
              </tr>

              <tr>
                <td>
                  <span className={styles.stageText}>Not a fit for the current practice</span>
                </td>
                <td>
                  A plain statement that Strata is not the right fit, with the reasoning stated. The engagement closes there.
                </td>
                <td>
                  <span className={styles.noOffer}>No offer</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {showBuildRule && (
        <div className={styles.buildSection}>
          <div className={styles.subLabel}>Where a Build Follows</div>

          <div className={styles.pillarsGrid}>
            {PILLARS.map((p) => (
              <div key={p.title} className={styles.pillarCard}>
                <div className={styles.pillarTitle}>{p.title}</div>
                <p className={styles.pillarDesc}>{p.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.outcomesGrid}>
            <div className={styles.outcomeTrigger}>
              <div className={styles.outcomeEyebrow}>If the Teardown Supports It</div>
              <div className={styles.outcomeTitle}>A scoped GTM Build, quoted in writing</div>
              <p className={styles.outcomeText}>
                Where the teardown finds structural leaks across targeting, enrichment and deliverability, or RevOps, the recommendation can be a <strong>GTM Build</strong>: a scoped engagement to fix the system, with scope, duration and fee quoted in writing before any work starts. Where a fractional arrangement follows a build, it is agreed in writing on its own terms.
              </p>
            </div>

            <div className={styles.outcomeBoundary}>
              <div className={styles.outcomeEyebrow}>Honest Boundary</div>
              <div className={styles.outcomeTitle}>Isolated gaps do not become a build</div>
              <p className={styles.outcomeText}>
                If the findings sit in one area only, you keep the prioritised fix list to run internally and the engagement closes. A build is recommended only where the system itself is the problem.
              </p>
            </div>

            <div className={styles.outcomeBoundary}>
              <div className={styles.outcomeEyebrow}>Fees</div>
              <div className={styles.outcomeTitle}>Quoted after the teardown</div>
              <p className={styles.outcomeText}>
                Fees are quoted in writing after the teardown, based on the scope the findings support. No price is promised before the system has been reviewed.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
