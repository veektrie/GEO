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
      { id: 'paystack',   label: 'Paystack Attribution' },
    ],
  },
  {
    group: 'DASHBOARD GUIDE',
    items: [
      { id: 'telemetry',  label: 'Telemetry panel' },
      { id: 'revenue',    label: 'Revenue Attribution' },
      { id: 'capacity',   label: 'Capacity Expansion' },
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
            <div className={styles.sectionLabel}>SECTION 01</div>
            <h1 className={styles.sectionTitle}>Getting Started</h1>
            <p className={styles.sectionDesc}>
              From zero to your first Strata-deployed article in under 5 minutes. No agency. No developer. Just the engine.
            </p>

            <div id="create-account" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>01</span>
                Create your Strata account
              </div>
              <p className={styles.docArticleBody}>
                Navigate to <strong>/onboarding</strong> and complete the 4-step wizard. You will need a business email address and your primary website URL. No credit card is required to start — your first 2 articles are free.
              </p>
              <div className={styles.callout + ' ' + styles.tip}>
                <span className={styles.calloutIcon}>⚡</span>
                <div className={styles.calloutBody}><strong>Tip:</strong> If you came from the landing page URL input, your domain is pre-filled. Just continue through the wizard.</div>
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
                The Vampire Pipeline requires at least 1 competitor URL to run. You can add up to 5 competitors per account. Go to <strong>Dashboard → Competitors → Add URL</strong> and paste the root domain (e.g. <code>competitor.com</code> — no trailing slash, no protocol).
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
                Run your first Vampire Extraction
              </div>
              <p className={styles.docArticleBody}>
                With at least one competitor added, click <strong>"Run Extraction"</strong> in the Dashboard. The pipeline will scan your competitors' sitemaps, extract their ranking entities, and cross-reference against your own indexed content to identify gaps.
              </p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}>
                  <span className={styles.codeLang}>LOG</span> strata://engine — vampire.log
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
                <div className={styles.calloutBody}><strong>Important:</strong> By activating the engine, you accept that content will be published without per-article review once auto-deploy is enabled. See Terms of Service → Autonomous Deployment clause.</div>
              </div>
            </div>
          </div>

          {/* ── INTEGRATIONS ── */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>SECTION 02</div>
            <h2 className={styles.sectionTitle}>Integrations</h2>
            <p className={styles.sectionDesc}>Connect Strata to your CMS so the engine can deploy articles without manual copy-paste.</p>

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
                <span className={styles.docArticleNum}>PAY</span>
                Paystack Attribution Setup
              </div>
              <p className={styles.docArticleBody}>To track which articles drive revenue, append the Strata article ID to your Paystack checkout URL as a <strong>metadata parameter</strong>.</p>
              <div className={styles.codeBlock}>
                <div className={styles.codeBlockHeader}><span className={styles.codeLang}>JS</span> Add to your Paystack checkout initializer</div>
                <div className={styles.codeBlockBody}>{`PaystackPop.setup({
  key: 'pk_live_xxx',
  email: user.email,
  amount: 12000000, // in kobo
  metadata: {
    custom_fields: [
      {
        display_name: "Source Article",
        variable_name: "ref_article",
        value: articleId  // e.g. "1042" — from Strata's URL param
      }
    ]
  }
})`}</div>
              </div>
              <p className={styles.docArticleBody}>Strata reads this field from Paystack webhooks and attributes the transaction to the source article automatically. Revenue appears in Dashboard → Revenue Attribution within 2 minutes of a successful payment.</p>
            </div>
          </div>

          {/* ── DASHBOARD GUIDE ── */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>SECTION 03</div>
            <h2 className={styles.sectionTitle}>Dashboard Guide</h2>
            <p className={styles.sectionDesc}>Understanding the data your engine generates and how to act on it.</p>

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
                <span className={styles.docArticleNum}>₦</span>
                Understanding Revenue Attribution
              </div>
              <p className={styles.docArticleBody}>
                Revenue Attribution shows the total Paystack revenue attributed to each Strata article. An article is credited when a buyer visits it and completes a Paystack transaction within the same session — tracked via the <strong>ref_article</strong> metadata field. Attribution window: <strong>30 days</strong> (last-touch).
              </p>
              <div className={styles.callout + ' ' + styles.tip}>
                <span className={styles.calloutIcon}>💡</span>
                <div className={styles.calloutBody}><strong>Pro tip:</strong> Articles with high impressions but low attributed revenue signal a <strong>conversion gap</strong> — the content is capturing attention but not closing intent. Flag these for a CTA audit.</div>
              </div>
            </div>

            <div id="capacity" className={styles.docArticle}>
              <div className={styles.docArticleTitle}>
                <span className={styles.docArticleNum}>⚡</span>
                Requesting Capacity Expansion
              </div>
              <p className={styles.docArticleBody}>
                Each subscription tier includes a monthly article allocation. When your queue exceeds your allocation, the Dashboard shows a <strong>"Request Expansion"</strong> banner. Click it to submit a capacity request — our team responds within 24 hours. For <strong>Authority and Enterprise tiers</strong>, capacity is reviewed and expanded automatically based on your trailing 30-day performance.
              </p>
              <table className={styles.docTable}>
                <thead><tr><th>TIER</th><th>MONTHLY ARTICLES</th><th>EXPANSION</th></tr></thead>
                <tbody>
                  <tr><td>Starter</td><td>8 articles</td><td>Manual request</td></tr>
                  <tr><td>Growth</td><td>25 articles</td><td>Manual request</td></tr>
                  <tr><td>Authority</td><td>60 articles</td><td>Auto-reviewed monthly</td></tr>
                  <tr><td>Enterprise</td><td>Unlimited</td><td>No limit</td></tr>
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
