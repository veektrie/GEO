import type { Metadata } from 'next'
import styles from '@/app/privacy/legal.module.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | Strata',
  description: 'How Strata collects, uses, and protects your data and your clients\' proprietary information.',
}

export default function PrivacyPage() {
  return (
    <div className={styles.legalPage}>
      <main className={styles.legalMain}>
        <div className={styles.legalHeader}>
          <div className={styles.legalBadge}>LEGAL DOCUMENT</div>
          <h1 className={styles.legalTitle}>Privacy Policy</h1>
          <p className={styles.legalMeta}>Effective Date: 13 May 2026 · Last Updated: 13 May 2026</p>
          <p className={styles.legalLead}>
            Strata ("we," "our," or "the Platform") is an autonomous content authority engine. This Privacy Policy explains how we collect, process, and protect data when you use the Strata platform, including any APIs, dashboards, and automated deployment systems.
          </p>
          <div className={styles.legalAlert}>
            <span className={styles.legalAlertIcon}>⚠</span>
            <span>By connecting your domain, CMS, or payment provider to Strata, you confirm that you have read and agreed to this Privacy Policy.</span>
          </div>
        </div>

        <nav className={styles.legalToc} aria-label="Sections">
          <a href="#section-01">01 Data We Collect</a>
          <a href="#section-02">02 Multi-Tenant Data Isolation</a>
          <a href="#section-03">03 How We Use Your Data</a>
          <a href="#section-04">04 Third-Party API Integrations</a>
          <a href="#section-05">05 Data Retention</a>
          <a href="#section-06">06 Your Rights</a>
          <a href="#section-07">07 Security</a>
          <a href="#section-08">08 Contact</a>
          <a href="#section-09">09 Changes to This Policy</a>
        </nav>

        <div className={styles.legalBody}>
          <section className={styles.legalSection} id="section-01">
            <div className={styles.legalSectionNum}>01</div>
            <h2 className={styles.legalSectionTitle}>Data We Collect</h2>
            <p>We collect the following categories of data to operate the Strata engine:</p>
            <div className={styles.legalTable}>
              {[
                ['Account Data', 'Email address, name, and authentication credentials used to access the dashboard.'],
                ['Domain & Site Data', 'Your domain URL, competitor URLs you provide, and site structure data retrieved via Google Search Console (GSC) integration.'],
                ['API Credentials', 'API tokens for third-party integrations (Webflow, WordPress, GSC). These are stored encrypted in Supabase Vault and are never stored in plain text.'],
                ['Content & Extraction Data', 'Articles written by the engine, competitor content extracted during Vampire Extraction, and semantic triplets produced during Semantic Triangulation.'],
                ['Payment Data', 'Transaction records via Stripe, including the ref_article attribution parameter. We do not store full card details. All payment processing is handled by Stripe.'],
                ['Usage Telemetry', 'Dashboard interactions, engine run logs, and article performance data (CTR, impressions) used to power the Attribution Dashboard.'],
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
            <h2 className={styles.legalSectionTitle}>Multi-Tenant Data Isolation</h2>
            <div className={styles.legalHighlight}>
              <p><strong>Your proprietary data is yours alone.</strong> Strata operates as a multi-tenant platform. Each operator account is strictly isolated at the database level via Supabase Row Level Security (RLS).</p>
              <p style={{ marginTop: 16 }}>Specifically:</p>
              <ul className={styles.legalList}>
                <li>Semantic triplets, knowledge graph extractions, and competitor analysis produced for your account are <strong>never shared with, surfaced to, or used to train models for any other operator account.</strong></li>
                <li>Your competitor data is treated as proprietary business intelligence and is retained only for the purpose of generating content within your account.</li>
                <li>Article embeddings and content vectors created for your domain are stored in a segregated namespace and are not accessible cross-account.</li>
              </ul>
            </div>
          </section>

          <section className={styles.legalSection} id="section-03">
            <div className={styles.legalSectionNum}>03</div>
            <h2 className={styles.legalSectionTitle}>How We Use Your Data</h2>
            <ul className={styles.legalList}>
              <li>To operate the Strata engine: scanning competitors, writing articles, and publishing content to your CMS</li>
              <li>To power your Attribution Dashboard: linking published articles to revenue events via the Stripe <code>ref_article</code> webhook</li>
              <li>To maintain and improve the platform infrastructure (not to train shared AI models on your proprietary data)</li>
              <li>To send transactional emails: engine run notifications, billing receipts, and critical system alerts</li>
              <li>To comply with legal obligations when required</li>
            </ul>
            <p className={styles.legalNote}>We do not sell your data. We do not use your data for advertising. We do not share your data with third parties beyond the integrations you explicitly authorize.</p>
          </section>

          <section className={styles.legalSection} id="section-04">
            <div className={styles.legalSectionNum}>04</div>
            <h2 className={styles.legalSectionTitle}>Third-Party API Integrations</h2>
            <p>When you connect third-party services, the following data flows apply:</p>
            <div className={styles.legalTable}>
              {[
                ['Google Search Console', 'We access your GSC property to retrieve search performance data (queries, impressions, CTR). We operate in read-only mode unless you explicitly authorize publishing via GSC API.'],
                ['Stripe', 'We receive webhook events from Stripe to attribute transactions to published articles. We do not initiate charges on your behalf. All payments are configured by you within the Stripe dashboard.'],
                ['Webflow / WordPress', 'We write content to your CMS using your API credentials. We do not read, store, or transmit existing CMS content beyond what is required to deploy new articles.'],
                ['Supabase', 'Our primary database and auth provider. All data is stored in isolated Supabase projects with Row Level Security enforced.'],
              ].map(([k, v]) => (
                <div key={k} className={styles.legalTableRow}>
                  <div className={styles.legalTableKey}>{k}</div>
                  <div className={styles.legalTableVal}>{v}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.legalSection} id="section-05">
            <div className={styles.legalSectionNum}>05</div>
            <h2 className={styles.legalSectionTitle}>Data Retention</h2>
            <ul className={styles.legalList}>
              <li><strong>Active accounts:</strong> Data is retained for the duration of your subscription</li>
              <li><strong>Cancelled accounts:</strong> All account data is deleted within 90 days of cancellation, unless retention is required by law</li>
              <li><strong>Competitor extraction data:</strong> Retained for 12 months from the date of extraction, then purged automatically</li>
              <li><strong>Published article logs:</strong> Retained indefinitely while your account is active to power the Attribution Dashboard; deleted upon account closure</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-06">
            <div className={styles.legalSectionNum}>06</div>
            <h2 className={styles.legalSectionTitle}>Your Rights</h2>
            <p>You have the right to:</p>
            <ul className={styles.legalList}>
              <li><strong>Access:</strong> Request a full export of all data associated with your account</li>
              <li><strong>Correction:</strong> Update any inaccurate account information via the dashboard</li>
              <li><strong>Deletion:</strong> Request complete erasure of your account and all associated data by emailing <a href="mailto:adugbovictory@aeostrata.com">adugbovictory@aeostrata.com</a></li>
              <li><strong>Portability:</strong> Receive your article content, extraction logs, and telemetry data in JSON format upon request</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-07">
            <div className={styles.legalSectionNum}>07</div>
            <h2 className={styles.legalSectionTitle}>Security</h2>
            <ul className={styles.legalList}>
              <li>All API credentials stored encrypted in Supabase Vault (AES-256)</li>
              <li>All data transmitted over HTTPS/TLS 1.3</li>
              <li>Row Level Security (RLS) enforced on all database tables</li>
              <li>Authentication via Supabase Auth with JWT session tokens</li>
              <li>No plaintext storage of passwords or API keys</li>
            </ul>
          </section>

          <section className={styles.legalSection} id="section-08">
            <div className={styles.legalSectionNum}>08</div>
            <h2 className={styles.legalSectionTitle}>Contact</h2>
            <p>For privacy-related inquiries, data access requests, or deletion requests:</p>
            <div className={styles.legalContactBlock}>
              <div><strong>Data Controller:</strong> Victory Adugbo</div>
              <div><strong>Email:</strong> <a href="mailto:adugbovictory@aeostrata.com">adugbovictory@aeostrata.com</a></div>
              <div><strong>Response time:</strong> Within 5 business days</div>
              <div><strong>Registered address:</strong> Lagos, Nigeria</div>
            </div>
          </section>

          <section className={styles.legalSection} id="section-09">
            <div className={styles.legalSectionNum}>09</div>
            <h2 className={styles.legalSectionTitle}>Changes to This Policy</h2>
            <p>We may update this Privacy Policy as the platform evolves. Material changes will be communicated via the email address on your account at least 14 days before they take effect. Continued use of the platform after that date constitutes acceptance of the updated policy.</p>
          </section>
        </div>

        <div className={styles.legalFooterNav}>
          <Link href="/terms">Terms of Service →</Link>
          <Link href="/">← Back to Strata</Link>
        </div>
      </main>
    </div>
  )
}
