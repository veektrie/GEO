import type { Metadata } from 'next'
import styles from '@/app/privacy/legal.module.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service | Strata',
  description:
    'Engagement and platform terms governing advisory, system builds, and deployed AEO assets from Strata Engineering and Ventures.',
}

export default function TermsPage() {
  return (
    <div className={styles.legalPage}>
      <main className={styles.legalMain}>
        <div className={styles.legalHeader}>
          <div className={styles.legalBadge}>LEGAL DOCUMENT</div>
          <h1 className={styles.legalTitle}>Terms of Service</h1>
          <p className={styles.legalMeta}>Effective Date: Dec 5, 2026 · Strata Engineering and Ventures</p>
          <p className={styles.legalLead}>
            These Terms of Service (&quot;Terms&quot;) govern commercial engagements and deployed system infrastructure delivered by Strata Engineering and Ventures (operating as Strata at aeostrata.com), led by Victory Adugbo. Specific Statement of Work (SOW) documents executed for an engagement supersede general summaries here where they differ.
          </p>
          <div className={styles.legalAlert}>
            <span className={styles.legalAlertIcon}>!</span>
            <span>
              Zero Indefinite Retainers: every paid engagement runs on a fixed scope or fixed three-month term, renewable only by a new written agreement.
            </span>
          </div>
        </div>

        <nav className={styles.legalToc} aria-label="Sections">
          <a href="#section-01">01 Definitions</a>
          <a href="#section-02">02 Engagement Scope &amp; Entry Gate</a>
          <a href="#section-03">03 Fractional Continuity &amp; Day 91 Ownership</a>
          <a href="#section-04">04 Payment, Renewal &amp; Termination</a>
          <a href="#section-05">05 Intellectual Property</a>
          <a href="#section-06">06 Public Teardowns &amp; Client Results Standard</a>
          <a href="#section-07">07 Limitation of Liability &amp; Governing Law</a>
          <a href="#section-08">08 Contact</a>
        </nav>

        <div className={styles.legalBody}>
          <section className={styles.legalSection} id="section-01">
            <div className={styles.legalSectionNum}>01</div>
            <h2 className={styles.legalSectionTitle}>Definitions</h2>
            <div className={styles.legalTable}>
              {[
                ['"Practice"', 'Strata Engineering and Ventures, operating as Strata (aeostrata.com), sole principal Victory Adugbo.'],
                ['"Client"', 'A company entering a written engagement after completing the 24-Hour GTM Teardown decision gate.'],
                ['"GTM Build"', 'Fixed-scope eight-to-thirteen-week systems engagement covering Category Positioning, RevOps Automation, and Autonomous AEO.'],
                ['"Deployed Assets"', 'Website code, JSON-LD schema, content, CRM integrations, and Autonomous AEO configuration delivered under an engagement.'],
              ].map(([k, v]) => (
                <div key={k} className={styles.legalTableRow}>
                  <div className={styles.legalTableKey}>{k}</div>
                  <div className={styles.legalTableVal}>{v}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.legalSection} id="section-02">
            <div className={styles.legalSectionNum}>02</div>
            <h2 className={styles.legalSectionTitle}>Engagement Scope &amp; Entry Gate</h2>
            <div className={styles.legalHighlight}>
              <p>All commercial work enters through the 24-Hour GTM Teardown and follows fixed, non-recurring engagement terms:</p>
              <ul className={styles.legalList} style={{ marginTop: 16 }}>
                <li><strong>24-Hour GTM Teardown:</strong> Written diagnostic assessment of public materials delivered in one business day.</li>
                <li><strong>Diagnostic Audit:</strong> $3,000 fixed scope over two to three weeks delivering a prioritised friction ledger.</li>
                <li><strong>GTM Build:</strong> Eight to thirteen weeks, exact fixed fee quoted in the Diagnostic Audit (recommended starting price $15,000, Recommended price, to be costed before publication).</li>
                <li><strong>Launch Package:</strong> Four to six weeks, zero percent equity, for pre-product founders (recommended fixed fee from $7,500, Recommended price, to be costed before publication).</li>
              </ul>
            </div>
          </section>

          <section className={styles.legalSection} id="section-03">
            <div className={styles.legalSectionNum}>03</div>
            <h2 className={styles.legalSectionTitle}>Fractional Continuity &amp; Day 91 Ownership</h2>
            <p>No separate standalone software license or subscription fee applies to Strata engagements:</p>
            <div className={styles.legalTable}>
              {[
                ['GTM Build (Days 1 to 90)', 'Includes ninety days of managed Autonomous AEO pipeline operation and citation lift measurement on your site.'],
                ['Day 91 Onward Ownership', 'Client owns 100% of deployed assets (schema, content, CMS integrations, engine configuration) and operates them paying their own API costs.'],
                ['Fractional GTM Engineer', 'Available only after a GTM Build at a recommended $5,000 per month (Recommended price, to be costed before publication) on a fixed three-month term, renewable only by a new written agreement.'],
              ].map(([k, v]) => (
                <div key={k} className={styles.legalTableRow}>
                  <div className={styles.legalTableKey}>{k}</div>
                  <div className={styles.legalTableVal}>{v}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.legalSection} id="section-04">
            <div className={styles.legalSectionNum}>04</div>
            <h2 className={styles.legalSectionTitle}>Payment, Renewal &amp; Termination</h2>
            <ul className={styles.legalList}>
              <li>Commercial invoicing, milestones, and acceptance criteria are fixed in the signed written agreement for each Diagnostic Audit, GTM Build, Launch Package, or Fractional GTM Engineer term.</li>
              <li>Engagements do not auto-renew on an indefinite or rolling month-to-month basis. Any continuation past a fixed three-month Fractional term requires a newly executed written agreement.</li>
              <li>Offer windows stated inside written teardowns and audits remain valid strictly for the stated window (14 days for Launch Package and GTM Build; 7 days for Diagnostic Audit).</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-05">
            <div className={styles.legalSectionNum}>05</div>
            <h2 className={styles.legalSectionTitle}>Intellectual Property</h2>
            <ul className={styles.legalList}>
              <li><strong>Client Deliverables:</strong> Upon full payment, Clients receive 100% ownership of bespoke websites, domain configurations, schema, CRM playbooks, and deployed AEO configuration built for their engagement.</li>
              <li><strong>Third-Party Model &amp; API Providers:</strong> From Day 91 onward, ongoing LLM and API usage is billed directly under the Client&apos;s own provider keys and agreements.</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-06">
            <div className={styles.legalSectionNum}>06</div>
            <h2 className={styles.legalSectionTitle}>Public Teardowns &amp; Client Results Standard</h2>
            <ul className={styles.legalList}>
              <li>Public distribution teardowns published at <code>/teardowns</code> are analyses of public material only and do not represent paid client engagements or client results.</li>
              <li>Before-and-after client case write-ups are published under Client Results only after a GTM Build completes and the Client grants written sign-off on exact wording.</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-07">
            <div className={styles.legalSectionNum}>07</div>
            <h2 className={styles.legalSectionTitle}>Limitation of Liability &amp; Governing Law</h2>
            <ul className={styles.legalList}>
              <li>To the maximum extent permitted by applicable law, Strata is not liable for indirect or consequential damages or search-ranking fluctuations outside its direct control.</li>
              <li>Total cumulative liability arising out of an engagement shall not exceed the fees paid by the Client under the applicable written Statement of Work.</li>
              <li>Unless otherwise specified in a signed written SOW, these Terms are governed by the laws stated in the executed engagement agreement (default placeholder: State of Delaware, subject to formal legal confirmation).</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-08">
            <div className={styles.legalSectionNum}>08</div>
            <h2 className={styles.legalSectionTitle}>Contact</h2>
            <div className={styles.legalContactBlock}>
              <div><strong>Principal &amp; Legal Inquiries:</strong> <a href="mailto:adugbovictory@aeostrata.com">adugbovictory@aeostrata.com</a></div>
              <div><strong>Commercial &amp; Support:</strong> <a href="mailto:sales@aeostrata.com">sales@aeostrata.com</a> / <a href="mailto:help@aeostrata.com">help@aeostrata.com</a></div>
            </div>
          </section>
        </div>

        <div className={styles.legalFooterNav}>
          <Link href="/privacy">Privacy Policy →</Link>
          <Link href="/">← Back to Strata</Link>
        </div>
      </main>
    </div>
  )
}
