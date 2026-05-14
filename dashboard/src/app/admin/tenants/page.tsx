'use client'
import styles from '../admin.module.css'

export default function TenantsPage() {
  return (
    <div>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>Tenant Command & Control</div>
        <div className={styles.sectionSub}>PHASE 2 · COMING NEXT</div>
      </div>
      <div className={styles.card} style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 40, color: 'var(--accent)', marginBottom: 16 }}>⬡</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>
          Multi-tenant management panel — Phase 2 build
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 8 }}>
          Tenant health table · Vampire Trigger · Authority Scores · LLM switching
        </div>
      </div>
    </div>
  )
}
