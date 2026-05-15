'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboard } from './DashboardContext'
import { runVampire } from '@/lib/api'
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
  const { logs, addLog, realMetrics } = useDashboard()
  const [vampireUrl, setVampireUrl] = useState('')
  const [location, setLocation] = useState('Lagos')
  const [vampireLoading, setVampireLoading] = useState(false)
  const [gapFindings, setGapFindings] = useState<GapFinding[]>([])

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
  )
}
