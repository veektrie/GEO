'use client'
import styles from '../admin.module.css'

export default function RecruitmentPage() {
  return (
    <div>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>Recruitment & Onboarding</div>
        <div className={styles.sectionSub}>PHASE 5 · COMING NEXT</div>
      </div>
      <div className={styles.card} style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 40, color: 'var(--purple)', marginBottom: 16 }}>◉</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>
          Onboarding Submissions · Recruitment Pipeline · Application Kanban
        </div>
      </div>
    </div>
  )
}
