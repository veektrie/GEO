'use client'
import React from 'react'
import { motion } from 'framer-motion'
import styles from '../admin.module.css'

const COLUMNS = [
  { id: 'new', label: 'New', color: 'var(--info)' },
  { id: 'screening', label: 'Screening', color: 'var(--warning)' },
  { id: 'interview', label: 'Interview', color: 'var(--purple)' },
  { id: 'offer', label: 'Offer', color: 'var(--accent)' },
  { id: 'hired', label: 'Hired', color: 'var(--accent)' },
  { id: 'rejected', label: 'Rejected', color: 'var(--danger)' },
]

interface ApplicationsKanbanProps {
  data: any[]
  onStatusChange: (id: string | number, status: string) => void
  onSelectCandidate?: (candidate: any) => void
}

export default function ApplicationsKanban({ data, onStatusChange, onSelectCandidate }: ApplicationsKanbanProps) {
  
  const handleDragStart = (e: React.DragEvent, id: string | number) => {
    e.dataTransfer.setData('appId', id.toString())
  }

  const handleDrop = (e: React.DragEvent, colId: string) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('appId')
    if (id) {
      onStatusChange(id, colId)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  // Next stage path map
  const nextActions: Record<string, { label: string, target: string }[]> = {
    new: [
      { label: 'Screen', target: 'screening' },
      { label: 'Reject', target: 'rejected' }
    ],
    screening: [
      { label: 'Schedule Interview', target: 'interview' },
      { label: 'Reject', target: 'rejected' }
    ],
    interview: [
      { label: 'Extend Offer', target: 'offer' },
      { label: 'Reject', target: 'rejected' }
    ],
    offer: [
      { label: 'Mark Hired', target: 'hired' },
      { label: 'Reject', target: 'rejected' }
    ],
    hired: [],
    rejected: [
      { label: 'Reconsider', target: 'new' }
    ]
  }

  return (
    <div style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 24, marginTop: 40 }}>
      {COLUMNS.map(col => {
        const columnData = data.filter(d => (d.status || 'new') === col.id)
        
        return (
          <div 
            key={col.id} 
            style={{ 
              flex: '0 0 300px', 
              background: 'rgba(255,255,255,0.02)', 
              backdropFilter: 'blur(16px)',
              borderRadius: 12, 
              padding: 16, 
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16
            }}
            onDrop={e => handleDrop(e, col.id)}
            onDragOver={handleDragOver}
          >
            {/* Column Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: col.color }} />
                <div style={{ fontWeight: 700, fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
                  {col.label}
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: 10, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {columnData.length}
              </div>
            </div>

            {/* Column Body / Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 200, flex: 1, overflowY: 'auto' }}>
              {columnData.map(app => {
                const name = app.applicant_name || app.name || app.form_data?.name || 'Applicant'
                const email = app.email || app.form_data?.email || 'Not Provided'
                const date = new Date(app.created_at).toLocaleDateString()
                const actions = nextActions[col.id] || []

                return (
                  <div 
                    key={app.id} 
                    draggable
                    onDragStart={e => handleDragStart(e, app.id)}
                    onClick={() => onSelectCandidate && onSelectCandidate(app)}
                    className={styles.kanbanCard}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', marginBottom: 2 }}>{name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{email}</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                      <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                        {date}
                      </div>
                      {app.form_data?.paymentMethod && (
                        <div style={{ fontSize: 9, background: 'var(--accent-dim)', color: 'var(--accent)', padding: '2px 6px', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>
                          {app.form_data.paymentMethod.toUpperCase()}
                        </div>
                      )}
                    </div>

                    {/* Quick stage override buttons */}
                    {actions.length > 0 && (
                      <div 
                        style={{ display: 'flex', gap: 6, marginTop: 10, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.03)' }}
                        onClick={e => e.stopPropagation()} // Prevent opening details drawer
                      >
                        {actions.map(act => (
                          <button
                            key={act.target}
                            onClick={() => onStatusChange(app.id, act.target)}
                            style={{
                              flex: 1, 
                              background: act.target === 'rejected' ? 'rgba(248,113,113,0.06)' : 'rgba(255,255,255,0.03)',
                              border: `1px solid ${act.target === 'rejected' ? 'rgba(248,113,113,0.15)' : 'rgba(255,255,255,0.06)'}`,
                              borderRadius: 4,
                              padding: '4px 6px',
                              fontSize: 9,
                              fontFamily: 'var(--font-mono)',
                              color: act.target === 'rejected' ? 'var(--danger)' : 'var(--text-secondary)',
                              cursor: 'pointer',
                              textAlign: 'center',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background = act.target === 'rejected' ? 'rgba(248,113,113,0.12)' : 'var(--bg-hover)'
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background = act.target === 'rejected' ? 'rgba(248,113,113,0.06)' : 'rgba(255,255,255,0.03)'
                            }}
                          >
                            {act.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
