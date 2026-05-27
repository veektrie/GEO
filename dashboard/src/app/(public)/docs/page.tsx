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
      { id: 'paystack',   label: 'Stripe Attribution' },
    ],
  },
  {
    group: 'DASHBOARD GUIDE',
    items: [
      { id: 'telemetry',  label: 'Telemetry panel' },
      { id: 'revenue',    label: 'Revenue Attribution' },
      { id: 'capacity',   label: 'Compute Capacity' },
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
                Create your Strata account
              </div>
              <p className={styles.docArticleBody}>
                Navigate to <strong>/onboarding</strong> and complete the 4-step wizard. You will need a business email address and your primary website URL. Your first two deployments are included at no cost (no credit card is required to start).
              </p>
              <div className={styles.callout + ' ' + styles.tip}>
                <span className={styles.calloutIcon}>⚡</span>
                <div className={styles.calloutBody}><strong>Note:</strong> If you arrived from the landing page URL input, your domain is pre-filled. Continue through the wizard to proceed.</div>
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
                <span className={styles.docArticleNum}>STR</span>
                Stripe Attribution Setup
              </div>
              <p className={styles.docArticleBody}>To track which articles drive revenue, pass the Strata article ID to your Stripe Checkout Session as a <strong>metadata parameter</strong>.</p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}><span className={styles.codeLang}>JS</span> Add to your Stripe session creation API</div>
                <div className={styles.codeBlockBody}>{`const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [{ price: 'price_H5gg...', quantity: 1 }],
  mode: 'subscription',
  metadata: {
    ref_article: articleId // e.g. "1042" — captured from URL parameter
  },
  success_url: 'https://yoursite.com/success',
  cancel_url: 'https://yoursite.com/cancel',
})`}</div>
              </div>
              <p className={styles.docArticleBody}>Strata reads this field from Stripe webhooks and attributes the transaction to the source article automatically. Revenue appears in Dashboard → Revenue Attribution within 2 minutes of a successful payment.</p>
            </div>
          </div>

          {/* ── DASHBOARD GUIDE ── */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>PHASE 03</div>
            <h2 className={styles.sectionTitle}>Dashboard Guide</h2>
            <p className={styles.sectionDesc}>Reading the data your engine generates and knowing when to act on it.</p>

            <div id="telemetry" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>📊</span>
                Reading your Telemetry panel
              </div>
              <p className={styles.docArticleBody}>The Telemetry panel displays live GSC data for all Strata-deployed assets. Key metrics:</p>
              <table className={styles.docTable}>
                <thead><tr><th>METRIC</th><th>WHAT IT MEANS</th><th>TARGET</th></tr></thead>
                <tbody>
                  <tr><td>Impressions</td><td>Times your articles appeared in search results</td><td>+40%/month after Day 30</td></tr>
                  <tr><td>CTR</td><td>Click-through rate on impressions</td><td>{'>'}4% for target queries</td></tr>
                  <tr><td>Avg. Position</td><td>Average rank for your target query cluster</td><td>{'<'}10 within 60 days</td></tr>
                  <tr><td>AI Citations</td><td>Confirmed citations in Google AI Overview / Perplexity</td><td>1+ per pillar cluster</td></tr>
                </tbody>
              </table>
            </div>

            <div id="revenue" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>$</span>
                Understanding Revenue Attribution
              </div>
              <p className={styles.docArticleBody}>
                Revenue Attribution shows the total Stripe revenue (in USD) attributed to each Strata article. An article is credited when a buyer visits it and completes a Stripe transaction within the same session (tracked via the <strong>ref_article</strong> metadata parameter). Attribution window: <strong>30 days</strong> (last-touch).
              </p>
              <div className={styles.callout + ' ' + styles.tip}>
                <span className={styles.calloutIcon}>💡</span>
                <div className={styles.calloutBody}><strong>Note:</strong> Articles with high impressions but low attributed revenue indicate a conversion gap. The content is capturing intent but not closing it. Flag these for a CTA review.</div>
              </div>
            </div>

            <div id="capacity" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>⚡</span>
                Compute Credits & Node Limits
              </div>
              <p className={styles.docArticleBody}>
                Each active node includes a monthly credit allocation. A full autonomous cycle (competitor scanning, research, LLM draft expansion, and L2 anchoring) consumes approximately 2,120 credits. If your compute balance runs low, you can buy credit packs directly or enable Auto Credit Top-Up. On <strong>Growth Architect and Master Architect tiers</strong>, capacity can be expanded dynamically.
              </p>
              <table className={styles.docTable}>
                <thead><tr><th>TIER</th><th>CREDIT CAPACITY</th><th>DEPLOYMENTS</th></tr></thead>
                <tbody>
                  <tr><td>Foundation Node</td><td>35,000 credits/mo</td><td>15 per month</td></tr>
                  <tr><td>Growth Architect</td><td>150,000 credits/mo</td><td>50 per month</td></tr>
                  <tr><td>Master Architect</td><td>Custom SLA</td><td>Unlimited</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Ask Aria Support Block */}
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
              <div style={{ fontSize: 11, fontFamily: 'monospace', letterSpacing: '0.1em', color: '#00F294', textTransform: 'uppercase', marginBottom: 8 }}>
                STRATA SUPPORT
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', marginBottom: 6 }}>
                Need help? Ask Aria.
              </div>
              <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.55, margin: 0 }}>
                Aria is our intelligent support inbox. For technical questions, integration issues, or account queries, reach out directly.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
              <a
                href="mailto:aria@aeostrata.com"
                style={{
                  background: '#00F294', color: '#030508',
                  borderRadius: 6, padding: '9px 20px',
                  fontSize: 12, fontWeight: 700,
                  textDecoration: 'none', textAlign: 'center',
                  fontFamily: 'monospace', letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                aria@aeostrata.com
              </a>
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
