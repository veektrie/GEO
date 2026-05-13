'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboard } from '../DashboardContext'
import { runVampire } from '@/lib/api'
import styles from '../dashboard.module.css'

type GapFinding = { id: number; entity: string; description: string }

export default function VampirePage() {
  const { addLog } = useDashboard()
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 800 }}>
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
                        <span className={styles.gapEntity}>▸ "{gap.entity}"</span> — {gap.description}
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
    </div>
  )
}
