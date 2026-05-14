'use client'
import styles from '../admin.module.css'

export default function InfraPage() {
  return (
    <div>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>Infrastructure & Security</div>
        <div className={styles.sectionSub}>PHASE 4 · COMING NEXT</div>
      </div>
      <div className={styles.card} style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 40, color: 'var(--warning)', marginBottom: 16 }}>⬟</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>
          GSC Token Status · Deployment Logs · Blockchain Anchors · Celery Workers
        </div>
      </div>
    </div>
  )
}
