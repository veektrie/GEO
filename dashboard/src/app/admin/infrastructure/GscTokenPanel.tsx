'use client'
import React from 'react'
import styles from '../admin.module.css'

export default function GscTokenPanel({ tokens }: { tokens: any[] }) {
  if (!tokens || tokens.length === 0) {
    return <div className={styles.emptyState}>No GSC tokens configured.</div>
  }

  return (
    <div className={styles.cardGrid}>
      {tokens.map((t: any) => {
        const isExpired = t.status === 'expired' || new Date(t.token_expiry) < new Date()
        const isExpiring = t.status === 'expiring'
        const statusColor = isExpired ? 'var(--danger)' : isExpiring ? 'var(--warning)' : 'var(--accent)'
        const statusLabel = isExpired ? 'EXPIRED' : isExpiring ? 'EXPIRING SOON' : 'VALID'

        return (
          <div key={t.id} className={styles.card} style={{ borderColor: isExpired ? 'rgba(239, 68, 68, 0.3)' : undefined }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 600 }}>{t.projects?.name || 'Unknown Project'}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>GSC OAuth Token</div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, padding: '2px 6px', borderRadius: 4, background: `${statusColor}20`, color: statusColor }}>
                {statusLabel}
              </div>
            </div>
            
            <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 16 }}>
              <div>Expiry: {new Date(t.token_expiry).toLocaleDateString()}</div>
              <div>Last Sync: {t.last_sync ? new Date(t.last_sync).toLocaleString() : 'Never'}</div>
            </div>

            {isExpired ? (
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'var(--danger)', borderColor: 'var(--danger)', color: '#fff' }}>
                Send Re-Auth Request
              </button>
            ) : isExpiring ? (
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000' }}>
                Pre-emptive Re-Auth
              </button>
            ) : (
              <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }} disabled>
                Token Healthy
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
