'use client'
import React from 'react'
import styles from '../admin.module.css'

export default function StatsCards({ applications }: { applications: any[] }) {
  const total = applications.length
  
  // Calculate how many passed the "new" stage
  const interviews = applications.filter(a => ['interview', 'offer', 'hired'].includes(a.status)).length
  const convRate = total > 0 ? Math.round((interviews / total) * 100) : 0
  
  // Mock time-to-hire based on hires
  const hires = applications.filter(a => a.status === 'hired').length
  const tth = hires > 0 ? '14 Days' : 'N/A'

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>TOTAL APPLICATIONS</div>
        <div style={{ fontSize: 32, fontFamily: 'var(--font-mono)' }}>{total}</div>
        <div style={{ fontSize: 11, color: 'var(--accent)' }}>This Month</div>
      </div>
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>INTERVIEW CONVERSION</div>
        <div style={{ fontSize: 32, fontFamily: 'var(--font-mono)' }}>{convRate}%</div>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>App → Interview Pipeline</div>
      </div>
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>AVG TIME-TO-HIRE</div>
        <div style={{ fontSize: 32, fontFamily: 'var(--font-mono)' }}>{tth}</div>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>From submit to offer</div>
      </div>
    </div>
  )
}
