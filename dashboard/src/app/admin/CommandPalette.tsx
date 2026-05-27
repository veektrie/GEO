'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './admin.module.css'

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  if (!open) return null

  const items = [
    { label: 'Go to Intelligence Monitor', href: '/admin/monitor' },
    { label: 'Go to Tenant Command', href: '/admin/tenants' },
    { label: 'Go to Knowledge Graph Auditor', href: '/admin/graph' },
    { label: 'Go to Infrastructure & Security', href: '/admin/infrastructure' },
    { label: 'Go to Recruitment Pipeline', href: '/admin/recruitment' },
    { 
      label: 'Trigger Emergency Stop', 
      action: async () => {
        try {
          const res = await fetch('/api/admin/halt-all-jobs', { method: 'POST' })
          if (res.ok) {
            const data = await res.json()
            alert(data.message || '⛔ Emergency halt completed successfully.')
          } else {
            alert('Failed to trigger emergency stop.')
          }
        } catch {
          alert('Could not connect to the engine.')
        }
        setOpen(false)
      }, 
      danger: true 
    },
  ]

  const filtered = items.filter(item => item.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      zIndex: 9999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '10vh'
    }}>
      <div style={{
        background: 'var(--bg-surface)', width: '100%', maxWidth: 600,
        borderRadius: 8, border: '1px solid var(--border-bright)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column'
      }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border)' }}>
          <input 
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command or search... (Esc to close)"
            style={{
              width: '100%', background: 'transparent', border: 'none',
              color: 'var(--text-primary)', fontSize: 16, outline: 'none',
              fontFamily: 'var(--font-mono)'
            }}
          />
        </div>
        <div style={{ maxHeight: 400, overflowY: 'auto', padding: 8 }}>
          {filtered.length === 0 ? (
            <div style={{ padding: 16, color: 'var(--text-muted)', textAlign: 'center', fontSize: 13 }}>No results found.</div>
          ) : (
            filtered.map((item, i) => {
              const ItemWrapper = item.href ? Link : 'div'
              return (
                <ItemWrapper 
                  key={i}
                  href={item.href || '#'}
                  onClick={() => {
                    if (item.action) item.action();
                    setOpen(false);
                  }}
                  style={{
                    padding: '12px 16px', cursor: 'pointer', borderRadius: 4,
                    fontSize: 13, display: 'flex', alignItems: 'center', gap: 12,
                    color: item.danger ? 'var(--danger)' : 'var(--text-primary)',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <span style={{ opacity: 0.5 }}>⌘</span> {item.label}
                </ItemWrapper>
              )
            })
          )}
        </div>
        <div style={{ padding: '8px 16px', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
          <span>Search Commands</span>
          <span>Strata Admin v1.0</span>
        </div>
      </div>
    </div>
  )
}
