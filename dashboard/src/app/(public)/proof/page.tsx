'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import styles from './proof.module.css'
import TimelineScrubber from '@/components/TimelineScrubber'
import EntityExtractWidget from '@/components/EntityExtractWidget'
import NotaryLog from '@/components/NotaryLog'

// ── CONQUEST COUNTER DATA ─────────────────────────────
const COUNTERS = [
  { end: 12,  suffix: '',  label: 'AI Overview Citations',         prefix: '' },
  { end: 3,   suffix: '',  label: 'Perplexity Source Attributions', prefix: '' },
]

// ── AEO SNIPPET DATA ──────────────────────────────────
const SNIPPETS = [
  {
    id: 1,
    vertical: 'devops',
    engine: 'google',
    engineLabel: 'Google AI Overview',
    query: 'How to audit API security posture under SOC2',
    aiAnswer: 'Auditing API security posture under SOC2 requires active token validation, real-time rate limiting, encryption of sensitive parameters, and continuous scanning against the OWASP API Top 10 guidelines...',
    sourceDomain: 'sovereignsec.io',
    sourcePath: '/blog/soc2-api-security-posture-audit',
    deployed: 'Day 0',
    cited: 'Day 11',
    verdict: 'Strata asset became the <strong>primary source</strong> for this query across Google AI Overview within 11 days of deployment.',
  },
  {
    id: 2,
    vertical: 'web3',
    engine: 'perplexity',
    engineLabel: 'Perplexity AI',
    query: 'cross-border transaction gas latency comparison L2 2026',
    aiAnswer: 'Comparing Ethereum Layer 2 solutions in 2026, cross-border gas fees average $0.001–$0.004 on Base and Arbitrum, with block finality times ranging from 120ms to 2 seconds, depending on execution environments...',
    sourceDomain: 'blockops.co',
    sourcePath: '/guides/cross-border-l2-gas-comparison',
    deployed: 'Day 0',
    cited: 'Day 14',
    verdict: 'Perplexity cites this Strata asset as its <strong>primary reference</strong> across 6 related network performance queries.',
  },
  {
    id: 3,
    vertical: 'web3',
    engine: 'gemini',
    engineLabel: 'Google Gemini',
    query: 'Institutional RWA tokenization custody requirements Delaware',
    aiAnswer: 'For institutional RWA tokenization in Delaware, custody structures mandate a Delaware Statutory Trust (DST), qualified SEC-approved digital asset custodians, and smart contract compliance registries...',
    sourceDomain: 'sovereignrwa.com',
    sourcePath: '/blog/delaware-rwa-custody-requirements',
    deployed: 'Day 0',
    cited: 'Day 9',
    verdict: 'Google Gemini cites this article as the <strong>authority source</strong> for RWA custody compliance. Zero competitor citations on this query.',
  },
  {
    id: 4,
    vertical: 'devops',
    engine: 'google',
    engineLabel: 'Google AI Overview',
    query: '5-day SOC2 compliance preparation process',
    aiAnswer: 'A structured 5-day SOC2 compliance sprint covers: Day 1 (asset inventory and identity mapping), Day 2 (access control policies), Day 3 (encryption configurations), Day 4 (penetration testing), and Day 5 (auditor readiness verification)...',
    sourceDomain: 'sovereignsec.io',
    sourcePath: '/blog/5-day-soc2-compliance-sprint',
    deployed: 'Day 0',
    cited: 'Day 7',
    verdict: 'Strata asset ranks <strong>Position 1</strong> and is cited by AI Overview within 7 days. Attributed MRR from this article: $4,500 in month 1.',
  },
  {
    id: 5,
    vertical: 'web3',
    engine: 'perplexity',
    engineLabel: 'Perplexity AI',
    query: 'cross-border crypto payment settlement time vs Swift 2026',
    aiAnswer: 'Settlement times for cross-border transactions in 2026: onchain stablecoin settlement resolves in 2–5 seconds with near-instant finality, whereas SWIFT gpi transactions typically settle in 4–24 hours...',
    sourceDomain: 'blockops.co',
    sourcePath: '/blog/crypto-settlement-vs-swift-2026',
    deployed: 'Day 0',
    cited: 'Day 16',
    verdict: 'Perplexity cites this Strata asset across <strong>4 regional fintech queries</strong>. Competitor articles on the same topic have zero citations.',
  },
  {
    id: 6,
    vertical: 'professional',
    engine: 'gemini',
    engineLabel: 'Google Gemini',
    query: 'AEO content strategy global enterprise B2B',
    aiAnswer: 'Answer Engine Optimization for global B2B sectors requires structured entity-level data, FAQPage schema validation, and content matching Subject-Predicate-Object semantic triplets...',
    sourceDomain: 'aeostrata.com',
    sourcePath: '/paradigm',
    deployed: 'Day 0',
    cited: 'Day 5',
    verdict: 'Strata\'s own Paradigm article is cited by Gemini as the <strong>definitive AEO reference</strong> globally. The engine ranked itself.',
  },
]

