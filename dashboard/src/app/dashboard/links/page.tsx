'use client'
import styles from '../dashboard.module.css'

export default function LinksPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 800 }}>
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
  )
}
