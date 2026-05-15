'use client'
import React, { useState } from 'react'
import styles from '../admin.module.css'

export default function OnboardingTable({ data, onStatusChange }: { data: any[], onStatusChange: (id: string | number, status: string) => void }) {
  const [filter, setFilter] = useState('all')
  const [expandedRow, setExpandedRow] = useState<string | number | null>(null)

  const filtered = data.filter(d => filter === 'all' || d.status === filter)

  const handleExport = () => {
    const csvStr = [
      ['ID', 'Status', 'Created At', 'Form Data JSON'].join(','),
      ...filtered.map(row => [
        row.id, 
        row.status, 
        new Date(row.created_at).toISOString(), 
        `"${JSON.stringify(row.form_data).replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvStr], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'onboarding_submissions.csv'
    a.click()
  }

  return (
    <div className={styles.card} style={{ padding: 0 }}>
      <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 600, fontSize: 14 }}>Bank Onboarding Submissions</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <select className={styles.filterSelect} style={{ width: 'auto' }} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <button className="btn btn-ghost btn-sm" onClick={handleExport}>Export CSV</button>
        </div>
      </div>
      
      {filtered.length === 0 ? (
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>No submissions found.</div>
      ) : (
        <table className={styles.table} style={{ margin: 0 }}>
          <thead>
            <tr>
              <th style={{ width: 100 }}>ID</th>
              <th>Applicant Data Snippet</th>
              <th style={{ width: 160 }}>Status</th>
              <th style={{ width: 160, textAlign: 'right' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => {
              const snippet = JSON.stringify(row.form_data).substring(0, 50) + '...'
              const isExpanded = expandedRow === row.id

              return (
                <React.Fragment key={row.id}>
                  <tr style={{ cursor: 'pointer', background: isExpanded ? 'var(--bg-elevated)' : undefined }} onClick={() => setExpandedRow(isExpanded ? null : row.id)}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{String(row.id).substring(0, 8)}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>{snippet}</td>
                    <td>
                      <select 
                        onClick={e => e.stopPropagation()}
                        onChange={e => onStatusChange(row.id, e.target.value)}
                        value={row.status || 'pending'}
                        style={{
                          background: 'transparent', border: 'none', color: row.status === 'approved' ? 'var(--accent)' : row.status === 'rejected' ? 'var(--danger)' : 'var(--text-primary)',
                          fontFamily: 'var(--font-mono)', fontSize: 12, outline: 'none', cursor: 'pointer'
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td style={{ textAlign: 'right', color: 'var(--text-muted)', fontSize: 12 }}>
                      {new Date(row.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr style={{ background: 'var(--bg-elevated)' }}>
                      <td colSpan={4} style={{ padding: '20px', borderTop: '1px dashed rgba(255,255,255,0.06)' }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', background: 'rgba(0,0,0,0.3)', padding: 16, borderRadius: 4 }}>
                          {JSON.stringify(row.form_data, null, 2)}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
