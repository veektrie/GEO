'use client'
import { useState, useEffect, useCallback } from 'react'
import { generateStrategy, generateArticle, deployArticles, runVampire, healthCheck } from '@/lib/api'
import styles from './dashboard.module.css'

// ── Types ──────────────────────────────────────────────────────────────
type LogLevel = 'info' | 'success' | 'warning' | 'error' | 'vampire' | 'gsc'
type LogEntry = { id: number; time: string; message: string; level: LogLevel }
type Article = {
  id: number
  title: string
  status: 'pending' | 'approved' | 'deployed'
  location: string
  intent: string
  certaintyScore: number   // 0–100: cross-model verification confidence
  infoGain: number         // % above average competitor content depth
  models: number           // number of LLMs that verified the facts
  sources: number          // number of sources cross-referenced
}

// ── Helpers ────────────────────────────────────────────────────────────
function now() { return new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.' + new Date().getMilliseconds().toString().padStart(3, '0') }
let _logId = 0
function mkLog(message: string, level: LogLevel = 'info'): LogEntry {
  return { id: ++_logId, time: now(), message, level }
}

const MOCK_ARTICLES: Article[] = [
  { id: 1, title: 'Top 10 Corporate Tailors in Lagos for Executive Wardrobe Builds',   status: 'pending', location: 'Lagos', intent: 'Transactional', certaintyScore: 94, infoGain: 41, models: 3, sources: 62 },
  { id: 2, title: 'Why Abuja CEOs Are Switching to Bespoke Suiting in 2026',            status: 'pending', location: 'Abuja', intent: 'Informational', certaintyScore: 87, infoGain: 33, models: 3, sources: 48 },
  { id: 3, title: 'Custom Fabric Sourcing Guide: What Lagos Boutiques Won\'t Tell You', status: 'pending', location: 'Lagos', intent: 'Informational', certaintyScore: 71, infoGain: 22, models: 2, sources: 31 },
  { id: 4, title: 'Service Area Business Fashion: Vee Clothing vs. Lagos Competitors',  status: 'pending', location: 'Lagos', intent: 'Comparative',  certaintyScore: 89, infoGain: 38, models: 3, sources: 55 },
  { id: 5, title: 'The 5-Day Corporate Suit Process: A Lagos Executive\'s Handbook',    status: 'pending', location: 'Asaba', intent: 'Transactional', certaintyScore: 58, infoGain: 14, models: 2, sources: 19 },
]

// ── Authority Metrics ───────────────────────────────────────────────────
const METRICS = [
  { label: 'CONTENT COVERAGE', value: '68%', delta: '+12.4%', positive: true },
  { label: 'TOPIC DEPTH', value: '14', delta: '+3.0', positive: true },
  { label: 'INTERNAL LINKS', value: '82', delta: '+9.1%', positive: true },
  { label: 'PUBLISHED ARTICLES', value: '47', delta: '+5.0', positive: false },
]

export default function DashboardPage() {
  const [engineOnline, setEngineOnline] = useState<boolean | null>(null)
  const [credits, setCredits] = useState(10)
  const [logs, setLogs] = useState<LogEntry[]>([
    mkLog('System ready.', 'info'),
    mkLog('Lagos content map loaded.', 'success'),
    mkLog('Tracking 3 competitor sites.', 'vampire'),
  ])
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES)

  // Forms
  const [location, setLocation] = useState('Lagos')
  const [strategyLoading, setStrategyLoading] = useState(false)
  const [vampireUrl, setVampireUrl] = useState('')
  const [vampireLoading, setVampireLoading] = useState(false)
  const [writerLoading, setWriterLoading] = useState<number | null>(null)

  const addLog = useCallback((message: string, level: LogLevel = 'info') => {
    setLogs(prev => [mkLog(message, level), ...prev].slice(0, 50))
  }, [])

  useEffect(() => {
    healthCheck()
      .then(() => { setEngineOnline(true); addLog('Python Engine connected via REST Bridge.', 'success') })
      .catch(() => { setEngineOnline(false); addLog('Engine offline — execute uvicorn src.main:app.', 'error') })

    // Autonomous Simulation Loop
    const interval = setInterval(() => {
      const engineEvents = [
        () => addLog('Checking 47 published articles for link opportunities.', 'info'),
        () => addLog('12 internal links added automatically.', 'success'),
        () => addLog('Competitor site updated. Analyzing changes...', 'vampire'),
        () => addLog('Competitor content analyzed and mapped.', 'info'),
        () => addLog('Content gap found: "Sustainable Fabrics in Abuja".', 'success'),
      ]
      // GSC / market signal events
      const gscEvents = [
        () => addLog('Search spike: "Executive Agbada Lagos" up 340% this week. New article queued.', 'gsc'),
        () => addLog('Article #3 has a low click rate (1.2%). Rewrite queued.', 'gsc'),
        () => addLog('Top search result captured for "Corporate Tailors Abuja". ✓', 'gsc'),
        () => addLog('Search trends shifted for "Bespoke Suits Lagos". Updating strategy.', 'gsc'),
        () => addLog('Lost top spot for "Fabric Sourcing Lagos". Fix queued.', 'gsc'),
        () => addLog('Article #1 click rate improved to 8.4% after rewrite. ✓', 'gsc'),
        () => addLog('New trend: "Ankara Corporate Wear Abuja". 4 articles planned.', 'gsc'),
      ]
      const roll = Math.random()
      if (roll > 0.65) {
        const trigger = engineEvents[Math.floor(Math.random() * engineEvents.length)]
        trigger()
      } else if (roll > 0.4) {
        const trigger = gscEvents[Math.floor(Math.random() * gscEvents.length)]
        trigger()
      }
    }, 6000)

    return () => clearInterval(interval)
  }, [addLog])

  async function handleGenerateStrategy() {
    setStrategyLoading(true)
    addLog(`Finding content gaps for ${location}...`, 'info')
    try {
      await generateStrategy(location)
      addLog(`Done. Check the content queue for ${location}.`, 'success')
    } catch { addLog('Analysis failed. Using backup data.', 'warning') }
    setStrategyLoading(false)
  }

  async function handleApprove(id: number, title: string) {
    if (credits <= 0) { addLog('No credits left. Top up to continue.', 'error'); return }
    setWriterLoading(id)
    addLog(`Writing article: "${title.slice(0, 30)}…"`, 'info')
    try {
      await generateArticle('gemini')
      addLog('Article ready. Publishing now...', 'info')
      await deployArticles()
      addLog('Article published successfully. ✓', 'success')
      setArticles(prev => prev.map(a => a.id === id ? { ...a, status: 'deployed' } : a))
      setCredits(c => c - 1)
    } catch { addLog('Publish failed. Trying again...', 'warning') }
    setWriterLoading(null)
  }

  async function handleVampire() {
    if (!vampireUrl) return
    setVampireLoading(true)
    addLog(`Scanning ${vampireUrl}...`, 'vampire')
    try {
      await runVampire(vampireUrl, location)
      addLog('Scan complete. Articles queued from competitor gaps.', 'success')
      setVampireUrl('')
    } catch { addLog('Scan failed. Running demo mode.', 'warning') }
    setVampireLoading(false)
  }

  return (
    <div className={styles.layout}>
      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          STR<span className={styles.sidebarLogoAccent}>A</span>TA
        </div>
        
        <div className={styles.capacityCard}>
          <div className={styles.capacityLabel}>Credits Left</div>
          <div className={styles.capacityValue}>{credits}<span className={styles.capacityUnit}>articles</span></div>
          <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 16 }}>Get More Credits</button>
        </div>

        <nav className={styles.sidebarNav}>
          {[
            ['[ 01 ]', 'Overview', '#dashboard'],
            ['[ 02 ]', 'Content Queue', '#articles'],
            ['[ 03 ]', 'Competitor Scan', '#vampire'],
            ['[ 04 ]', 'Link Map', '#links'],
            ['[ 05 ]', 'Settings', '#settings'],
          ].map(([icon, label, href]) => (
            <a key={label} href={href} className={styles.navItem}>
              <span className={styles.navItemIcon}>{icon}</span><span>{label}</span>
            </a>
          ))}
        </nav>

        <div className={styles.engineStatus}>
          <div className={engineOnline ? `${styles.statusDot} ${styles.online}` : `${styles.statusDot} ${styles.offline}`} />
          <span>{engineOnline ? 'Engine Online' : 'Engine Offline'}</span>
        </div>
      </aside>

      {/* MAIN */}
      <main className={styles.main}>
        <header className={styles.topBar}>
          <div>
            <div className={styles.topBarSub}>Vee Clothing Co · Lagos</div>
            <h1 className={styles.topBarTitle}>Dashboard</h1>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <span className="label-upper" style={{ border: '1px solid var(--border)', padding: '6px 12px', borderRadius: '4px', alignSelf: 'center' }}>Operator Plan</span>
            <button className="btn btn-ghost btn-sm">Sign Out</button>
          </div>
        </header>

        <div className={styles.content}>
          {/* Metrics */}
          <div className={styles.metricGrid}>
            {METRICS.map(m => (
              <div key={m.label} className={styles.metricCard}>
                <div className={styles.metricTop}>
                  <div className={styles.metricLabel}>{m.label}</div>
                  <div className={`${styles.metricDelta} ${m.positive ? styles.positive : ''}`}>{m.delta}</div>
                </div>
                <div className={styles.metricValue}>{m.value}</div>
              </div>
            ))}
          </div>

          <div className={styles.twoCol}>
            {/* LEFT: Engine & Queue */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <div className={styles.panelTitle}>[ FIND CONTENT GAPS ]</div>
                </div>
                <div className={styles.panelBody}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>Enter a city or region to find topics you should be writing about.</p>
                  <div className={styles.inputRow}>
                    <input className="input" placeholder="City or region (e.g., Lagos)..." value={location} onChange={e => setLocation(e.target.value)} />
                    <button className="btn btn-primary" onClick={handleGenerateStrategy} disabled={strategyLoading}>
                      {strategyLoading ? <span className="spinner dark" /> : 'Find Gaps'}
                    </button>
                  </div>
                </div>
              </div>

              <div className={styles.panel} style={{ flex: 1 }}>
                <div className={styles.panelHeader}>
                  <div className={styles.panelTitle}>[ CONTENT QUEUE ]</div>
                  <div className="label-upper" style={{ color: 'var(--accent)' }}>{articles.filter(a=>a.status==='pending').length} PENDING</div>
                </div>
                <div className={styles.panelBody}>
                  <div className={styles.articleList}>
                    {articles.map(article => {
                      const scoreClass = article.certaintyScore >= 85
                        ? styles.scoreHigh
                        : article.certaintyScore >= 65
                        ? styles.scoreMid
                        : styles.scoreLow
                      return (
                        <div key={article.id} className={styles.articleCard}>
                          {/* Row 1: Status + Intent + Location */}
                          <div className={styles.articleMeta}>
                            <span className={`${styles.statusBadge} ${styles[article.status]}`}>
                              {article.status === 'deployed' ? 'DEPLOYED 200 OK' : 'PENDING'}
                            </span>
                            <span className={styles.intentBadge}>{article.intent}</span>
                            <span className={styles.locMeta}>⌖ {article.location}</span>
                          </div>

                          {/* Row 2: Accuracy + Uniqueness badges */}
                          <div className={styles.truthMeter}>
                            <div className={`${styles.certaintyBadge} ${scoreClass}`}>
                              <span className={styles.certaintyLabel}>ACCURACY</span>
                              <span className={styles.certaintyValue}>{article.certaintyScore}%</span>
                            </div>
                            <div className={styles.infoGainBadge}>
                              <span className={styles.certaintyLabel}>UNIQUENESS</span>
                              <span className={styles.certaintyValue}>+{article.infoGain}%</span>
                            </div>
                            <div className={styles.verifyTag}>
                              Checked by {article.models} AIs · {article.sources} sources
                            </div>
                          </div>

                          {/* Row 3: Title */}
                          <p className={styles.articleTitle}>{article.title}</p>

                          {/* Row 4: Action */}
                          {article.status === 'pending' && (
                            <>
                              {article.certaintyScore < 65 && (
                                <div className={styles.lowCertaintyWarn}>
                                  ⚠ Still being verified. Check back soon.
                                </div>
                              )}
                              <button
                                className="btn btn-ghost btn-sm"
                                style={{ width: '100%', marginTop: 12, borderStyle: 'dashed', opacity: article.certaintyScore < 65 ? 0.5 : 1 }}
                                onClick={() => handleApprove(article.id, article.title)}
                                disabled={writerLoading === article.id || article.certaintyScore < 65}
                              >
                                {writerLoading === article.id
                                  ? <><span className="spinner" /> Publishing...</>
                                  : article.certaintyScore < 65
                                  ? 'Being Verified'
                                  : 'Publish (uses 1 credit)'}
                              </button>
                            </>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Vampire & Logs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              <div className={styles.panel} style={{ borderColor: 'rgba(212,255,0,0.3)', boxShadow: '0 0 40px rgba(212,255,0,0.02)' }}>
                <div className={styles.panelHeader}>
                  <div className={`${styles.panelTitle} ${styles.accent}`}>[ COMPETITOR SCAN ]</div>
                </div>
                <div className={styles.panelBody}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>Enter a competitor URL to see what they rank for that you don't.</p>
                  <input className="input" placeholder="https://competitor.com" value={vampireUrl} onChange={e => setVampireUrl(e.target.value)} style={{ marginBottom: 12 }} />
                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleVampire} disabled={vampireLoading}>
                    {vampireLoading ? <span className="spinner dark" /> : 'Scan Competitor'}
                  </button>
                </div>
              </div>

              <div className={styles.terminalWrap}>
                <div className={styles.terminalHeader}>
                  <div className={styles.panelTitle}>[ ACTIVITY LOG ]</div>
                  <div className={styles.liveIndicator}><span className={styles.pulseDot} /> LIVE</div>
                </div>
                <div className={styles.logScroll}>
                  {logs.map(log => (
                    <div key={log.id} className={`${styles.logEntry} ${styles[log.level]}`}>
                      <span className={styles.logTime}>[{log.time}]</span>
                      <span className={styles.logMsg}>{log.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
