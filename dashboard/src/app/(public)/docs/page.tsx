'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import styles from './docs.module.css'

const NAV = [
  {
    group: 'GETTING STARTED',
    items: [
      { id: 'create-account', label: 'Create your account' },
      { id: 'connect-domain',  label: 'Connect your domain' },
      { id: 'add-competitors', label: 'Add competitors' },
      { id: 'run-vampire',     label: 'Run Vampire Extraction' },
      { id: 'review-batch',   label: 'Review article batch' },
    ],
  },
  {
    group: 'INTEGRATIONS',
    items: [
      { id: 'webflow',    label: 'Connecting Webflow' },
      { id: 'wordpress',  label: 'Connecting WordPress' },
      { id: 'nextjs',     label: 'Connecting Next.js' },
      { id: 'paystack',   label: 'CRM Attribution Setup' },
    ],
  },
  {
    group: 'DASHBOARD GUIDE',
    items: [
      { id: 'telemetry',  label: 'Telemetry panel' },
      { id: 'revenue',    label: 'Citation Measurement' },
      { id: 'capacity',   label: 'Day 91 Ownership' },
    ],
  },
]

export default function DocsPage() {
  const [activeId, setActiveId] = useState('create-account')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const ids = NAV.flatMap(g => g.items.map(i => i.id))
    observerRef.current = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length > 0) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observerRef.current!.observe(el)
    })
    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className={styles.docsPage}>
      <div className={styles.docsLayout}>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarLabel}>STRATA DOCS · v1.0</div>
          {NAV.map(group => (
            <div key={group.group} className={styles.navGroup}>
              <div className={styles.navGroupTitle}>{group.group}</div>
              {group.items.map(item => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`${styles.navItem} ${activeId === item.id ? styles.navItemActive : ''}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          ))}
        </aside>

        {/* Content */}
        <main className={styles.content}>

          {/* ── GETTING STARTED ── */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>PHASE 01</div>
            <h1 className={styles.sectionTitle}>Getting Started</h1>
            <p className={styles.sectionDesc}>
              From zero to your first Strata-deployed article in under five minutes. No agency. No developer. The engine handles the rest.
            </p>

            <div id="create-account" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>01</span>
                Engagement Entry &amp; Workspace Setup
              </div>
              <p className={styles.docArticleBody}>
                Every engagement starts via the <Link href="/#diagnostic-form" style={{ color: '#00F294' }}>24-Hour GTM Teardown</Link>. Once a client progresses through a Diagnostic Audit into a <strong>GTM Build</strong> (eight to thirteen weeks), I deploy the autonomous AEO pipeline onto your infrastructure and hand over full repository, CMS, and engine configuration access. There is no standalone software subscription or self-serve trial tier.
              </p>
              <div className={styles.callout + ' ' + styles.tip}>
                <span className={styles.calloutIcon}>⚡</span>
                <div className={styles.calloutBody}><strong>Note:</strong> The Launch Package includes the AEO structured data graph on your website, not the managed autonomous engine. Launch clients seeking the managed engine re-enter through a teaser teardown after validating their MVP.</div>
              </div>
            </div>

            <div id="connect-domain" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>02</span>
                Connect your domain (GSC verification)
              </div>
              <p className={styles.docArticleBody}>
                Strata reads your Google Search Console data to detect impression velocity and average position changes. To connect:
              </p>
              <div className={styles.steps}>
                <div className={styles.stepItem}>
                  <div className={styles.stepDot} />
                  <div className={styles.stepTitle}>Go to Google Search Console</div>
                  <div className={styles.stepBody}>Navigate to <strong>search.google.com/search-console</strong>. Add and verify your property if you haven't already.</div>
                </div>
                <div className={styles.stepItem}>
                  <div className={styles.stepDot} />
                  <div className={styles.stepTitle}>Generate a verification token</div>
                  <div className={styles.stepBody}>In your Strata Dashboard → Settings → Integrations, click <strong>"Connect GSC"</strong>. Copy the verification code shown.</div>
                </div>
                <div className={styles.stepItem}>
                  <div className={styles.stepDot} />
                  <div className={styles.stepTitle}>Paste token into GSC</div>
                  <div className={styles.stepBody}>In GSC → Settings → Users and permissions → Add user. Paste the Strata service account email and grant <strong>Read permissions</strong>.</div>
                </div>
              </div>
              <div className={styles.callout + ' ' + styles.info}>
                <span className={styles.calloutIcon}>ℹ</span>
                <div className={styles.calloutBody}>GSC data has a <strong>48-hour reporting lag</strong>. Your telemetry panel will show "Awaiting data" for the first 2 days after connection.</div>
              </div>
            </div>

            <div id="add-competitors" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>03</span>
                Add your competitor URLs
              </div>
              <p className={styles.docArticleBody}>
                The Extraction Pipeline requires at least one competitor URL to run. You can add up to 5 competitors per account. Go to <strong>Dashboard → Competitors → Add URL</strong> and paste the root domain (e.g. <code>competitor.com</code>, no trailing slash, no protocol).
              </p>
              <table className={styles.docTable}>
                <thead><tr><th>INPUT</th><th>VALID?</th><th>NOTE</th></tr></thead>
                <tbody>
                  <tr><td>competitor.com</td><td>✓ Yes</td><td>Preferred format</td></tr>
                  <tr><td>https://competitor.com</td><td>✓ Yes</td><td>Protocol stripped automatically</td></tr>
                  <tr><td>competitor.com/blog</td><td>⚠ Partial</td><td>Crawl limited to /blog subtree</td></tr>
                  <tr><td>competitor.com/page-1</td><td>✗ No</td><td>Use root domain only</td></tr>
                </tbody>
              </table>
            </div>

            <div id="run-vampire" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>04</span>
                Run your first extraction
              </div>
              <p className={styles.docArticleBody}>
                With at least one competitor added, click <strong>"Run Extraction"</strong> in the Dashboard. The pipeline scans your competitors' sitemaps, extracts their ranking entities, and cross-references against your indexed content to identify unclaimed gaps.
              </p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}>
                  <span className={styles.codeLang}>LOG</span> strata://engine : vampire.log
                </div>
                <div className={styles.codeBlockBody}>{`[14:02] Fetching sitemap: competitor.com/sitemap.xml
[14:02] Discovered 847 indexed URLs
[14:03] Extracting entities from top 200 ranking pages...
[14:05] Gap matrix built. Your unclaimed intents: 47
[14:05] Brief queue populated. Engine ready to publish.`}</div>
              </div>
            </div>

            <div id="review-batch" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>05</span>
                Review your first article batch
              </div>
              <p className={styles.docArticleBody}>
                After extraction, the engine queues your first batch of articles for review. Go to <strong>Dashboard → Content → Pending</strong> to read each draft. You can <strong>Approve</strong> (deploy immediately), <strong>Edit</strong> (open in editor), or <strong>Reject</strong> (remove from queue). Approved articles are pushed to your CMS within 60 seconds.
              </p>
              <div className={styles.callout + ' ' + styles.warn}>
                <span className={styles.calloutIcon}>⚠</span>
                <div className={styles.calloutBody}><strong>Important:</strong> Enabling auto-deploy authorises the engine to publish without per-article review. Review the Autonomous Deployment clause in Terms of Service before activating.</div>
              </div>
            </div>
          </div>

          {/* ── INTEGRATIONS ── */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>PHASE 02</div>
            <h2 className={styles.sectionTitle}>Integrations</h2>
            <p className={styles.sectionDesc}>Connect Strata to your CMS. The engine deploys articles directly, without manual copy-paste or CMS logins.</p>

            <div id="webflow" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>WF</span>
                Connecting Webflow
              </div>
              <p className={styles.docArticleBody}>Strata deploys to Webflow via the CMS Items API. You need a <strong>Site-level API token</strong> with CMS read/write access.</p>
              <div className={styles.steps}>
                <div className={styles.stepItem}><div className={styles.stepDot} /><div className={styles.stepTitle}>Open Webflow Site Settings</div><div className={styles.stepBody}>Go to your Webflow site → Site Settings → Integrations → API Access.</div></div>
                <div className={styles.stepItem}><div className={styles.stepDot} /><div className={styles.stepTitle}>Generate API token</div><div className={styles.stepBody}>Click <strong>Generate API Token</strong>. Set scope to: <strong>CMS: read & write</strong>. Copy the token.</div></div>
                <div className={styles.stepItem}><div className={styles.stepDot} /><div className={styles.stepTitle}>Paste into Strata</div><div className={styles.stepBody}>Dashboard → Settings → Integrations → Webflow. Paste your token and select the target Collection.</div></div>
              </div>
            </div>

            <div id="wordpress" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>WP</span>
                Connecting WordPress
              </div>
              <p className={styles.docArticleBody}>Strata uses the WordPress REST API to create posts. You need an <strong>Application Password</strong> (WordPress 5.6+).</p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}><span className={styles.codeLang}>CONFIG</span> Dashboard → Settings → Integrations → WordPress</div>
                <div className={styles.codeBlockBody}>{`Site URL:       https://yoursite.com
Username:       your-wp-username
App Password:   xxxx xxxx xxxx xxxx xxxx xxxx
Post Status:    draft | publish  (choose "draft" to review first)
Default Author: your-wp-user-id`}</div>
              </div>
            </div>

            <div id="nextjs" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>NX</span>
                Connecting Next.js
              </div>
              <p className={styles.docArticleBody}>For Next.js sites, Strata pushes content via a webhook endpoint you add to your project. Add this API route:</p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}><span className={styles.codeLang}>TS</span> src/app/api/strata-deploy/route.ts</div>
                <div className={styles.codeBlockBody}>{`import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-strata-secret')
  if (secret !== process.env.STRATA_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const { slug, title, content, schema } = await req.json()
  // Write to your content layer (MDX, Contentlayer, etc.)
  // Then revalidate the path:
  // revalidatePath('/blog/' + slug)
  return NextResponse.json({ ok: true })
}`}</div>
              </div>
            </div>

            <div id="paystack" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>CRM</span>
                CRM &amp; Attribution Setup
              </div>
              <p className={styles.docArticleBody}>During a GTM Build, deployed articles and schema pages emit structured source parameters into HubSpot or Salesforce lifecycle events via webhook.</p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}><span className={styles.codeLang}>JS</span> Event Attribution Payload Example</div>
                <div className={styles.codeBlockBody}>{`const eventPayload = {
  source: 'strata-aeo-pipeline',
  article_id: articleId, // e.g. "1042" captured from URL parameter
  utm_medium: 'organic-aeo',
}`}</div>
              </div>
              <p className={styles.docArticleBody}>CRM lifecycle rules bind qualified sign-ups and pipeline stage transitions back to the originating documentation cluster cleanly.</p>
            </div>
          </div>

          {/* ── DASHBOARD GUIDE ── */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>PHASE 03</div>
            <h2 className={styles.sectionTitle}>Operations &amp; Handover Guide</h2>
            <p className={styles.sectionDesc}>Reading Search Console telemetry and operating your deployed assets from Day 91 onward.</p>

            <div id="telemetry" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>📊</span>
                Reading your Telemetry panel
              </div>
              <p className={styles.docArticleBody}>The Telemetry panel monitors Google Search Console data and structured schema validation for assets deployed inside a GTM Build. I deploy the pipeline and measure citation lift on your site against baseline Search Console performance.</p>
              <table className={styles.docTable}>
                <thead><tr><th>SIGNAL</th><th>WHAT IT MONITORS</th><th>CADENCE</th></tr></thead>
                <tbody>
                  <tr><td>Impressions</td><td>Search impressions on deployed pillar pages</td><td>Daily GSC sync</td></tr>
                  <tr><td>CTR Drift</td><td>Click-through changes against query cluster baseline</td><td>Continuous check</td></tr>
                  <tr><td>Link Integrity</td><td>Internal link graph repair and 404 elimination</td><td>Automated on publish</td></tr>
                  <tr><td>Citation Lift</td><td>Measured visibility across target commercial queries</td><td>Tracked on client site</td></tr>
                </tbody>
              </table>
            </div>

            <div id="revenue" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>$</span>
                Measuring Commercial Lift
              </div>
              <p className={styles.docArticleBody}>
                Citation lift and pipeline attribution are tracked directly on your domain and CRM against pre-Build baselines established during the Diagnostic Audit. Before-and-after client outcomes are only published separately under Client Results with written client sign-off on exact wording.
              </p>
              <div className={styles.callout + ' ' + styles.tip}>
                <span className={styles.calloutIcon}>💡</span>
                <div className={styles.calloutBody}><strong>Note:</strong> High impressions paired with low pipeline conversion point to an ICP boundary or pricing page gap, isolated inside the RevOps layer rather than solved by adding content volume.</div>
              </div>
            </div>

            <div id="capacity" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>⚡</span>
                Day 91 Ownership &amp; API Operations
              </div>
              <p className={styles.docArticleBody}>
                AEO deployment inside every <strong>GTM Build</strong> includes ninety days of managed operation. From <strong>Day 91 onward</strong>, you own 100 percent of the deployed assets (schema, content, CMS integrations, and engine configuration) and operate them paying only your own underlying model and infrastructure API costs, or continue on the fixed three-month <strong>Fractional GTM Engineer</strong> retainer. No separate software fee or monthly credit tier exists.
              </p>
              <table className={styles.docTable}>
                <thead><tr><th>PHASE</th><th>OPERATING MODEL</th><th>SOFTWARE LICENSE FEE</th></tr></thead>
                <tbody>
                  <tr><td>Days 1 to 90</td><td>Managed operation bundled inside GTM Build</td><td>Included ($0 separate fee)</td></tr>
                  <tr><td>Day 91 Onward</td><td>Full client ownership using client API keys</td><td>$0 (No ongoing software fee)</td></tr>
                  <tr><td>Optional Continuity</td><td>Fractional GTM Engineer (fixed 3-month term)</td><td>Renewed only by new written agreement</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Direct Practice Support Block */}
          <div style={{
            margin: '48px 0 0',
            background: 'rgba(0,242,148,0.04)',
            border: '1px solid rgba(0,242,148,0.12)',
            borderRadius: 12,
            padding: '28px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 32,
          }}>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', color: '#00F294', textTransform: 'uppercase', marginBottom: 8 }}>
                STRATA SUPPORT
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 6 }}>
                Technical Questions &amp; Teardown Intake
              </div>
              <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.55, margin: 0 }}>
                For integration questions on deployed GTM Build pipelines or new scope inquiries, write directly to support or start via the 24-Hour GTM Teardown.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
              <Link
                href="/#diagnostic-form"
                style={{
                  background: '#00F294', color: '#030508',
                  borderRadius: 6, padding: '9px 20px',
                  fontSize: 12, fontWeight: 700,
                  textDecoration: 'none', textAlign: 'center',
                  fontFamily: 'var(--font-mono)', letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                24-Hour GTM Teardown →
              </Link>
              <a
                href="mailto:help@aeostrata.com"
                style={{
                  background: 'none', color: '#64748B',
                  borderRadius: 6, padding: '9px 20px',
                  fontSize: 12, fontWeight: 500,
                  textDecoration: 'none', textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.07)',
                  whiteSpace: 'nowrap',
                }}
              >
                help@aeostrata.com
              </a>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
