'use client'
import styles from '../admin.module.css'

export default function GraphPage() {
  return (
    <div>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>Knowledge Graph Auditor</div>
        <div className={styles.sectionSub}>PHASE 3 · COMING NEXT</div>
      </div>
      <div className={styles.card} style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 40, color: 'var(--info)', marginBottom: 16 }}>⬢</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>
          Triplet Explorer · Hallucination Flags · Orphan Detector · Graph Viz
        </div>
      </div>
    </div>
  )
}
