'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboard } from './DashboardContext'
import { runVampire, initializeProject } from '@/lib/api'
import { supabase } from '@/lib/supabaseClient'
import EntityGraphCanvas from '@/components/EntityGraphCanvas'
import styles from './dashboard.module.css'

const DEFAULT_METRICS = [
  { label: 'CONTENT COVERAGE', value: '—', delta: 'Loading...', positive: false, subLabel: 'Mapped entity clusters' },
  { label: 'TOPIC DEPTH', value: '—', delta: 'Loading...', positive: false, subLabel: 'Avg. H2s per asset' },
  { label: 'INTERNAL LINKS', value: '—', delta: 'Loading...', positive: false, subLabel: 'Graph connectivity' },
  { label: 'INTENT CONVERSIONS', value: '—', delta: 'Loading...', positive: false, subLabel: 'Consultation bookings attributed to AEO assets' },
  { label: 'REVENUE ATTRIBUTED', value: '—', delta: 'Loading...', positive: false, subLabel: 'Verified via Paystack webhook' },
]

type GapFinding = { id: number; entity: string; description: string }

export default function OverviewPage() {
  const { logs, addLog, realMetrics, articles, graphStats, graphHealth, backendStatus } = useDashboard()
  const [vampireUrl, setVampireUrl] = useState('')
  const [location, setLocation] = useState('')
  const [vampireLoading, setVampireLoading] = useState(false)
  const [gapFindings, setGapFindings] = useState<GapFinding[]>([])
  const [vampireError, setVampireError] = useState('')
  const [offlineDismissed, setOfflineDismissed] = useState(false)

  // Autofill location (Vampire panel) + initForm (Modal) from latest project
  useEffect(() => {
    supabase
      .from('projects')
      .select('name, target_location, site_url')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
      .then(({ data }) => {
        if (!data) return
        setLatestProject(data)
        if (data.target_location && data.target_location !== 'Global') {
          setLocation(data.target_location)
        }
        setInitForm({
          tenantName: data.name || '',
          targetLocation: data.target_location !== 'Global' ? (data.target_location || '') : '',
          targetDomain: data.site_url || ''
        })
      })
  }, [])

  // Initialize Project modal
  const [showInitModal, setShowInitModal] = useState(false)
  const [initLoading, setInitLoading] = useState(false)
  const [latestProject, setLatestProject] = useState<{ name: string; target_location: string; site_url: string } | null>(null)
  const [initForm, setInitForm] = useState({ tenantName: '', targetLocation: '', targetDomain: '' })

  async function handleInitialize() {
    if (!initForm.tenantName || !initForm.targetLocation) return
    setInitLoading(true)
    addLog(`Initializing project: ${initForm.tenantName}...`, 'info')
    try {
      const res = await initializeProject(initForm.tenantName, initForm.targetLocation, initForm.targetDomain || 'https://example.com')
      addLog(res.message || 'Initialization started. Articles will appear in queue shortly.', 'success')
      setShowInitModal(false)
      // Restore defaults from latest project (not blank)
      setInitForm({
        tenantName: latestProject?.name || '',
        targetLocation: latestProject?.target_location !== 'Global' ? (latestProject?.target_location || '') : '',
        targetDomain: latestProject?.site_url || ''
      })
    } catch (err: any) {
      addLog(`Initialization failed: ${err.message}`, 'error')
    }
    setInitLoading(false)
  }

  async function handleVampire() {
    if (!vampireUrl) return
    setVampireLoading(true)
    setGapFindings([])
    setVampireError('')
    addLog(`Scanning ${vampireUrl}...`, 'vampire')
    try {
      const res = await runVampire(vampireUrl, location)
      if (res.status === 'success' && res.gaps?.length > 0) {
        addLog(res.message || 'Scan complete. Entity gaps identified.', 'success')
        setGapFindings(res.gaps)
        setVampireUrl('')
      } else if (res.status === 'error') {
        setVampireError(res.message || 'Scan failed. Check that the target URL is reachable.')
        addLog(res.message || 'Vampire scan failed.', 'error')
      } else {
        // Accepted/async — show placeholder while briefs generate in background
        addLog('Analysis queued. Entity gaps will populate shortly.', 'info')
        setGapFindings([
          { id: 1, entity: 'Analysis Running...', description: 'The engine is processing. Check the Activity Log for live updates.' }
        ])
        setVampireUrl('')
      }
    } catch (err: any) {
      const isNetworkError = err?.message?.toLowerCase().includes('network')
      if (isNetworkError) {
        addLog('Engine offline. Running demo mode.', 'warning')
        setVampireError('')
        setGapFindings([
          { id: 1, entity: 'Sustainable Silk Sourcing', description: 'Competitor dominates. 4 briefs queued.' },
          { id: 2, entity: 'Abuja Wedding Agbada', description: '0 indexed pages. Zero-click opportunity.' }
        ])
      } else {
        setVampireError(err?.message || 'Scan failed. Check that the target URL is reachable.')
        addLog(`Scan error: ${err?.message || 'Unknown error'}`, 'error')
      }
    }
    setVampireLoading(false)
  }

  const displayMetrics = realMetrics ? [
    { label: 'CONTENT COVERAGE', value: realMetrics.coverage, delta: realMetrics.coverageDelta, positive: realMetrics.coveragePositive, subLabel: 'Mapped entity clusters' },
    { label: 'TOPIC DEPTH', value: realMetrics.depth, delta: realMetrics.depthDelta, positive: realMetrics.depthPositive, subLabel: 'Avg. H2s per asset' },
    { label: 'INTERNAL LINKS', value: realMetrics.links, delta: realMetrics.linksDelta, positive: realMetrics.linksPositive, subLabel: 'Graph connectivity' },
    { label: 'INTENT CONVERSIONS', value: realMetrics.conversions.toString(), delta: realMetrics.conversionsDelta, positive: realMetrics.conversions > 0, subLabel: 'Consultation bookings attributed to AEO assets' },
    { label: 'REVENUE ATTRIBUTED', value: realMetrics.revenue > 0 ? `₦${(realMetrics.revenue / 1000).toFixed(1)}K` : '₦0', delta: realMetrics.revenueDelta, positive: realMetrics.revenue > 0, subLabel: 'Verified via Paystack webhook' },
  ] : DEFAULT_METRICS

  return (
    <>
    {/* Engine Offline Banner */}
    {backendStatus === 'offline' && !offlineDismissed && (
      <div style={{
        background: 'rgba(245,158,11,0.08)',
        border: '1px solid rgba(245,158,11,0.3)',
        borderRadius: 8,
        padding: '10px 16px',
        marginBottom: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#F59E0B', fontSize: 14 }}>⚠</span>
          <span style={{ fontSize: 12, color: '#F59E0B', fontFamily: 'var(--font-mono)' }}>
            ENGINE OFFLINE — Backend unreachable. Some features will run in demo mode. Check your Render deployment.
          </span>
        </div>
        <button
          onClick={() => setOfflineDismissed(true)}
          style={{ background: 'none', border: 'none', color: 'rgba(245,158,11,0.6)', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}
          aria-label="Dismiss"
        >✕</button>
      </div>
    )}
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      {/* Metrics */}
      <div className={styles.metricGrid}>
        {displayMetrics.map(m => (
          <div key={m.label} className={styles.metricCard} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className={styles.metricTop}>
                <div className={styles.metricLabel}>{m.label}</div>
                <div className={`${styles.metricDelta} ${m.positive ? styles.positive : ''}`}>{m.delta}</div>
              </div>
              <div className={styles.metricValue}>{m.value}</div>
            </div>
            {m.subLabel && <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 12, fontFamily: 'var(--font-mono)' }}>{m.subLabel}</div>}
          </div>
        ))}
      </div>

      <div className={styles.twoCol}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>[ SYSTEM OVERVIEW ]</div>
            </div>
            <div className={styles.panelBody}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>
                The Strata Engine is actively monitoring your connected properties. All systems are operating within normal parameters. 
                Use the sidebar to manage specific modules like the Content Queue or Settings.
              </p>
              <button
                id="init-project-btn"
                className="btn btn-primary"
                style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
                onClick={() => setShowInitModal(true)}
              >
                + Initialize New Project
              </button>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>[ TONE MIX ANALYTICS ]</div>
            </div>
            <div className={styles.panelBody}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
                Distribution of content tones across the active project's queued and published assets.
              </p>
              {(() => {
                const tones: Record<string, number> = {};
                articles.forEach(a => {
                  const t = (a as any).tone || 'informational';
                  tones[t] = (tones[t] || 0) + 1;
                });
                const total = Math.max(1, articles.length);
                const sorted = Object.entries(tones).sort((a, b) => b[1] - a[1]);
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {sorted.map(([t, count]) => {
                      const pct = Math.round((count / total) * 100);
                      return (
                        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 140, fontSize: 12, color: 'var(--text-primary)', textTransform: 'uppercase' }}>{t.replace('_', ' ')}</div>
                          <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${pct}%`, background: 'var(--accent)', transition: 'width 0.5s ease-out' }} />
                          </div>
                          <div style={{ width: 40, fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right' }}>{pct}%</div>
                        </div>
                      )
                    })}
                    {sorted.length === 0 && <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>No articles found.</div>}
                  </div>
                )
              })()}
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>[ LINK MAP ]</div>
              {graphStats?.tenantStatus === 'ready' && (
                <div style={{ fontSize: 10, color: 'var(--accent)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}>ARMED</div>
              )}
            </div>
            <div className={styles.panelBody}>

              {/* STATE 1: No tenant yet — fresh account */}
              {(!graphStats || graphStats.tenantStatus === 'none') && (
                <>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
                    Connect your first site to begin building your semantic authority graph.
                  </p>
                  <div style={{ width: '100%', height: 260, background: 'rgba(212,255,0,0.02)', border: '1px dashed rgba(212,255,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    AWAITING FIRST EXTRACTION
                  </div>
                </>
              )}

              {/* STATE 2: Extracting — show pulsing progress indicator */}
              {graphStats?.tenantStatus === 'extracting' && (
                <>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
                    The Extraction Agent is mapping your domain structure. This takes approximately 60 seconds.
                  </p>
                  <div style={{ width: '100%', height: 260, background: 'rgba(212,255,0,0.02)', border: '1px dashed rgba(212,255,0,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    <span className="spinner dark" style={{ width: 24, height: 24 }} />
                    COMPUTING GRAPH TOPOLOGY
                    <span style={{ fontSize: 10, color: 'rgba(212,255,0,0.4)' }}>WATCH ACTIVITY LOG FOR LIVE UPDATES</span>
                  </div>
                </>
              )}

              {/* STATE 3: Ready — show live graph stats */}
              {graphStats?.tenantStatus === 'ready' && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                    <div style={{ background: 'rgba(212,255,0,0.04)', border: '1px solid rgba(212,255,0,0.12)', borderRadius: 8, padding: '16px 20px' }}>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>ENTITY NODES</div>
                      <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }}>{graphStats.entities}</div>
                    </div>
                    <div style={{ background: 'rgba(212,255,0,0.04)', border: '1px solid rgba(212,255,0,0.12)', borderRadius: 8, padding: '16px 20px' }}>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>GRAPH EDGES</div>
                      <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }}>{graphStats.relationships}</div>
                    </div>
                  </div>
                  {graphStats.topEntities.length > 0 && (
                    <>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: 10, letterSpacing: '0.08em' }}>TOP ENTITY CLUSTERS</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {graphStats.topEntities.map((e, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
                            <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>{e}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  <EntityGraphCanvas entities={graphStats.topEntities} />
                </>
              )}

              {/* STATE 4: Failed — show recovery CTA */}
              {graphStats?.tenantStatus === 'failed' && (
                <>
                  <p style={{ color: '#ff6b6b', fontSize: 13, marginBottom: 16 }}>
                    ❌ Knowledge Graph extraction failed. Your graph is empty.
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 12, marginBottom: 20 }}>
                    This is usually caused by a site crawl timeout or an invalid URL. Re-run the extraction from the Connect page.
                  </p>
                  <a href="/dashboard/connect" className="btn btn-ghost" style={{ display: 'inline-flex' }}>Go to Connect →</a>
                </>
              )}

            </div>
          </div>
          
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>[ GRAPH HEALTH ]</div>
            </div>
            <div className={styles.panelBody}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
                Real-time freshness score of your localized knowledge graph triplets.
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1, background: 'rgba(212,255,0,0.04)', border: '1px solid rgba(212,255,0,0.12)', borderRadius: 8, padding: '16px 20px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>FRESHNESS PCT</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }}>
                    {graphHealth?.freshness_pct ?? 0}%
                  </div>
                </div>
                <div style={{ flex: 1, background: 'rgba(212,255,0,0.04)', border: '1px solid rgba(212,255,0,0.12)', borderRadius: 8, padding: '16px 20px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>FRESH TRIPLETS</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }}>
                    {graphHealth?.fresh_triplets ?? 0}
                  </div>
                </div>
                <div style={{ flex: 1, background: 'rgba(212,255,0,0.04)', border: '1px solid rgba(212,255,0,0.12)', borderRadius: 8, padding: '16px 20px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>TOTAL TRIPLETS</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }}>
                    {graphHealth?.total_triplets ?? 0}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div className={styles.panel} style={{ borderColor: 'rgba(212,255,0,0.3)', boxShadow: '0 0 40px rgba(212,255,0,0.02)' }}>
            <div className={styles.panelHeader}>
              <div className={`${styles.panelTitle} ${styles.accent}`}>[ COMPETITOR SCAN ]</div>
            </div>
            <div className={styles.panelBody}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
                Enter a competitor URL to see what they rank for that you don't. The Vampire Engine will extract their entities and cross-reference them against your domain.
              </p>
              <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                <input className="input" style={{ flex: 1 }} placeholder="Target region (e.g., Lagos)" value={location} onChange={e => setLocation(e.target.value)} />
                <input className="input" style={{ flex: 2 }} placeholder="https://competitor.com" value={vampireUrl} onChange={e => setVampireUrl(e.target.value)} />
              </div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleVampire} disabled={vampireLoading || !vampireUrl}>
                {vampireLoading ? <><span className="spinner dark" style={{ marginRight: 8 }} /> Extracting Gaps...</> : 'Scan Competitor'}
              </button>

              {vampireError && (
                <p style={{ marginTop: 10, fontSize: 12, color: '#ff6b6b', fontFamily: 'var(--font-mono)' }}>
                  ✕ {vampireError}
                </p>
              )}

              <AnimatePresence>
                {gapFindings.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    exit={{ opacity: 0, height: 0 }}
                    className={styles.gapPanel}
                  >
                    <div className={styles.gapHeader}>[ ENTITY GAPS IDENTIFIED ]</div>
                    <motion.div 
                      className={styles.gapList}
                      variants={{
                        show: { transition: { staggerChildren: 0.1 } }
                      }}
                      initial="hidden"
                      animate="show"
                    >
                      {gapFindings.map(gap => (
                        <motion.div 
                          key={gap.id} 
                          className={styles.gapItem}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            show: { opacity: 1, x: 0 }
                          }}
                        >
                          <div className={styles.gapItemText}>
                            <span className={styles.gapEntity}>▸ "{gap.entity}"</span> : {gap.description}
                          </div>
                          <button className="btn btn-ghost btn-sm" onClick={() => {
                            addLog(`Brief queued for ${gap.entity}`, 'success')
                            setGapFindings(prev => prev.filter(g => g.id !== gap.id))
                          }}>Auto-Queue Brief</button>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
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

      {/* Initialize Project Modal */}
      <AnimatePresence>
        {showInitModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setShowInitModal(false) }}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1000, backdropFilter: 'blur(4px)'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 12, padding: 40, width: '100%', maxWidth: 520,
                boxShadow: '0 0 80px rgba(212,255,0,0.06)'
              }}
            >
              <div style={{ marginBottom: 28 }}>
                <div className="label-upper" style={{ color: 'var(--accent)', marginBottom: 8, fontSize: 11 }}>STRATA ENGINE</div>
                <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  {latestProject ? `Re-Initialize ${latestProject.name}` : 'Initialize New Project'}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>
                  {latestProject
                    ? 'This will re-run the full autonomous loop for this project — extraction, strategy, and article generation.'
                    : 'This will run the full autonomous loop — extraction, strategy, and article generation — and populate your queue.'
                  }
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 6, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Client / Tenant Name *</label>
                  <input
                    id="init-tenant-name"
                    className="input"
                    style={{ width: '100%' }}
                    placeholder="e.g. Vee Clothing"
                    value={initForm.tenantName}
                    onChange={e => setInitForm(f => ({ ...f, tenantName: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 6, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Target Location *</label>
                  <input
                    id="init-target-location"
                    className="input"
                    style={{ width: '100%' }}
                    placeholder="e.g. Lagos"
                    value={initForm.targetLocation}
                    onChange={e => setInitForm(f => ({ ...f, targetLocation: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 6, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Target Domain (optional)</label>
                  <input
                    id="init-target-domain"
                    className="input"
                    style={{ width: '100%' }}
                    placeholder="https://veeclothing.com"
                    value={initForm.targetDomain}
                    onChange={e => setInitForm(f => ({ ...f, targetDomain: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                <button
                  className="btn btn-ghost"
                  style={{ flex: 1 }}
                  onClick={() => setShowInitModal(false)}
                  disabled={initLoading}
                >
                  Cancel
                </button>
                <button
                  id="init-submit-btn"
                  className="btn btn-primary"
                  style={{ flex: 2, justifyContent: 'center' }}
                  onClick={handleInitialize}
                  disabled={initLoading || !initForm.tenantName || !initForm.targetLocation}
                >
                  {initLoading ? <><span className="spinner dark" style={{ marginRight: 8 }} /> Initializing...</> : 'Run Initialization Loop'}
                </button>
              </div>

              {initLoading && (
                <p style={{ marginTop: 16, fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
                  Watch the Activity Log for live progress. This takes ~60 seconds.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
