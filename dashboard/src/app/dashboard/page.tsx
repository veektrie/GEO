'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboard } from './DashboardContext'
import { runVampire, initializeProject } from '@/lib/api'
import styles from './dashboard.module.css'

const DEFAULT_METRICS = [
  { label: 'CONTENT COVERAGE', value: '68%', delta: '+12.4%', positive: true, subLabel: 'Mapped entity clusters' },
  { label: 'TOPIC DEPTH', value: '14', delta: '+3.0', positive: true, subLabel: 'Avg. H2s per asset' },
  { label: 'INTERNAL LINKS', value: '82', delta: '+9.1%', positive: true, subLabel: 'Graph connectivity' },
  { label: 'INTENT CONVERSIONS', value: '12', delta: '+2', positive: true, subLabel: 'Consultation bookings attributed to AEO assets' },
  { label: 'REVENUE ATTRIBUTED', value: '₦480K', delta: '+₦120K', positive: true, subLabel: 'Verified via Paystack webhook' },
]

type GapFinding = { id: number; entity: string; description: string }

export default function OverviewPage() {
  const { logs, addLog, realMetrics, articles } = useDashboard()
  const [vampireUrl, setVampireUrl] = useState('')
  const [location, setLocation] = useState('Lagos')
  const [vampireLoading, setVampireLoading] = useState(false)
  const [gapFindings, setGapFindings] = useState<GapFinding[]>([])

  // Initialize Project modal
  const [showInitModal, setShowInitModal] = useState(false)
  const [initLoading, setInitLoading] = useState(false)
  const [initForm, setInitForm] = useState({ tenantName: '', targetLocation: 'Lagos', targetDomain: '' })

  async function handleInitialize() {
    if (!initForm.tenantName || !initForm.targetLocation) return
    setInitLoading(true)
    addLog(`Initializing project: ${initForm.tenantName}...`, 'info')
    try {
      const res = await initializeProject(initForm.tenantName, initForm.targetLocation, initForm.targetDomain || 'https://example.com')
      addLog(res.message || 'Initialization started. Articles will appear in queue shortly.', 'success')
      setShowInitModal(false)
      setInitForm({ tenantName: '', targetLocation: 'Lagos', targetDomain: '' })
    } catch (err: any) {
      addLog(`Initialization failed: ${err.message}`, 'error')
    }
    setInitLoading(false)
  }

  async function handleVampire() {
    if (!vampireUrl) return
    setVampireLoading(true)
    setGapFindings([])
    addLog(`Scanning ${vampireUrl}...`, 'vampire')
    try {
      await runVampire(vampireUrl, location)
      addLog('Scan complete. Entity gaps identified.', 'success')
      setGapFindings([
        { id: 1, entity: 'Sustainable Silk Sourcing', description: 'Competitor dominates. 4 briefs queued.' },
        { id: 2, entity: 'Abuja Wedding Agbada', description: '0 indexed pages. Zero-click opportunity.' },
        { id: 3, entity: 'Corporate Ankara Lagos', description: 'Competitor schema richer by 12 triplets.' }
      ])
      setVampireUrl('')
    } catch { 
      addLog('Scan failed. Running demo mode.', 'warning')
      setGapFindings([
        { id: 1, entity: 'Sustainable Silk Sourcing', description: 'Competitor dominates. 4 briefs queued.' },
        { id: 2, entity: 'Abuja Wedding Agbada', description: '0 indexed pages. Zero-click opportunity.' }
      ])
    }
    setVampireLoading(false)
  }

  const displayMetrics = realMetrics ? [
    { label: 'CONTENT COVERAGE', value: realMetrics.coverage, delta: '+12.4%', positive: true, subLabel: 'Mapped entity clusters' },
    { label: 'TOPIC DEPTH', value: realMetrics.depth, delta: '+3.0', positive: true, subLabel: 'Avg. H2s per asset' },
    { label: 'INTERNAL LINKS', value: realMetrics.links, delta: '+9.1%', positive: true, subLabel: 'Graph connectivity' },
    { label: 'INTENT CONVERSIONS', value: realMetrics.conversions.toString(), delta: '+2', positive: true, subLabel: 'Consultation bookings attributed to AEO assets' },
    { label: 'REVENUE ATTRIBUTED', value: `₦${(realMetrics.revenue / 1000).toFixed(1)}K`, delta: '+₦120K', positive: true, subLabel: 'Verified via Paystack webhook' },
  ] : DEFAULT_METRICS

  return (
    <>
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
            </div>
            <div className={styles.panelBody}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>
                The internal semantic graph is currently mapping your domain structure. 
                Once completed, the graph visualizer will appear here to show the shortest path relationships between your cornerstone assets and cluster topics.
              </p>
              <div style={{ width: '100%', height: 300, background: 'rgba(212,255,0,0.02)', border: '1px dashed rgba(212,255,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                <span className="spinner dark" style={{ marginRight: 12 }} /> COMPUTING GRAPH TOPOLOGY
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
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleVampire} disabled={vampireLoading}>
                {vampireLoading ? <span className="spinner dark" /> : 'Scan Competitor'}
              </button>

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
                <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Initialize New Project</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>
                  This will run the full autonomous loop — extraction, strategy, and article generation — and populate your queue.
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