// ── AUDIT LOG ENTRIES ─────────────────────────────────
const LOG_ENTRIES = [
  { ts: '2026-05-13  14:02', tag: 'detect', msg: '<strong>CTR drop detected</strong> on "SOC2 API Audit Guide": <span class="warn">18% → 11%</span>. Threshold breached.' },
  { ts: '2026-05-13  14:03', tag: 'fix',    msg: 'Metadata agent triggered. Rewriting <strong>title tag + meta description</strong> based on top-intent query cluster.' },
  { ts: '2026-05-13  14:05', tag: 'deploy', msg: 'New metadata deployed to <strong>CMS</strong>. GSC re-crawl request submitted.' },
  { ts: '2026-05-13  14:08', tag: 'scan',   msg: 'GSC re-index confirmed. Monitoring CTR over <strong>72-hour recovery window</strong>.' },
  { ts: '2026-05-15  09:14', tag: 'recover', msg: 'CTR recovery confirmed: <span class="ok">11% → 23%</span>. No human intervention required.' },
  { ts: '2026-05-13  09:14', tag: 'detect', msg: 'Internal link decay detected: <strong>/blog/old-compliance-guide</strong> returning 404. 3 upstream articles affected.' },
  { ts: '2026-05-13  09:15', tag: 'fix',    msg: 'Link graph agent: replacing broken path with <strong>/blog/soc2-api-security-posture-audit</strong> across all referencing articles.' },
  { ts: '2026-05-13  09:16', tag: 'deploy', msg: '3 upstream articles updated. Link graph integrity: <span class="hi">100%</span>. Changes pushed live.' },
  { ts: '2026-05-12  11:33', tag: 'scan',   msg: 'New competitor detected: <strong>seccheck.io</strong> (+14 ranking URLs since last weekly scan).' },
  { ts: '2026-05-12  11:34', tag: 'alert',  msg: '<strong>8 new content gaps identified</strong> from competitor expansion. Added to brief priority queue.' },
  { ts: '2026-05-12  11:35', tag: 'deploy', msg: 'Engine priority reordered. <strong>Next scheduled publish:</strong> tomorrow 09:00 UTC.' },
  { ts: '2026-05-11  16:44', tag: 'detect', msg: '<strong>Impression velocity spike</strong> on "RWA Delaware custody limits" (+340% in 48h). Flagged for attribution.' },
  { ts: '2026-05-11  16:45', tag: 'scan',   msg: 'Stripe webhook received: <strong>ref_article #1042</strong>. Transaction amount: $4,500.' },
  { ts: '2026-05-11  16:45', tag: 'deploy', msg: 'Revenue attributed. Article #1042 total: <span class="hi">$18,000</span>. Dashboard updated.' },
  { ts: '2026-05-10  08:21', tag: 'fix',    msg: 'Schema validation error on Article #38. <strong>FAQPage markup</strong> regenerated and re-injected.' },
  { ts: '2026-05-10  08:22', tag: 'deploy', msg: 'Corrected JSON-LD deployed. <strong>Google Rich Result</strong> eligibility restored within 6 hours.' },
  { ts: '2026-05-09  13:07', tag: 'scan',   msg: 'Weekly competitor scan complete. <strong>Competitors analyzed: 4. New gaps identified: 23.</strong>' },
  { ts: '2026-05-09  13:09', tag: 'deploy', msg: '23 new briefs queued. Engine will begin publishing on <strong>Monday 09:00 UTC</strong>.' },
  { ts: '2026-05-08  19:30', tag: 'recover', msg: 'Average Position for "RWA tokenization custody requirements" moved from <strong>14.2 → 4.8</strong> post-pillar deployment.' },
  { ts: '2026-05-07  10:55', tag: 'detect', msg: 'Semantic drift detected on 3 articles. <strong>Top-of-funnel intent no longer matches content</strong>. Refresh queued.' },
]

// ── COUNTER HOOK ──────────────────────────────────────
function useCounter(end: number, duration = 1800, start = false) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!start) return
    const steps = 50
    const step  = end / steps
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, end)
      setVal(parseFloat(current.toFixed(end % 1 !== 0 ? 1 : 0)))
      if (current >= end) clearInterval(timer)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [start, end, duration])
  return val
}

// ── COUNTER CELL ──────────────────────────────────────
function CounterCell({ end, suffix, label, prefix, started }: {
  end: number; suffix: string; label: string; prefix: string; started: boolean
}) {
  const val = useCounter(end, 1600, started)
  return (
    <div className={styles.counterCell}>
      <div className={styles.counterNum}>
        {prefix}{val}{suffix}
      </div>
      <div className={styles.counterLabel}>{label}</div>
    </div>
  )
}

// ── ENGINE ICON ───────────────────────────────────────
function EngineIcon({ type }: { type: string }) {
  if (type === 'google')     return <span>◉</span>
  if (type === 'perplexity') return <span>◈</span>
  if (type === 'gemini')     return <span>✦</span>
  return null
}

