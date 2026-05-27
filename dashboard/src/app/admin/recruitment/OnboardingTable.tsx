'use client'
import React, { useState } from 'react'
import styles from '../admin.module.css'

export default function OnboardingTable({ data, onStatusChange }: { data: any[], onStatusChange: (id: string | number, status: string) => void }) {
  const [filter, setFilter] = useState('all')
  const [expandedRow, setExpandedRow] = useState<string | number | null>(null)
  
  // Track compliance states for each submissions
  const [checklist, setChecklist] = useState<Record<string | number, { kyc: boolean; nda: boolean; spv: boolean; erc: boolean }>>({})

  const filtered = data.filter(d => filter === 'all' || d.status === filter)

  const handleCheckboxChange = (rowId: string | number, key: 'kyc' | 'nda' | 'spv' | 'erc') => {
    setChecklist(prev => {
      const current = prev[rowId] || { kyc: false, nda: false, spv: false, erc: false }
      return {
        ...prev,
        [rowId]: {
          ...current,
          [key]: !current[key]
        }
      }
    })
  }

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
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 600, fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>◈ BANK ONBOARDING SUBMISSIONS</div>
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
        <div className={styles.tableWrap}>
          <table className={styles.dataTable} style={{ margin: 0 }}>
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
              const state = checklist[row.id] || { kyc: false, nda: false, spv: false, erc: false }
              
              // Calculate completion progress
              const checkedCount = Object.values(state).filter(Boolean).length
              const completionProgress = Math.round((checkedCount / 4) * 100)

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
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                          {/* Compliance checklist */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>HR COMPLIANCE CLEARANCE STATUS</div>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 12.5 }}>
                                <input
                                  type="checkbox"
                                  checked={state.kyc}
                                  onChange={() => handleCheckboxChange(row.id, 'kyc')}
                                  style={{ accentColor: 'var(--accent)' }}
                                />
                                <span>Stripe Identity Verification (KYC Match)</span>
                              </label>

                              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 12.5 }}>
                                <input
                                  type="checkbox"
                                  checked={state.nda}
                                  onChange={() => handleCheckboxChange(row.id, 'nda')}
                                  style={{ accentColor: 'var(--accent)' }}
                                />
                                <span>Transatlantic Confidential NDA Signed</span>
                              </label>

                              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 12.5 }}>
                                <input
                                  type="checkbox"
                                  checked={state.spv}
                                  onChange={() => handleCheckboxChange(row.id, 'spv')}
                                  style={{ accentColor: 'var(--accent)' }}
                                />
                                <span>Delaware SPV Operating Agreement Signed</span>
                              </label>

                              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 12.5 }}>
                                <input
                                  type="checkbox"
                                  checked={state.erc}
                                  onChange={() => handleCheckboxChange(row.id, 'erc')}
                                  style={{ accentColor: 'var(--accent)' }}
                                />
                                <span>ERC-3643 Tokenization Protocol Clearance</span>
                              </label>
                            </div>
                          </div>

                          {/* Radial Progress Ring */}
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                            <div style={{ position: 'relative', width: 90, height: 90 }}>
                              <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform: 'rotate(-90deg)' }}>
                                <circle
                                  cx="45" cy="45" r="38"
                                  fill="none"
                                  stroke="rgba(255,255,255,0.03)"
                                  strokeWidth="6"
                                />
                                <circle
                                  cx="45" cy="45" r="38"
                                  fill="none"
                                  stroke="var(--accent)"
                                  strokeWidth="6"
                                  strokeDasharray={`${2 * Math.PI * 38}`}
                                  strokeDashoffset={`${2 * Math.PI * 38 * (1 - completionProgress / 100)}`}
                                  strokeLinecap="round"
                                  style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                                />
                              </svg>
                              <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: 'var(--text-primary)'
                              }}>
                                {completionProgress}%
                              </div>
                            </div>
                            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>ONBOARDING GAUGE</div>
                          </div>
                        </div>

                        {/* Raw JSON Data Preview */}
                        <div style={{ marginTop: 20 }}>
                          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 8 }}>RAW REGISTRATION JSON</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', background: 'rgba(0,0,0,0.3)', padding: 16, borderRadius: 4, maxHeight: 120, overflowY: 'auto' }}>
                            {JSON.stringify(row.form_data, null, 2)}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              )
            })}
          </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
