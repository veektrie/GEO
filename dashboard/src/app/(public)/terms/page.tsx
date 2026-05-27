import type { Metadata } from 'next'
import styles from '@/app/privacy/legal.module.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service | Strata',
  description: 'The terms governing your use of the Strata autonomous content engine.',
}

export default function TermsPage() {
  return (
    <div className={styles.legalPage}>
      <main className={styles.legalMain}>
        <div className={styles.legalHeader}>
          <div className={styles.legalBadge}>LEGAL DOCUMENT</div>
          <h1 className={styles.legalTitle}>Terms of Service</h1>
          <p className={styles.legalMeta}>Effective Date: 13 May 2026 · Last Updated: 26 May 2026</p>
          <p className={styles.legalLead}>
            These Terms of Service ("Terms") govern your access to and use of the Strata platform. By activating an account or connecting your domain, you agree to these Terms in full.
          </p>
          <div className={styles.legalAlert}>
            <span className={styles.legalAlertIcon}>⚠</span>
            <span>Strata is an <strong>autonomous content deployment engine.</strong> Articles are published to your domain without per-article human review. By activating the engine, you accept full responsibility for all published content.</span>
          </div>
        </div>

        <div className={styles.legalBody}>
          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>01</div>
            <h2 className={styles.legalSectionTitle}>Definitions</h2>
            <div className={styles.legalTable}>
              {[
                ['"Operator"', 'A subscribing user who has connected a domain and activated the Strata engine.'],
                ['"Engine"', 'The Strata autonomous system including Competitor Vampire Extraction, Semantic Triangulation, article writing, JSON-LD schema generation, and CMS deployment.'],
                ['"Allocated Capacity"', 'The volume of compute credits, competitor scans, and CMS deployments included in an Operator\'s active subscription tier per billing cycle.'],
                ['"Published Content"', 'Any article, structured data, or linked asset deployed by the Engine to an Operator\'s domain or CMS.'],
                ['"Capacity Expansion"', 'A request to increase an Operator\'s Allocated Capacity beyond their current subscription tier, subject to additional charges.'],
              ].map(([k, v]) => (
                <div key={k} className={styles.legalTableRow}>
                  <div className={styles.legalTableKey}>{k}</div>
                  <div className={styles.legalTableVal}>{v}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>02</div>
            <h2 className={styles.legalSectionTitle}>Autonomous Deployment</h2>
            <div className={styles.legalHighlight}>
              <p>The Strata Engine publishes content to your domain automatically, without requiring per-article approval from the Operator. By activating the Engine, the Operator:</p>
              <ul className={styles.legalList} style={{ marginTop: 16 }}>
                <li>Acknowledges that articles will be published live without manual review</li>
                <li>Accepts full responsibility for reviewing Published Content and removing any content that violates applicable laws, platform policies, or their own editorial standards</li>
                <li>Understands that the Engine generates content based on publicly available information and competitor data provided by the Operator; Strata does not guarantee factual accuracy beyond its multi-model verification layer</li>
              </ul>
              <p style={{ marginTop: 16 }}>Operators may pause or disable the Engine at any time from the dashboard. Strata is not liable for content published prior to pausing.</p>
            </div>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>03</div>
            <h2 className={styles.legalSectionTitle}>Subscription & Allocated Capacity</h2>
            <p>Each active subscription node allocates a specific volume of compute credits and autonomous deployments per billing cycle:</p>
            <div className={styles.legalTable}>
              {[
                ['Foundation Node : $1,500/mo', '35,000 credits · 15 deployments · 500 pages topology'],
                ['Growth Architect : $3,800/mo', '150,000 credits · 50 deployments · 10,000 pages topology · Continuous competitor scans'],
                ['Master Architect : Custom', 'Unlimited Compute · Dedicated SLA · Custom deployments · Private cloud isolation'],
              ].map(([k, v]) => (
                <div key={k} className={styles.legalTableRow}>
                  <div className={styles.legalTableKey}>{k}</div>
                  <div className={styles.legalTableVal}>{v}</div>
                </div>
              ))}
            </div>
            <p className={styles.legalNote}>Each full autonomous cycle (including competitor scanning, research parsing, editor review, and cryptographic anchoring) consumes approximately 2,120 credits. Standard limits refresh monthly. Unused credits do not roll over to the next billing cycle.</p>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>04</div>
            <h2 className={styles.legalSectionTitle}>Payment & Billing</h2>
            <ul className={styles.legalList}>
              <li>All payments are processed securely by <strong>Stripe</strong>. By subscribing, you also agree to Stripe&apos;s Terms of Service.</li>
              <li>Subscriptions renew automatically on the same day each month (monthly) or each year (annual) unless cancelled before the renewal date.</li>
              <li>Under the Growth Architect tier, Auto Credit Top-Up may be enabled (which automatically processes a USD transaction when your compute balance falls below 10%).</li>
              <li>Annual subscriptions are non-refundable after the 14-day cancellation window from the initial purchase date.</li>
              <li>Monthly subscriptions may be cancelled at any time; access continues until the end of the current billing period.</li>
              <li>Strata reserves the right to change pricing with 30 days&apos; written notice. Existing subscribers are protected from price increases until their next renewal date.</li>
            </ul>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>05</div>
            <h2 className={styles.legalSectionTitle}>Acceptable Use</h2>
            <p>Operators may not use the Engine to publish content that:</p>
            <ul className={styles.legalList}>
              <li>Promotes or facilitates illegal goods or services</li>
              <li>Contains financial misinformation, investment advice, or regulatory representations without appropriate disclosures</li>
              <li>Is defamatory, harassing, or violates the intellectual property rights of third parties</li>
              <li>Constitutes &quot;parasite SEO&quot; on domains the Operator does not own or control</li>
              <li>Intentionally manipulates search results in a manner that violates Google&apos;s Webmaster Guidelines</li>
            </ul>
            <p className={styles.legalNote}>Violation of the Acceptable Use policy may result in immediate account suspension without refund.</p>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>06</div>
            <h2 className={styles.legalSectionTitle}>Intellectual Property</h2>
            <ul className={styles.legalList}>
              <li><strong>Your Content:</strong> Articles published by the Engine to your domain belong entirely to the Operator. Strata claims no ownership over Published Content.</li>
              <li><strong>Platform IP:</strong> The Strata engine, its algorithms, Semantic Triangulation methodology, and all platform code are the exclusive intellectual property of Strata.</li>
              <li><strong>Competitor Data:</strong> Competitor content extracted during Vampire Extraction is used solely to identify content gaps. Strata does not reproduce competitor content verbatim; it uses it as a semantic signal only.</li>
            </ul>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>07</div>
            <h2 className={styles.legalSectionTitle}>Service Level & Availability</h2>
            <ul className={styles.legalList}>
              <li><strong>Starter / Growth / Authority:</strong> Best-effort availability. No uptime SLA for the MVP phase.</li>
              <li><strong>Enterprise:</strong> A dedicated SLA is available and must be negotiated separately at the time of contract.</li>
              <li>Strata will provide advance notice of scheduled maintenance where possible. Unplanned outages will be communicated via the dashboard status banner.</li>
            </ul>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>08</div>
            <h2 className={styles.legalSectionTitle}>Limitation of Liability</h2>
            <ul className={styles.legalList}>
              <li>Strata is not liable for search ranking changes, traffic fluctuations, or revenue loss resulting from Published Content or Engine operations.</li>
              <li>Strata is not liable for content published autonomously that an Operator later finds objectionable or inaccurate, provided the Engine operated within its documented parameters.</li>
              <li>Our total liability to any Operator shall not exceed the total subscription fees paid by that Operator in the three (3) months preceding the claim.</li>
            </ul>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>09</div>
            <h2 className={styles.legalSectionTitle}>Termination</h2>
            <ul className={styles.legalList}>
              <li>Operators may cancel their subscription at any time from the dashboard settings.</li>
              <li>Strata may suspend or terminate access immediately for violations of the Acceptable Use policy (Section 05).</li>
              <li>Upon termination, access to the dashboard is revoked. Account data is retained for 90 days before deletion, unless the Operator requests earlier deletion.</li>
            </ul>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>10</div>
            <h2 className={styles.legalSectionTitle}>Governing Law</h2>
            <p>These Terms are governed by the laws of the State of Delaware, United States. Any disputes arising under these Terms shall be resolved by binding arbitration in Wilmington, Delaware, except where prohibited by applicable law.</p>
          </section>

          <section className={styles.legalSection}>
            <div className={styles.legalSectionNum}>11</div>
            <h2 className={styles.legalSectionTitle}>Contact</h2>
            <div className={styles.legalContactBlock}>
              <div><strong>Legal &amp; contract inquiries:</strong> <a href="mailto:adugbovictory@aeostrata.com">adugbovictory@aeostrata.com</a></div>
              <div><strong>General support:</strong> <a href="mailto:help@aeostrata.com">help@aeostrata.com</a></div>
              <div><strong>Response time:</strong> Within 5 business days</div>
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
