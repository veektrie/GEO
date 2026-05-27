'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface Candidate {
  id: string | number
  name?: string
  applicant_name?: string
  email?: string
  created_at: string
  status: string
  form_data?: {
    name?: string
    email?: string
    roleApplied?: string
    expectedSalary?: string
    department?: string
    kycStatus?: string
    paymentMethod?: string
    [key: string]: any
  }
}

interface DrawerProps {
  candidate: Candidate | null
  onClose: () => void
  onUpdateCandidate: (updated: Candidate) => void
}

export default function CandidateDetailDrawer({ candidate, onClose, onUpdateCandidate }: DrawerProps) {
  const [newNote, setNewNote] = useState('')
  const [notes, setNotes] = useState<string[]>([
    'Initial form verification passed.',
    'System audit flagged no domain collisions.'
  ])

  // Scorecard states
  const [scores, setScores] = useState({
    technical: 75,
    communication: 80,
    cultural: 85,
    rwa: 90
  })

  if (!candidate) return null

  const name = candidate.applicant_name || candidate.name || candidate.form_data?.name || 'Applicant'
  const email = candidate.email || candidate.form_data?.email || 'Not Provided'
  const role = candidate.form_data?.roleApplied || 'Institutional Compliance Specialist'
  const salary = candidate.form_data?.expectedSalary || '$135,000/yr'
  const dept = candidate.form_data?.department || 'Operations'

  const handleScoreChange = (key: keyof typeof scores, val: number) => {
    setScores(prev => ({ ...prev, [key]: val }))
  }

  const averageScore = Math.round(
    (scores.technical + scores.communication + scores.cultural + scores.rwa) / 4
  )

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newNote.trim()) return
    setNotes(prev => [...prev, newNote.trim()])
    setNewNote('')
  }

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 380, damping: 35 }}
      style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 440,
        background: 'rgba(8, 12, 18, 0.95)', backdropFilter: 'blur(20px)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.05)', zIndex: 1000,
        boxShadow: '-10px 0 40px rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column',
        fontFamily: 'var(--font-sans)', color: 'var(--text-primary)'
      }}
    >
      {/* Header */}
      <div style={{ padding: 24, borderBottom: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--accent)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>
            CANDIDATE INSPECTOR
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>{name}</div>
        </div>
        <button 
          onClick={onClose}
          style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)',
            width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
        >
          ✕
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: 24, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Profile Card */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: 8, padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 8px', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>EMAIL</div>
              <div style={{ color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{email}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>ROLE APPLIED</div>
              <div style={{ color: 'var(--accent)' }}>{role}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>DEPARTMENT</div>
              <div style={{ color: 'var(--text-secondary)' }}>{dept}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>EXPECTED SALARY</div>
              <div style={{ color: 'var(--text-secondary)' }}>{salary}</div>
            </div>
          </div>
        </div>

        {/* Scorecard */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>QUALIFICATION INDEX</span>
            <span style={{ fontSize: 16, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>{averageScore}/100</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {Object.entries(scores).map(([key, val]) => (
              <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, textTransform: 'capitalize' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{key.replace('_', ' ')} Evaluation</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{val}%</span>
                </div>
                <input
                  type="range"
                  min="0" max="100"
                  value={val}
                  onChange={e => handleScoreChange(key as any, Number(e.target.value))}
                  style={{
                    width: '100%', accentColor: 'var(--accent)', cursor: 'pointer',
                    background: 'rgba(255,255,255,0.06)', height: 4, borderRadius: 2, outline: 'none'
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'block', marginBottom: 12 }}>
            OPERATIONAL LOG NOTES
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 180, overflowY: 'auto', marginBottom: 16 }}>
            {notes.map((note, i) => (
              <div 
                key={i} 
                style={{ 
                  background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', 
                  borderRadius: 6, padding: 10, fontSize: 12, color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)', position: 'relative'
                }}
              >
                {note}
                <button
                  onClick={() => setNotes(prev => prev.filter((_, idx) => idx !== i))}
                  style={{
                    position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: 11
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddNote} style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              placeholder="Add interview feedback note..."
              value={newNote}
              onChange={e => setNewNote(e.target.value)}
              style={{
                flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 4, padding: '6px 12px', color: 'var(--text-primary)', fontSize: 12, outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                background: 'var(--accent)', color: '#000', border: 'none', borderRadius: 4,
                padding: '6px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer'
              }}
            >
              Add
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
