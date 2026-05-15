'use client'
import React, { useState } from 'react'
import styles from '../admin.module.css'

type Rule = {
  id: number
  condition: string
  action: string
  active: boolean
}

export default function AlertRules() {
  const [rules, setRules] = useState<Rule[]>([
    { id: 1, condition: 'Triangulation Success < 70% for 2h', action: 'Slack Webhook Alert', active: true },
    { id: 2, condition: 'Daily Token Burn > 5M Tokens', action: 'Email Admin', active: true },
    { id: 3, condition: 'Celery Worker Offline > 5m', action: 'Slack Webhook Alert', active: true },
    { id: 4, condition: 'Graph Orphan Ratio > 15%', action: 'Queue Linker Agent', active: false },
  ])

  const toggleRule = (id: number) => {
    setRules(rules.map(r => r.id === id ? { ...r, active: !r.active } : r))
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardTitle}>⚠ Alert Rules Engine</div>
        <button className="btn btn-ghost btn-sm">Add Rule</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rules.map(rule => (
          <div key={rule.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--bg-elevated)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.04)' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: rule.active ? 'var(--text-primary)' : 'var(--text-muted)', marginBottom: 4 }}>
                IF [ <span style={{ color: rule.active ? 'var(--accent)' : 'var(--text-muted)' }}>{rule.condition}</span> ]
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                THEN [ {rule.action} ]
              </div>
            </div>
            
            <button 
              onClick={() => toggleRule(rule.id)}
              style={{
                width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
                background: rule.active ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                position: 'relative', transition: 'background 0.2s'
              }}
            >
              <div style={{
                position: 'absolute', top: 2, left: rule.active ? 22 : 2,
                width: 20, height: 20, borderRadius: '50%', background: '#fff',
                transition: 'left 0.2s'
              }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
