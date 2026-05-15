'use client'
import React from 'react'
import styles from '../admin.module.css'

export default function WorkerHealth({ workers }: { workers: any[] }) {
  if (!workers || workers.length === 0) {
    return <div className={styles.emptyState}>No workers found.</div>
  }

  return (
    <div className={styles.cardGrid}>
      {workers.map((w: any) => {
        const isOnline = w.status === 'online'
        return (
          <div key={w.id} className={styles.card} style={{ borderColor: isOnline ? 'rgba(0, 255, 148, 0.2)' : 'rgba(239, 68, 68, 0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: isOnline ? 'var(--text-primary)' : 'var(--danger)' }}>
                {w.id}
              </div>
              <div className={styles.liveDot} style={{ background: isOnline ? 'var(--accent)' : 'var(--danger)', boxShadow: isOnline ? '0 0 8px var(--accent)' : 'none', animation: isOnline ? undefined : 'none' }} />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
              <span style={{ color: 'var(--text-muted)' }}>Active Tasks:</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{w.tasks_active}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
              <span style={{ color: 'var(--text-muted)' }}>Completed:</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{w.tasks_completed}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--text-muted)' }}>{isOnline ? 'Uptime:' : 'Last Seen:'}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: isOnline ? 'var(--accent)' : 'var(--text-secondary)' }}>
                {isOnline ? w.uptime : new Date(w.last_seen).toLocaleString()}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
