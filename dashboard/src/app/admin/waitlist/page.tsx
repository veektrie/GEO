'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from '../admin.module.css'

export default function WaitlistAdminPage() {
  const [leads, setLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [channelFilter, setChannelFilter] = useState('all')
  const [deletingId, setDeletingId] = useState<string | number | null>(null)

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/admin/waitlist')
      const data = await res.json()
      setLeads(data.leads || [])
      setLoading(false)
    } catch (err) {
      console.error('Failed to load waitlist leads:', err)
      setLoading(false)
    }
  }

  const handleDelete = async (id: string | number) => {
    if (!confirm('Are you sure you want to delete this waitlist entry?')) return
    setDeletingId(id)

    try {
      const res = await fetch('/api/admin/waitlist', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      if (res.ok) {
        setLeads(prev => prev.filter(lead => lead.id !== id))
      } else {
        const errData = await res.json()
        alert(errData.error || 'Failed to delete entry')
      }
    } catch (err) {
      console.error('Failed to delete waitlist lead:', err)
      alert('Something went wrong. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  const handleExport = () => {
    const csvStr = [
      ['Name', 'Email', 'Company', 'Website', 'Preferred Contact', 'Contact Details', 'Source', 'Registered At'].join(','),
      ...filteredLeads.map(lead => [
        `"${lead.name || ''}"`,
        `"${lead.email || ''}"`,
        `"${lead.company || ''}"`,
        `"${lead.website || ''}"`,
        `"${lead.preferred_contact || 'none'}"`,
        `"${lead.preferred_contact === 'whatsapp' ? lead.whatsapp || '' : lead.preferred_contact === 'imessage' ? lead.imessage || '' : ''}"`,
        `"${lead.source || ''}"`,
        new Date(lead.created_at).toISOString(),
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvStr], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `waitlist_leads_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  // Filter calculations
  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      (lead.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.website || '').toLowerCase().includes(searchTerm.toLowerCase())

    const matchesChannel =
      channelFilter === 'all' ||
      (channelFilter === 'email' && lead.preferred_contact === 'none') ||
      (channelFilter === 'whatsapp' && lead.preferred_contact === 'whatsapp') ||
      (channelFilter === 'imessage' && lead.preferred_contact === 'imessage')

    return matchesSearch && matchesChannel
  })

  // Metric aggregates
  const totalLeads = leads.length
  const chatPreferredLeads = leads.filter(l => l.preferred_contact && l.preferred_contact !== 'none').length
  const companyLeads = leads.filter(l => l.company && l.company.trim().length > 0).length
  const chatRatio = totalLeads > 0 ? Math.round((chatPreferredLeads / totalLeads) * 100) : 0

  return (
    <div>
      <div className={styles.sectionHeader} style={{ marginBottom: 32 }}>
        <div>
          <div className={styles.sectionTitle}>Waitlist Management</div>
          <div className={styles.sectionSub}>INCOMING ACQUISITIONS · SECTOR VETTING INBOX</div>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          <span className="spinner dark" /> LOADING LEADS DATABASE...
        </div>
      ) : (
        <div>
          {/* STATS CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1.3fr', gap: 20, marginBottom: 40 }}>
            {/* Total Waitlist Signups */}
            <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>TOTAL WAITLIST SIGNUPS</div>
                <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', background: 'rgba(212,255,0,0.1)', color: 'var(--accent)', padding: '2px 6px', borderRadius: 4 }}>DATABASE ACTIVE</span>
              </div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', lineHeight: 1 }}>
                  {totalLeads}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
                  Captured from main scroll popup and site footer forms
                </div>
              </div>
            </div>

            {/* Direct Chat Preferences */}
            <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>DIRECT CHAT PREFERENCE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{ position: 'relative', width: 60, height: 60, flexShrink: 0 }}>
                  <svg width="60" height="60" viewBox="0 0 60 60" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="30" cy="30" r="25" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="4" />
                    <circle 
                      cx="30" cy="30" r="25" fill="none" stroke="var(--accent)" strokeWidth="4" 
                      strokeDasharray={`${2 * Math.PI * 25}`}
                      strokeDashoffset={`${2 * Math.PI * 25 * (1 - chatRatio / 100)}`}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                    />
                  </svg>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {chatRatio}%
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{chatPreferredLeads} / {totalLeads}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Preferred WhatsApp / iMessage contact</div>
                </div>
              </div>
            </div>

            {/* Company / Brand Signups */}
            <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>CORPORATE SIGNUPS</span>
                <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>B2B LEADS</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{companyLeads}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Verified corporate firms</div>
                </div>
                <div style={{ borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: 16 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                    {totalLeads - companyLeads}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Individual signups</div>
                </div>
              </div>
            </div>
          </div>

          {/* TABLE INTERFACE */}
          <div className={styles.card} style={{ padding: 0 }}>
            {/* Header controls */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ fontWeight: 600, fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>◈ REGISTERED WAITLIST INBOX</div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="Search leads..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    background: '#111',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '6px',
                    padding: '6px 12px',
                    color: '#fff',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    outline: 'none',
                    width: '180px'
                  }}
                />
                <select 
                  className={styles.filterSelect} 
                  style={{ width: 'auto', padding: '6px 12px' }} 
                  value={channelFilter} 
                  onChange={e => setChannelFilter(e.target.value)}
                >
                  <option value="all">All Channels</option>
                  <option value="email">Email Only</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="imessage">iMessage</option>
                </select>
                <button className="btn btn-ghost btn-sm" onClick={handleExport}>Export CSV</button>
              </div>
            </div>

            {/* Table */}
            {filteredLeads.length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>No waitlist entries found.</div>
            ) : (
              <div className={styles.tableWrap}>
                <table className={styles.dataTable} style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Work Email</th>
                      <th>Company</th>
                      <th>Website</th>
                      <th style={{ width: 140 }}>Contact Preference</th>
                      <th>Direct Chat Connection</th>
                      <th style={{ width: 120 }}>Source</th>
                      <th style={{ width: 120, textAlign: 'right' }}>Date</th>
                      <th style={{ width: 80, textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map(lead => {
                      const cleanPhone = lead.preferred_contact === 'whatsapp' && lead.whatsapp
                        ? lead.whatsapp.replace(/\D/g, '')
                        : ''

                      return (
                        <tr key={lead.id}>
                          <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{lead.name}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{lead.email}</span>
                              <button
                                className="btn btn-ghost btn-sm"
                                style={{ padding: '2px 4px', fontSize: 10, height: 'auto' }}
                                onClick={() => {
                                  navigator.clipboard.writeText(lead.email)
                                  alert('Email copied to clipboard!')
                                }}
                              >
                                📋
                              </button>
                            </div>
                          </td>
                          <td style={{ color: lead.company ? 'var(--text-secondary)' : 'rgba(255,255,255,0.2)' }}>
                            {lead.company || '—'}
                          </td>
                          <td>
                            {lead.website ? (
                              <a
                                href={`https://${lead.website}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--accent)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              >
                                {lead.website} ↗
                              </a>
                            ) : (
                              <span style={{ color: 'rgba(255,255,255,0.2)' }}>—</span>
                            )}
                          </td>
                          <td>
                            {lead.preferred_contact === 'whatsapp' ? (
                              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', background: 'rgba(50, 215, 75, 0.12)', color: '#32D74B', padding: '3px 8px', borderRadius: 4 }}>
                                WhatsApp
                              </span>
                            ) : lead.preferred_contact === 'imessage' ? (
                              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', background: 'rgba(10, 132, 255, 0.12)', color: '#0A84FF', padding: '3px 8px', borderRadius: 4 }}>
                                iMessage
                              </span>
                            ) : (
                              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)', padding: '3px 8px', borderRadius: 4 }}>
                                Email Only
                              </span>
                            )}
                          </td>
                          <td>
                            {lead.preferred_contact === 'whatsapp' && lead.whatsapp ? (
                              <a
                                href={`https://wa.me/${cleanPhone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: '#32D74B', textDecoration: 'none', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              >
                                💬 Chat WhatsApp ↗
                              </a>
                            ) : lead.preferred_contact === 'imessage' && lead.imessage ? (
                              <a
                                href={`imessage://${lead.imessage}`}
                                style={{ color: '#0A84FF', textDecoration: 'none', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              >
                                💬 Chat iMessage ↗
                              </a>
                            ) : (
                              <span style={{ color: 'rgba(255,255,255,0.2)' }}>—</span>
                            )}
                          </td>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                            {lead.source || 'direct'}
                          </td>
                          <td style={{ textAlign: 'right', color: 'var(--text-muted)', fontSize: 12 }}>
                            {new Date(lead.created_at).toLocaleDateString()}
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              disabled={deletingId === lead.id}
                              onClick={() => handleDelete(lead.id)}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--red)',
                                cursor: 'pointer',
                                fontSize: '11px',
                                fontFamily: 'var(--font-mono)',
                                outline: 'none'
                              }}
                            >
                              {deletingId === lead.id ? 'Deleting...' : 'Delete'}
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