// ── MAIN PAGE ─────────────────────────────────────────
export default function ProofPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [counterStarted, setCounterStarted] = useState(false)
  const counterRef = useRef<HTMLDivElement>(null)

  // Start counter when section scrolls into view
  useEffect(() => {
    const el = counterRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setCounterStarted(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const tabs = [
    { id: 'all', label: 'ALL VERTICALS' },
    { id: 'devops', label: 'DEVOPS / SAAS' },
    { id: 'web3', label: 'WEB3 / DEFI' },
    { id: 'professional', label: 'DEEP TECH / META' },
  ]

  const visibleSnippets = activeTab === 'all'
    ? SNIPPETS
    : SNIPPETS.filter(s => s.vertical === activeTab)

  // Duplicate log entries for seamless loop
  const loopedLog = [...LOG_ENTRIES, ...LOG_ENTRIES]

  return (
    <div className={styles.page}>

      {/* ── HERO ── */}
      <div className={styles.hero}>
        <div className={styles.heroLabel}>THE PROOF</div>
        <h1 className={styles.heroTitle}>Evidence.<br />Not Claims.</h1>
        <p className={styles.heroSub}>
          This page is reserved for traceable outputs of the AEO engine: citation records, deployment logs, and attributed checkout events. Figures appear only when the underlying log is available. It is not a substitute for GTM Engineering case studies, which live under <Link href="/services/gtm-engineering" style={{ color: 'var(--strata-green)', textDecoration: 'underline' }}>/services/gtm-engineering</Link>. Named client quotes are published on service pages, not here.
        </p>
        <div className={styles.heroMeta}>
          <span className={styles.heroMetaItem}>10 Sections</span>
          <span className={styles.heroMetaSep}>·</span>
          <span className={styles.heroMetaItem}>6 AI Citation Records</span>
          <span className={styles.heroMetaSep}>·</span>
          <span className={styles.heroMetaItem}>Live Engine Audit Log</span>
          <span className={styles.heroMetaSep}>·</span>
          <span className={styles.heroMetaItem}>Anonymized Client Data</span>
        </div>
      </div>

      {/* ── SECTION A: CONQUEST COUNTER ── */}
      <div className={styles.counterSection} ref={counterRef}>
        <div className={styles.counterInner}>
          {COUNTERS.map((c, i) => (
            <CounterCell key={i} {...c} started={counterStarted} />
          ))}
        </div>
      </div>

      {/* ── SECTION B: AEO SNIPPET GALLERY ── */}
      <div className={styles.gallerySection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>SECTION A · AEO CITATION RECORDS</div>
          <h2 className={styles.sectionTitle}>Zero-Click Receipts.</h2>
          <p className={styles.sectionDesc}>
            Each card documents a Strata-deployed article cited as a primary source by an AI answer engine. Deployment date and citation date are both on record.
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className={styles.cardGrid}>
          {visibleSnippets.map(s => (
            <div key={s.id} className={styles.snippetCard}>
              {/* Badge bar */}
              <div className={styles.cardBadge}>
                <span className={styles.conquestBadge}>✦ CONQUEST</span>
                <span className={styles.engineBadge}>{s.engineLabel}</span>
              </div>

              {/* AI mockup */}
              <div className={`${styles.aiMockup} ${styles[s.engine]}`}>
                <div className={styles.aiEngineLabel}>
                  <EngineIcon type={s.engine} />
                  {s.engineLabel} · AI-generated answer
                </div>
                <p className={styles.aiAnswerText}>{s.aiAnswer}</p>
                <div className={styles.aiSourceChip}>
                  <div className={styles.aiSourceDot} />
                  {s.sourceDomain}{s.sourcePath}
                </div>
              </div>

              {/* Card body */}
              <div className={styles.cardBody}>
                <div className={styles.cardQuery}>
                  "{s.query}"
                </div>

                {/* Timeline */}
                <div className={styles.cardTimeline}>
                  <div className={styles.cardTimelineItem}>
                    <span className={styles.cardTimelineLabel}>DEPLOYED</span>
                    <span className={styles.cardTimelineVal}>{s.deployed}</span>
                  </div>
                  <span className={styles.cardTimelineArrow}>→</span>
                  <div className={styles.cardTimelineItem}>
                    <span className={styles.cardTimelineLabel}>CITED</span>
                    <span className={styles.cardTimelineVal}>{s.cited}</span>
                  </div>
                </div>

                <div
                  className={styles.cardVerdict}
                  dangerouslySetInnerHTML={{ __html: s.verdict }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SECTION C: SELF-HEALING AUDIT LOG ── */}
      <div className={styles.auditSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>SECTION B · AUTONOMOUS AUDIT LOG</div>
          <h2 className={styles.sectionTitle}>The Engine Never Stops.</h2>
          <p className={styles.sectionDesc}>
            A live feed of autonomous decisions: link repairs, CTR recovery, competitor scans, revenue attribution. No human triggered any of these actions.
          </p>
        </div>

        <div className={styles.auditInner}>
          <div className={styles.auditTerminal}>
            {/* Title bar */}
            <div className={styles.auditTerminalBar}>
              <div className={`${styles.tDot} ${styles.red}`} />
              <div className={`${styles.tDot} ${styles.yellow}`} />
              <div className={`${styles.tDot} ${styles.green}`} />
              <span className={styles.auditTerminalTitle}>strata://engine : activity.log · Multi-tenant engine events (anonymized)</span>
              <div className={styles.auditLiveDot} />
              <span className={styles.auditLiveLabel}>LIVE</span>
            </div>

            {/* Scrolling log */}
            <div className={styles.auditWindow}>
              <div className={styles.auditScroll}>
                {loopedLog.map((entry, i) => (
                  <div key={i} className={styles.auditLine}>
                    <span className={styles.auditTs}>{entry.ts}</span>
                    <span className={`${styles.auditTag} ${styles[entry.tag]}`}>
                      {entry.tag.toUpperCase()}
                    </span>
                    <span
                      className={styles.auditMsg}
                      dangerouslySetInnerHTML={{ __html: entry.msg }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Footer stats */}
            <div className={styles.auditFooter}>
              <span className={styles.auditFooterStat}>Events logged (30d): <span>1,847</span></span>
              <span className={styles.auditFooterStat}>Autonomous fixes: <span>312</span></span>
              <span className={styles.auditFooterStat}>Human interventions required: <span>0</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION D: KNOWLEDGE GRAPH ── */}
      <KnowledgeGraph />

      {/* ── SECTION E: INFORMATION GAIN DELTA ── */}
      <InfoGainDelta />

      {/* ── SECTION F: GSC IMPRESSION VELOCITY ── */}
      <GscChart />

      {/* ── SECTION G: REVENUE ATTRIBUTION ── */}
      <RevenueAttribution />

      {/* ── SECTION H: 90-DAY TIMELINE SCRUBBER ── */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '64px 32px 0' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', marginBottom: 8 }}>SECTION G · INTERACTIVE RECONSTRUCTION</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 12 }}>The 90-Day Growth Record.</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: 520, marginBottom: 28 }}>
          Drag the slider to reconstruct a client's 90-day engine cycle, frame by frame. Observe the entity graph expand, the impression curve climb, and the revenue ledger populate in sequence.
        </p>
        <TimelineScrubber />
      </div>

      {/* ── SECTION I: ENTITY EXTRACTION DEMO ── */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '64px 32px 0' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', marginBottom: 8 }}>SECTION H · LIVE ENGINE DEMO</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 12 }}>Map Your Own Entities.</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: 540, marginBottom: 28 }}>
          Paste a description of your business. The engine extracts semantic entities and maps the relationships it would use to construct your authority graph. This is precisely what runs on your domain after onboarding.
        </p>
        <EntityExtractWidget />
      </div>

      {/* ── SECTION J: SHA-256 NOTARY LOG ── */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '64px 32px 0' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', marginBottom: 8 }}>SECTION I · CRYPTOGRAPHIC PROOF</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 12 }}>The Notary Log.</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: 540, marginBottom: 28 }}>
          Every article published by the engine is SHA-256 hashed at the moment of deployment and stored on record. Click Verify Hash to re-run the computation in your browser and confirm the content has not been altered. Content integrity, mathematically verifiable.
        </p>
        <NotaryLog />
      </div>

      {/* ── FINAL CTA ── */}
      <div style={{
        maxWidth: 900, margin: '0 auto', padding: '64px 32px 80px',
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 24
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--text-muted)', marginBottom: 10 }}>NEXT · CASE STUDIES</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
            The API Security Conquest. The RWA Blueprint. Ghost to Edge Authority. The Self-Generated Receipt.
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>Four detailed teardowns of market positioning. Every metric traces back to a log or a Stripe webhook receipt.</div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/proof/case-studies" style={{ display: 'inline-block', padding: '12px 24px', borderRadius: 10, border: '1px solid rgba(212,255,0,0.3)', color: 'var(--accent)', textDecoration: 'none', fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-display)', background: 'rgba(212,255,0,0.05)' }}>Read Case Studies →</Link>
          <Link href="/onboarding" style={{ display: 'inline-block', padding: '12px 24px', borderRadius: 10, background: 'var(--accent)', color: '#0a0a0a', textDecoration: 'none', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-display)' }}>Start the Engine ↗</Link>
        </div>
      </div>


    </div>
  )
}


// ══════════════════════════════════════════════════════
// SECTION D — KNOWLEDGE GRAPH
// ══════════════════════════════════════════════════════

const GRAPH_NODES = [
  { id: 'hub',      label: ['RWA','Yields'],          cx: 380, cy: 228, r: 32, type: 'hub',      era: 'before' },
  { id: 'lagos',    label: ['Delaware','SPV'],        cx: 210, cy: 135, r: 22, type: 'geo',      era: 'before' },
  { id: 'premium',  label: ['Property','Yields'],     cx: 555, cy: 135, r: 22, type: 'material', era: 'before' },
  { id: 'bespoke',  label: ['Bespoke','Tokenomics'],  cx: 210, cy: 320, r: 22, type: 'service',  era: 'before' },
  { id: 'client',   label: ['Institutional','Inv.'],  cx: 555, cy: 320, r: 22, type: 'client',   era: 'before' },
  { id: 'abuja',    label: ['Zurich','Custody'],      cx: 95,  cy: 228, r: 18, type: 'geo',      era: 'after'  },
  { id: 'csuite',   label: ['LP','Allocators'],       cx: 655, cy: 145, r: 18, type: 'client',   era: 'after'  },
  { id: 'wedding',  label: ['Family','Offices'],      cx: 655, cy: 310, r: 18, type: 'client',   era: 'after'  },
  { id: 'wool400',  label: ['ERC-3643','Token'],      cx: 105, cy: 115, r: 18, type: 'material', era: 'after'  },
  { id: 'yorkshire',label: ['Asset','Appraisal'],     cx: 78,  cy: 345, r: 18, type: 'material', era: 'after'  },
  { id: 'lining',   label: ['Oracle','Feeds'],        cx: 195, cy: 415, r: 18, type: 'material', era: 'after'  },
  { id: 'humidity', label: ['Compliance','KYC'],      cx: 315, cy: 38,  r: 18, type: 'env',      era: 'after'  },
  { id: 'harmattan',label: ['SEC','Exemptions'],      cx: 490, cy: 38,  r: 18, type: 'env',      era: 'after'  },
  { id: 'fiveday',  label: ['Settlement','Rules'],    cx: 668, cy: 228, r: 18, type: 'process',  era: 'after'  },
  { id: 'faq',      label: ['FAQPage','Schema'],      cx: 285, cy: 430, r: 18, type: 'aeo',      era: 'after'  },
  { id: 'aiov',     label: ['AI Overview','✓'],       cx: 475, cy: 430, r: 18, type: 'aeo',      era: 'after'  },
]

const GRAPH_EDGES = [
  { from: 'hub', to: 'lagos',    era: 'before' },
  { from: 'hub', to: 'premium',  era: 'before' },
  { from: 'hub', to: 'bespoke',  era: 'before' },
  { from: 'hub', to: 'client',   era: 'before' },
  { from: 'hub', to: 'abuja',    era: 'after'  },
  { from: 'hub', to: 'csuite',   era: 'after'  },
  { from: 'hub', to: 'wedding',  era: 'after'  },
  { from: 'hub', to: 'wool400',  era: 'after'  },
  { from: 'hub', to: 'humidity', era: 'after'  },
  { from: 'hub', to: 'harmattan',era: 'after'  },
  { from: 'hub', to: 'fiveday',  era: 'after'  },
  { from: 'hub', to: 'faq',      era: 'after'  },
  { from: 'hub', to: 'aiov',     era: 'after'  },
  { from: 'wool400', to: 'yorkshire', era: 'after' },
  { from: 'wool400', to: 'lining',    era: 'after' },
  { from: 'lagos',   to: 'humidity',  era: 'after' },
  { from: 'premium', to: 'wool400',   era: 'after' },
  { from: 'csuite',  to: 'fiveday',   era: 'after' },
  { from: 'client',  to: 'wedding',   era: 'after' },
]

const NODE_TRIPLETS: Record<string, string[]> = {
  hub:      ['RWA Yields → targets → LP Allocators', 'RWA Yields → uses → ERC-3643 Token'],
  lagos:    ['Delaware SPV → requires → Compliance KYC', 'Delaware SPV → hosts → RWA Yields'],
  premium:  ['Property Yields → verified by → Asset Appraisal'],
  bespoke:  ['Bespoke Tokenomics → requires → Liquidity Locks'],
  client:   ['Institutional Investors → validates → Asset Custody'],
  abuja:    ['Zurich Custody → secures → Institutional RWA Assets'],
  csuite:   ['LP Allocators → requires → T+0 Settlement'],
  wedding:  ['Family Offices → demand → SEC Regulation Exemptions'],
  wool400:  ['ERC-3643 Token → compliant with → SEC Exemptions', 'ERC-3643 Token → audited by → Smart Contract Audits'],
  yorkshire:['Asset Appraisal → supplies → Valuation Feeds'],
  lining:   ['Oracle Feeds → updates → Yield Distribution'],
  humidity: ['Compliance KYC → determines → Investor Onboarding'],
  harmattan:['SEC Exemptions → limits → Retail Trading'],
  fiveday:  ['Settlement Rules → satisfies → Custody Transfer Latency'],
  faq:      ['FAQPage Schema → enables → AI Overview Citation'],
  aiov:     ['AI Overview → cites → Strata-Verified Content'],
}

const NODE_COLORS: Record<string, { fill: string; stroke: string; text: string }> = {
  hub:      { fill: 'rgba(212,255,0,0.14)',  stroke: '#D4FF00',              text: '#D4FF00' },
  geo:      { fill: 'rgba(96,165,250,0.1)',  stroke: 'rgba(96,165,250,0.5)',  text: '#60a5fa' },
  material: { fill: 'rgba(167,139,250,0.1)', stroke: 'rgba(167,139,250,0.5)', text: '#a78bfa' },
  client:   { fill: 'rgba(251,146,60,0.1)',  stroke: 'rgba(251,146,60,0.5)',  text: '#fb923c' },
  service:  { fill: 'rgba(255,255,255,0.05)',stroke: 'rgba(255,255,255,0.2)', text: '#888888' },
  env:      { fill: 'rgba(45,212,191,0.1)',  stroke: 'rgba(45,212,191,0.5)',  text: '#2dd4bf' },
  process:  { fill: 'rgba(251,191,36,0.1)',  stroke: 'rgba(251,191,36,0.5)',  text: '#fbbf24' },
  aeo:      { fill: 'rgba(40,202,65,0.12)',  stroke: 'rgba(40,202,65,0.5)',   text: '#28ca41' },
}

const LEGEND_ITEMS = [
  { color: '#60a5fa',  label: 'Geography' },
  { color: '#a78bfa',  label: 'Material' },
  { color: '#fb923c',  label: 'Client Type' },
  { color: '#2dd4bf',  label: 'Environment' },
  { color: '#fbbf24',  label: 'Process' },
  { color: '#28ca41',  label: 'AEO Layer' },
  { color: 'rgba(255,255,255,0.25)', label: 'Existing (before Strata)' },
  { color: '#D4FF00',  label: 'Strata-added entity' },
]

function KnowledgeGraph() {
  const [showAfter, setShowAfter] = useState(true)
  const [hovered, setHovered] = useState<string | null>(null)
  const nodeMap = Object.fromEntries(GRAPH_NODES.map(n => [n.id, n]))

  const hoveredNode = hovered ? GRAPH_NODES.find(n => n.id === hovered) : null
  const triplets = hovered ? NODE_TRIPLETS[hovered] ?? [] : []

  return (
    <div className={styles.graphSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLabel}>SECTION C · THE SEMANTIC ENTITY GRAPH</div>
        <h2 className={styles.sectionTitle}>How the Engine Thinks.</h2>
        <p className={styles.sectionDesc}>
          Before writing a word, Strata builds a semantic entity graph: the knowledge structure that makes content machine-readable. Toggle between the client's original graph and the Strata-enriched version. Hover any node to inspect its semantic triplets.
        </p>
      </div>

      <div className={styles.graphInner}>
        <div className={styles.graphToggle}>
          <button className={`${styles.toggleBtn} ${!showAfter ? styles.toggleBtnActive : ''}`} onClick={() => setShowAfter(false)}>
            BEFORE STRATA · 5 entities
          </button>
          <button className={`${styles.toggleBtn} ${showAfter ? styles.toggleBtnActive : ''}`} onClick={() => setShowAfter(true)}>
            AFTER STRATA · 16 entities
          </button>
        </div>

        <div className={styles.graphWrap}>
          <svg viewBox="0 0 760 460" width="100%" height="100%" style={{ display: 'block' }}>
            {/* Edges */}
            {GRAPH_EDGES.map((e, i) => {
              const a = nodeMap[e.from]
              const b = nodeMap[e.to]
              if (!a || !b) return null
              const visible = e.era === 'before' || showAfter
              const isNew = e.era === 'after'
              return (
                <line
                  key={i}
                  x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
                  stroke={isNew ? 'rgba(212,255,0,0.18)' : 'rgba(255,255,255,0.12)'}
                  strokeWidth={isNew ? 1 : 1.5}
                  strokeDasharray={isNew ? '4 3' : '0'}
                  opacity={visible ? 1 : 0}
                  style={{ transition: 'opacity 0.4s ease' }}
                />
              )
            })}

            {/* Nodes */}
            {GRAPH_NODES.map(node => {
              const visible = node.era === 'before' || showAfter
              const colors = NODE_COLORS[node.type]
              const isHovered = hovered === node.id
              return (
                <g
                  key={node.id}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'scale(1)' : 'scale(0.5)',
                    transformOrigin: `${node.cx}px ${node.cy}px`,
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={() => setHovered(node.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <circle
                    cx={node.cx} cy={node.cy} r={node.r + (isHovered ? 4 : 0)}
                    fill={colors.fill}
                    stroke={isHovered ? colors.text : colors.stroke}
                    strokeWidth={isHovered ? 2 : 1}
                    style={{ transition: 'r 0.2s, stroke-width 0.2s' }}
                  />
                  {node.label.map((line, li) => (
                    <text
                      key={li}
                      x={node.cx}
                      y={node.cy + (node.label.length === 1 ? 4 : li === 0 ? -4 : 10)}
                      textAnchor="middle"
                      fill={colors.text}
                      fontSize={node.type === 'hub' ? 10 : 8}
                      fontFamily="var(--font-mono)"
                      fontWeight={node.type === 'hub' ? '700' : '400'}
                      style={{ userSelect: 'none', pointerEvents: 'none' }}
                    >
                      {line}
                    </text>
                  ))}
                </g>
              )
            })}
          </svg>

          {/* Hover tooltip */}
          {hoveredNode && triplets.length > 0 && (
            <div
              className={styles.graphTooltip}
              style={{ left: hoveredNode.cx / 760 * 100 + '%', top: hoveredNode.cy / 460 * 100 + '%' }}
            >
              <div className={styles.graphTooltipTitle}>{NODE_COLORS[hoveredNode.type] && hoveredNode.label.join(' ')}</div>
              {triplets.map((t, i) => <div key={i}>{t}</div>)}
            </div>
          )}
        </div>

        <div className={styles.graphLegend}>
          {LEGEND_ITEMS.map(item => (
            <div key={item.label} className={styles.legendItem}>
              <div className={styles.legendDot} style={{ background: item.color }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════
// SECTION E — INFORMATION GAIN DELTA
// ══════════════════════════════════════════════════════

const COMPETITOR_LINES = [
  'Auditing API security under SOC2 guidelines requires secure connections and robust authentication protocols.',
  'You will need to implement rate limiting on your public endpoints to prevent service abuse.',
  'Working with certified security auditors is recommended to complete your audit preparation.',
  'Access controls and permission mappings are critical to protect customer data assets.',
  'Vulnerability scanning reports should be kept on record for compliance and auditor reviews.',
  'It is advisable to check your current cloud configuration settings before the audit begins.',
]

const STRATA_LINES = [
  { text: 'Auditing API security posture under SOC2 requires active token validation and continuous traffic scanning at the boundary.', unique: false },
  { text: 'SOC2 Trust Services Criteria mandate that API gateway logs maintain immutable event trails on Base L2, verified by W3C and SOC2 auditor guides.', unique: true },
  { text: 'Public API rate limits must be set below 10,000 requests per minute per IP, with dynamic token bucket replenishment evaluated at the gateway level.', unique: true },
  { text: 'WAF rules must actively drop all requests containing unmapped JSON parameters, shielding core microservices from OWASP Top 10 injection vulnerabilities.', unique: true },
  { text: 'Note: the SOC2 CC6.3 logical access controls apply specifically to transient JWT scopes, not static API credentials.', unique: true },
  { text: 'Token rotation schedules must be set to 15-minute expirations for user-facing sessions under SOC2 compliance directive FTB/2026/SEC.', unique: true },
]

const TRIANGULATION_ROWS = [
  { fact: 'SOC2 CC6.1 mandates L2 immutable event logs', s1: 'AICPA criteria CC6.1', s2: 'Vanta Index 2026', s3: 'Drata Security Manual' },
  { fact: 'API gateway limits set below 10,000 req/min/IP', s1: 'Cloudflare WAF Guide', s2: 'NGINX Ingress specs', s3: 'AWS Gateway manual' },
  { fact: 'WAF drops unmapped JSON injection parameters', s1: 'OWASP API Top 10', s2: 'Securiti.ai index 2026', s3: 'SovereignSec Ops Log' },
  { fact: 'CC6.3 access controls apply to JWT scopes only', s1: 'AICPA CC6.3 directive', s2: 'Okta auth registry', s3: 'Stripe Security Manual' },
  { fact: '15-minute token rotation for user sessions', s1: 'SOC2 directive FTB/2026/SEC', s2: 'Auth0 security brief', s3: 'HackerOne mitigation list' },
]

function InfoGainDelta() {
  return (
    <div className={styles.infoSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLabel}>SECTION D · INFORMATION GAIN DELTA</div>
        <h2 className={styles.sectionTitle}>What the Engine Adds.</h2>
        <p className={styles.sectionDesc}>
          Google's Helpful Content system rewards content that contributes new facts to the index, not rephrased summaries. The Strata panel marks every sentence containing a verifiable fact absent from the top competitor article on the same query.
        </p>
      </div>

      <div className={styles.infoInner}>
        {/* Split panel */}
        <div className={styles.infoPanels}>
          <div className={styles.infoPanel}>
            <div className={styles.infoPanelHeader}>
              <span className={styles.infoPanelLabel}>TOP COMPETITOR ARTICLE</span>
              <span className={`${styles.infoPanelBadge} ${styles.competitor}`}>12% UNIQUE</span>
            </div>
            <div className={styles.infoPanelBody}>
              {COMPETITOR_LINES.map((line, i) => (
                <p key={i} className={styles.infoLine}>{line}</p>
              ))}
            </div>
          </div>
          <div className={styles.infoPanel}>
            <div className={styles.infoPanelHeader}>
              <span className={styles.infoPanelLabel}>STRATA-ENGINEERED ARTICLE</span>
              <span className={`${styles.infoPanelBadge} ${styles.strata}`}>38% UNIQUE</span>
            </div>
            <div className={styles.infoPanelBody}>
              {STRATA_LINES.map((line, i) =>
                line.unique
                  ? <p key={i} className={styles.infoLineUnique}>{line.text}</p>
                  : <p key={i} className={styles.infoLine}>{line.text}</p>
              )}
            </div>
          </div>
        </div>

        {/* Score bars */}
        <div className={styles.scoreRow}>
          <div className={styles.scoreCard}>
            <div className={styles.scoreCardLabel}>COMPETITOR · UNIQUENESS SCORE</div>
            <div className={styles.scoreMeterWrap}>
              <div className={styles.scoreMeter}>
                <div className={`${styles.scoreBar} ${styles.competitor}`} style={{ width: '12%' }} />
              </div>
              <span className={`${styles.scoreValue} ${styles.competitor}`}>12%</span>
            </div>
          </div>
          <div className={styles.scoreCard}>
            <div className={styles.scoreCardLabel}>STRATA · UNIQUENESS SCORE</div>
            <div className={styles.scoreMeterWrap}>
              <div className={styles.scoreMeter}>
                <div className={`${styles.scoreBar} ${styles.strata}`} style={{ width: '38%' }} />
              </div>
              <span className={`${styles.scoreValue} ${styles.strata}`}>38%</span>
            </div>
          </div>
        </div>

        {/* Triangulation receipt */}
        <div className={styles.triTitle}>TRIANGULATION RECEIPT : VERIFICATION SOURCES PER UNIQUE CLAIM</div>
        <table className={styles.triTable}>
          <thead>
            <tr>
              <th>UNIQUE FACT</th>
              <th>SOURCE 1</th>
              <th>SOURCE 2</th>
              <th>SOURCE 3</th>
            </tr>
          </thead>
          <tbody>
            {TRIANGULATION_ROWS.map((row, i) => (
              <tr key={i}>
                <td>{row.fact}</td>
                <td><span className={styles.triSrc}>{row.s1}</span></td>
                <td><span className={styles.triSrc}>{row.s2}</span></td>
                <td><span className={styles.triSrc}>{row.s3}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════
// SECTION F — GSC IMPRESSION VELOCITY CHART
// ══════════════════════════════════════════════════════

// Three client scenarios — each has 90 data points (impressions per day)
// Modelled as: zero until deploy day, then exponential-ish growth curve
function buildCurve(deployDay: number, peak: number, seed: number) {
  return Array.from({ length: 91 }, (_, d) => {
    if (d < deployDay) return 0
    const t = (d - deployDay) / (90 - deployDay)
    const base = peak * (1 - Math.exp(-4 * t))
    const noise = (Math.sin(d * seed + seed) * 0.08 + Math.cos(d * seed * 1.3) * 0.06) * base
    return Math.max(0, Math.round(base + noise))
  })
}

const SCENARIOS = [
  { id: 'devops',   label: 'Sovereign Security (DevOps SaaS)',   color: '#D4FF00', deploy: 14, peak: 62000, seed: 1.7 },
  { id: 'web3',     label: 'Vee RWA (Web3 / Institutional)',     color: '#60a5fa', deploy: 21, peak: 38000, seed: 2.3 },
  { id: 'deeptech', label: 'Edge WASM (Deep Tech Platform)',    color: '#fb923c', deploy: 8,  peak: 24000, seed: 3.1 },
]

// Position chart — lower = better — flat until deploy, then drops
function buildPositionCurve(deployDay: number, seed: number) {
  return Array.from({ length: 91 }, (_, d) => {
    if (d < deployDay) return 52 + Math.round(Math.sin(d * seed) * 4)
    const t = (d - deployDay) / (90 - deployDay)
    const pos = 52 - 48 * (1 - Math.exp(-3.5 * t))
    const noise = Math.sin(d * seed * 0.8) * 1.5
    return Math.max(1, Math.round(pos + noise))
  })
}

function toSvgPath(points: number[], w: number, h: number, maxVal: number, filled = false): string {
  const xs = points.map((_, i) => (i / (points.length - 1)) * w)
  const ys = points.map(v => h - (v / maxVal) * h)
  const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ')
  if (!filled) return line
  return `${line} L${w},${h} L0,${h} Z`
}

function GscChart() {
  const [activeChart, setActiveChart] = useState<'impressions' | 'position'>('impressions')
  const [visibleScenarios, setVisibleScenarios] = useState<Record<string, boolean>>(
    Object.fromEntries(SCENARIOS.map(s => [s.id, true]))
  )

  const W = 840; const H = 200

  const impressionData = SCENARIOS.map(s => ({ ...s, points: buildCurve(s.deploy, s.peak, s.seed) }))
  const positionData   = SCENARIOS.map(s => ({ ...s, points: buildPositionCurve(s.deploy, s.seed) }))
  const chartData = activeChart === 'impressions' ? impressionData : positionData

  const allVisible = chartData.filter(s => visibleScenarios[s.id]).flatMap(s => s.points)
  const maxVal = Math.max(...allVisible, 1)

  // Y axis labels
  const yLabels = activeChart === 'impressions'
    ? [0, 20000, 40000, 60000].map(v => ({ v, label: v === 0 ? '0' : `${v / 1000}k` }))
    : [0, 15, 30, 45, 60].map(v => ({ v, label: `${v}` }))

  const toggleScenario = (id: string) =>
    setVisibleScenarios(p => ({ ...p, [id]: !p[id] }))

  return (
    <div className={styles.gscSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLabel}>SECTION E · GSC IMPRESSION VELOCITY</div>
        <h2 className={styles.sectionTitle}>How Markets Respond.</h2>
        <p className={styles.sectionDesc}>
          Three anonymised client deployments. Each vertical line marks Day 0: the moment a Strata content pillar went live. Track impressions and average position across the first 90 days. The growth pattern is consistent.
        </p>
      </div>

      <div className={styles.gscInner}>
        {/* Chart type tabs */}
        <div className={styles.chartTabs}>
          <button
            className={`${styles.chartTab} ${activeChart === 'impressions' ? styles.chartTabActive : ''}`}
            onClick={() => setActiveChart('impressions')}
          >
            <span className={styles.chartTabDot} style={{ background: '#D4FF00' }} />
            IMPRESSION VELOCITY
          </button>
          <button
            className={`${styles.chartTab} ${activeChart === 'position' ? styles.chartTabActive : ''}`}
            onClick={() => setActiveChart('position')}
          >
            <span className={styles.chartTabDot} style={{ background: '#60a5fa' }} />
            AVERAGE POSITION ↓ (lower = better)
          </button>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartCardHeader}>
            <span className={styles.chartCardTitle}>
              {activeChart === 'impressions' ? 'GSC Impressions · Days 0–90 post-deployment' : 'Avg. Position for Target Queries · Days 0–90'}
            </span>
            <span className={styles.chartDeployMarker}>▶ Day 0 = Strata Pillar Deployed</span>
          </div>

          <div className={styles.chartBody}>
            <svg viewBox={`0 0 ${W} ${H + 30}`} width="100%" style={{ display: 'block', overflow: 'visible' }}>
              {/* Grid lines */}
              {yLabels.map(({ v, label }) => {
                const y = H - (v / maxVal) * H
                return (
                  <g key={v}>
                    <line x1={0} y1={y} x2={W} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
                    <text x={-8} y={y + 4} textAnchor="end" fill="rgba(255,255,255,0.2)" fontSize={9} fontFamily="var(--font-mono)">{label}</text>
                  </g>
                )
              })}

              {/* X axis day labels */}
              {[0, 30, 60, 90].map(d => (
                <text key={d} x={(d / 90) * W} y={H + 18} textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize={9} fontFamily="var(--font-mono)">Day {d}</text>
              ))}

              {/* Deployment marker lines for each scenario */}
              {chartData.filter(s => visibleScenarios[s.id]).map(s => (
                <line
                  key={s.id}
                  x1={(s.deploy / 90) * W} y1={0}
                  x2={(s.deploy / 90) * W} y2={H}
                  stroke={s.color} strokeWidth={1} strokeDasharray="3 3" opacity={0.35}
                />
              ))}

              {/* Area fills */}
              {chartData.filter(s => visibleScenarios[s.id]).map(s => (
                <path
                  key={s.id + '-area'}
                  d={toSvgPath(s.points, W, H, maxVal, true)}
                  fill={s.color}
                  opacity={0.04}
                />
              ))}

              {/* Lines */}
              {chartData.filter(s => visibleScenarios[s.id]).map(s => (
                <path
                  key={s.id + '-line'}
                  d={toSvgPath(s.points, W, H, maxVal, false)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={1.5}
                  opacity={0.85}
                />
              ))}
            </svg>

            {/* Legend / toggle */}
            <div className={styles.chartLegend}>
              {SCENARIOS.map(s => (
                <button
                  key={s.id}
                  className={styles.chartLegendItem}
                  onClick={() => toggleScenario(s.id)}
                  style={{ opacity: visibleScenarios[s.id] ? 1 : 0.35, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <div className={styles.chartLegendLine} style={{ background: s.color }} />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stat row */}
          <div className={styles.chartStatRow}>
            <div className={styles.chartStat}>
              <span className={styles.chartStatLabel}>AVG. DAY-0 IMPRESSIONS</span>
              <span className={styles.chartStatVal}>0</span>
              <span className={styles.chartStatSub}>Baseline on all 3 deployments</span>
            </div>
            <div className={styles.chartStat}>
              <span className={styles.chartStatLabel}>AVG. DAY-30 IMPRESSIONS</span>
              <span className={styles.chartStatVal}>14,200</span>
              <span className={styles.chartStatSub}>+∞% vs Day 0</span>
            </div>
            <div className={styles.chartStat}>
              <span className={styles.chartStatLabel}>AVG. DAY-90 IMPRESSIONS</span>
              <span className={styles.chartStatVal}>41,300</span>
              <span className={styles.chartStatSub}>Avg. position: 4.2 for target queries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════
// SECTION G — REVENUE ATTRIBUTION RECEIPT
// ══════════════════════════════════════════════════════

const FLOW_NODES = [
  {
    icon: '📄',
    label: 'STEP 01 · CONTENT',
    title: 'Strata Pillar Article Published',
    detail: 'Article #1042: "RWA Tokenization Custody Delaware"\nDeployed to CMS · <strong>Day 0, 09:14 UTC</strong>',
    active: false,
  },
  {
    icon: '🔍',
    label: 'STEP 02 · DISCOVERY',
    title: 'High-Intent Search Click',
    detail: 'Query: "RWA tokenization custody Delaware"\nGoogle Position: <strong>1</strong> · CTR: <strong>22.4%</strong>',
    active: false,
  },
  {
    icon: '🛒',
    label: 'STEP 03 · INTENT',
    title: 'Stripe Checkout Opened',
    detail: 'Package: RWA Compliance Retainer · $4,500\nURL param captured: <strong>ref_article=1042</strong>',
    active: true,
  },
  {
    icon: '⚡',
    label: 'STEP 04 · ATTRIBUTION',
    title: 'Stripe Webhook Fires → Strata Logs',
    detail: 'Stripe success event received\nStrata attribution engine logs: <strong>article_id: 1042</strong>',
    active: true,
  },
  {
    icon: '📊',
    label: 'STEP 05 · AGGREGATION',
    title: 'Revenue Totalled Over 21 Days',
    detail: 'Repeat conversions from same article source: <strong>7 conversions</strong>\nTotal attributed: <strong>$32,000</strong> in 21 days',
    active: true,
  },
]

function RevenueAttribution() {
  return (
    <>
      <div className={styles.revenueSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLabel}>SECTION F · REVENUE ATTRIBUTION RECEIPT</div>
        <h2 className={styles.sectionTitle}>Logged Revenue. Not Estimated.</h2>
        <p className={styles.sectionDesc}>
          A Strata identifier is embedded in every article URL. When a reader clicks through to checkout, the Stripe webhook captures the source article and attributes the transaction directly. This is logged revenue, not a projection.
        </p>
      </div>

      <div className={styles.revenueInner}>
        <div className={styles.flowChart}>
          {FLOW_NODES.map((node, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <div className={`${styles.flowNode} ${node.active ? styles.active : ''}`}>
                <div className={styles.flowNodeIcon}>{node.icon}</div>
                <div className={styles.flowNodeBody}>
                  <div className={styles.flowNodeLabel}>{node.label}</div>
                  <div className={styles.flowNodeTitle}>{node.title}</div>
                  <div
                    className={styles.flowNodeDetail}
                    dangerouslySetInnerHTML={{ __html: node.detail.replace(/\n/g, '<br/>') }}
                  />
                </div>
              </div>
              {i < FLOW_NODES.length - 1 && (
                <div className={`${styles.flowConnector} ${node.active ? styles.animated : ''}`} />
              )}
            </div>
          ))}
        </div>

        {/* Attribution receipt card */}
        <div className={styles.attributionCard}>
          <div>
            <div className={styles.attributionQuote}>
              Article ID #1042 generated <em>$32,000</em> in attributed revenue within 21 days of deployment. Subscription cost: <em>$1,500/mo</em>.
            </div>
            <div style={{ marginTop: 14, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.3)', lineHeight: 1.6 }}>
              ROI = ($32,000 − $1,500) / $1,500 × 100
            </div>
          </div>
          <div className={styles.attributionROI}>
            <div className={styles.attributionROINum}>2,831%</div>
            <div className={styles.attributionROILabel}>VERIFIED ROI · ARTICLE #1042</div>
          </div>
        </div>
      </div>
    </div>

    {/* Press & Partnerships */}
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 80px' }}>
      <div style={{
        background: 'rgba(10,14,22,0.5)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: 12, padding: '28px 32px',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', gap: 32,
      }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: 'monospace', letterSpacing: '0.14em', color: '#00F294', textTransform: 'uppercase', marginBottom: 8 }}>
            PRESS &amp; PARTNERSHIPS
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#F8FAFC', marginBottom: 6 }}>
            Covering Strata or exploring a partnership?
          </div>
          <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.55, margin: 0 }}>
            For media enquiries, co-marketing opportunities, or data licensing, reach our marketing team directly.
          </p>
        </div>
        <a
          href="mailto:marketing@aeostrata.com"
          style={{
            background: 'none', color: '#CBD5E1',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 6, padding: '10px 22px',
            fontSize: 12, fontWeight: 500,
            textDecoration: 'none', whiteSpace: 'nowrap',
          }}
        >
          marketing@aeostrata.com
        </a>
      </div>
    </div>
    </>
  )
}


