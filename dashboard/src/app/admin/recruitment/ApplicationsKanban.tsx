'use client'
import React from 'react'
import styles from '../admin.module.css'

const COLUMNS = [
  { id: 'new', label: 'New' },
  { id: 'screening', label: 'Screening' },
  { id: 'interview', label: 'Interview' },
  { id: 'offer', label: 'Offer' },
  { id: 'hired', label: 'Hired' },
  { id: 'rejected', label: 'Rejected' },
]

export default function ApplicationsKanban({ data, onStatusChange }: { data: any[], onStatusChange: (id: string | number, status: string) => void }) {
  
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

  return (
    <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 16, marginTop: 40 }}>
      {COLUMNS.map(col => {
        const columnData = data.filter(d => (d.status || 'new') === col.id)
        
        return (
          <div 
            key={col.id} 
            style={{ flex: '0 0 280px', background: 'var(--bg-elevated)', borderRadius: 8, padding: 16, border: '1px solid rgba(255,255,255,0.06)' }}
            onDrop={e => handleDrop(e, col.id)}
            onDragOver={handleDragOver}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{col.label}</div>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: 12, fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                {columnData.length}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 100 }}>
              {columnData.map(app => (
                <div 
                  key={app.id} 
                  draggable
                  onDragStart={e => handleDragStart(e, app.id)}
                  style={{ 
                    background: 'var(--bg-surface)', 
                    border: '1px solid rgba(255,255,255,0.06)', 
                    borderRadius: 6, 
                    padding: 12,
                    cursor: 'grab'
                  }}
                >
                  <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 4 }}>{app.name || app.form_data?.name || 'Applicant'}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>{app.email || app.form_data?.email}</div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {new Date(app.created_at).toLocaleDateString()}
                    </div>
                    {app.form_data?.paymentMethod && (
                      <div style={{ fontSize: 10, background: 'var(--accent)', color: '#000', padding: '2px 6px', borderRadius: 2, fontWeight: 700 }}>
                        {app.form_data.paymentMethod}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
