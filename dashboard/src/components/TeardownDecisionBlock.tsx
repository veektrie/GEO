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
    title: 'Category Positioning',
    desc: 'ICP fit and pricing findings.',
  },
  {
    title: 'RevOps Automation',
    desc: 'Pipeline data, win and loss patterns, and activation leakage.',
  },
  {
    title: 'Autonomous AEO',
    desc: 'Discoverability, schema, and answer-engine visibility findings.',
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
        <div className={styles.eyebrow}>Single Entry Path · Stage Checked Before Leak Count</div>
        <Heading className={styles.title}>
          24-Hour GTM Teardown: Eight Nodes &amp; Written Decision Table
        </Heading>
        <p className={styles.subtitle}>
          Every 24-Hour GTM Teardown enters through the unfiltered intake form. I check company stage before counting structural leaks across the eight nodes, and close every teardown with one of four written endings under three rules.
        </p>
      </div>

      {/* Eight-Node Sequence & Counting Rule */}
      <div className={styles.nodesSection}>
        <div className={styles.subLabel}>Eight Revenue Nodes (Max 1 Leak Per Node · Max 8)</div>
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
            <strong>Counting rule:</strong> One leak is one named gap against one node, counted at most once per node, maximum eight.
          </div>
          <div className={styles.ruleCard}>
            <strong>Example leak:</strong> &ldquo;Positioning node: the homepage doesn&apos;t state who the product is for&rdquo; counts as one leak.
          </div>
        </div>
      </div>

      {/* Four-Outcome Stage-First Decision Table */}
      <div className={styles.tableSection}>
        <div className={styles.subLabel}>Written Decision Table (Applied in Strict Order)</div>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Rule &amp; Stage</th>
                <th scope="col">Leak Count</th>
                <th scope="col">Written Ending &amp; Offer</th>
                <th scope="col">Validity &amp; Next Step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className={styles.ruleTag}>RULE (A)</span>
                  <span className={styles.stageText}>Pre-product, no validated MVP</span>
                </td>
                <td>Regardless of leak count</td>
                <td>
                  <strong>Launch Package: from $7,500</strong>, four to six weeks, 0% equity.
                  <span className={styles.recNote}>Recommended price, to be costed before publication</span>
                </td>
                <td>
                  <span className={styles.validityBadge}>Valid 14 days</span>
                  <div>
                    <a
                      href="mailto:adugbovictory@aeostrata.com?subject=Booking%20Inquiry%3A%20Launch%20Package"
                      className={styles.bookingLink}
                    >
                      Book via email (Launch Package) →
                    </a>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span className={styles.ruleTag}>RULE (B) · QUALIFYING</span>
                  <span className={styles.stageText}>Validated MVP, Seed to Series B</span>
                </td>
                <td>3 or more leaks</td>
                <td>
                  <strong>Diagnostic Audit: $3,000</strong>, two to three weeks.
                </td>
                <td>
                  <span className={styles.validityBadge}>Valid 7 days</span>
                  <div>
                    <a
                      href="mailto:sales@aeostrata.com?subject=Booking%20Inquiry%3A%20Diagnostic%20Audit"
                      className={styles.bookingLink}
                    >
                      Book via email (Diagnostic Audit) →
                    </a>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span className={styles.ruleTag}>RULE (B) · NO AUDIT</span>
                  <span className={styles.stageText}>Validated MVP, Seed to Series B</span>
                </td>
                <td>Fewer than 3 leaks</td>
                <td>Plain statement that no audit is warranted; close with no offer.</td>
                <td>
                  <span className={styles.noOffer}>No offer</span>
                </td>
              </tr>

              <tr>
                <td>
                  <span className={styles.ruleTag}>RULE (C) · OUTSIDE MENU</span>
                  <span className={styles.stageText}>
                    Validated MVP outside Seed to Series B (pre-seed with MVP, Series C or later, enterprise)
                  </span>
                </td>
                <td>Not counted</td>
                <td>Plain statement that the company is not a fit for the current menu; close with no offer.</td>
                <td>
                  <span className={styles.noOffer}>No offer</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit-to-Build Five-Item Rule & Build-to-Fractional Handover */}
      {showBuildRule && (
        <div className={styles.buildSection}>
          <div className={styles.subLabel}>Audit-to-Build Five-Item Rule &amp; Build-to-Fractional Handover</div>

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
              <div className={styles.outcomeEyebrow}>Rule Met · Triggers Build</div>
              <div className={styles.outcomeTitle}>5 or more items across 2 or more pillars</div>
              <p className={styles.outcomeText}>
                Unlocks the <strong>GTM Build</strong> (starting at $15,000, Recommended price, to be costed before publication; exact fixed fee quoted in the audit; eight to thirteen weeks), valid <strong>14 days</strong> via{' '}
                <a
                  href="mailto:sales@aeostrata.com?subject=Booking%20Inquiry%3A%20GTM%20Build"
                  className={styles.bookingLink}
                >
                  sales@aeostrata.com
                </a>
                . At GTM Build handover, qualifying clients are offered the <strong>Fractional GTM Engineer</strong> retainer ($5,000 per month, Recommended price, to be costed before publication) on a fixed three-month term, renewable only by a new written agreement.
              </p>
            </div>

            <div className={styles.outcomeBoundary}>
              <div className={styles.outcomeEyebrow}>Explicit Boundary 1</div>
              <div className={styles.outcomeTitle}>5 or more items in only 1 pillar</div>
              <p className={styles.outcomeText}>
                Does NOT trigger the Build. You keep the prioritised friction ledger and a fix list to run internally, and the engagement closes.
              </p>
            </div>

            <div className={styles.outcomeBoundary}>
              <div className={styles.outcomeEyebrow}>Explicit Boundary 2</div>
              <div className={styles.outcomeTitle}>4 items spread across all 3 pillars</div>
              <p className={styles.outcomeText}>
                Does NOT trigger the Build. You keep the prioritised friction ledger and a fix list to run internally, and the engagement closes.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
