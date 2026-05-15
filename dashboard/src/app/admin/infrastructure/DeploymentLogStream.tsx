'use client'
import React, { useState } from 'react'
import styles from '../admin.module.css'

export default function DeploymentLogStream({ logs }: { logs: any[] }) {
  const [filter, setFilter] = useState('all')

  const filteredLogs = logs.filter(log => {
    if (filter === 'success') return log.success
    if (filter === 'fail') return !log.success
    return true
  })

  return (
    <div className={styles.card} style={{ padding: 0, display: 'flex', flexDirection: 'column', height: 400 }}>
      <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-elevated)' }}>
        <div style={{ fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={styles.liveDot} style={{ background: 'var(--accent)' }} /> 
          LIVE DEPLOYMENT STREAM
        </div>
        <select className={styles.filterSelect} style={{ width: 'auto', padding: '4px 8px', fontSize: 12 }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All Events</option>
          <option value="success">Success Only</option>
          <option value="fail">Failures Only</option>
        </select>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: 20, fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.6 }}>
        {filteredLogs.length === 0 ? (
          <div style={{ color: 'var(--text-muted)' }}>Waiting for deployment events...</div>
        ) : (
          filteredLogs.map((log: any) => {
            const time = new Date(log.created_at).toISOString().split('T')[1].substring(0, 8)
            const icon = log.success ? '✅' : '❌'
            const color = log.success ? 'var(--text-primary)' : 'var(--danger)'
            return (
              <div key={log.id} style={{ display: 'flex', gap: 12, marginBottom: 8, color }}>
                <span style={{ color: 'var(--text-muted)' }}>[{time}]</span>
                <span>{icon}</span>
                <span style={{ color: 'var(--accent)' }}>{log.adapter_type.toUpperCase()}</span>
                <span style={{ color: 'var(--text-muted)' }}>|</span>
                <span style={{ color: 'var(--text-primary)' }}>{log.projects?.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>|</span>
                <span>"{log.content_briefs?.title || 'Unknown Article'}"</span>
                <span style={{ color: 'var(--text-muted)' }}>|</span>
                <span>Status: {log.status_code || 'Err'}</span>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
