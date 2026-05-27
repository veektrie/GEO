'use client'

import React, { useState, useEffect } from 'react'
import styles from '../admin.module.css'

interface Job {
  id: string
  title: string
  department: string
  location: string
  salary: string
  employment_type: string
  summary: string
  about: string
  responsibilities: string[]
  requirements: string[]
  is_active: boolean
  created_at: string
}

const EMPTY_FORM = {
  title: '',
  department: '',
  location: 'Remote',
  salary: '',
  employment_type: 'Full-Time',
  summary: '',
  about: '',
  responsibilities: '',
  requirements: '',
}

export default function JobOpeningsManager() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const fetchJobs = () => {
    setLoading(true)
    fetch('/api/admin/jobs')
      .then(r => r.json())
      .then(d => setJobs(d.jobs || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchJobs() }, [])

  const handleOpenAdd = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setFormError('')
    setShowForm(true)
  }

  const handleOpenEdit = (job: Job) => {
    setForm({
      title: job.title,
      department: job.department,
      location: job.location,
      salary: job.salary,
      employment_type: job.employment_type,
      summary: job.summary,
      about: job.about || '',
      responsibilities: (job.responsibilities || []).join('\n'),
      requirements: (job.requirements || []).join('\n'),
    })
    setEditingId(job.id)
    setFormError('')
    setShowForm(true)
  }

  const handleToggleActive = async (job: Job) => {
    // Optimistic UI
    setJobs(prev => prev.map(j => j.id === job.id ? { ...j, is_active: !j.is_active } : j))
    await fetch('/api/admin/jobs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: job.id, is_active: !job.is_active }),
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this job opening? This cannot be undone.')) return
    setJobs(prev => prev.filter(j => j.id !== id))
    await fetch(`/api/admin/jobs?id=${id}`, { method: 'DELETE' })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    if (!form.title || !form.department || !form.salary || !form.summary) {
      setFormError('Title, department, salary, and summary are required.')
      return
    }
    setSaving(true)
    try {
      const payload = {
        title: form.title.trim(),
        department: form.department.trim(),
        location: form.location.trim(),
        salary: form.salary.trim(),
        employment_type: form.employment_type,
        summary: form.summary.trim(),
        about: form.about.trim(),
        responsibilities: form.responsibilities.split('\n').map(s => s.trim()).filter(Boolean),
        requirements: form.requirements.split('\n').map(s => s.trim()).filter(Boolean),
      }

      const res = await fetch('/api/admin/jobs', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Save failed.')
      setShowForm(false)
      fetchJobs()
    } catch (err: any) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ marginTop: 48 }}>
      {/* Section Header */}
      <div className={styles.sectionHeader} style={{ marginBottom: 20 }}>
        <div>
          <div className={styles.sectionTitle}>Job Openings</div>
          <div className={styles.sectionSub}>CAREERS PAGE · MANAGE ROLES</div>
        </div>
        <button
          onClick={handleOpenAdd}
          style={{
            background: 'var(--accent)',
            color: '#030508',
            border: 'none',
            borderRadius: 6,
            padding: '8px 18px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.05em',
          }}
        >
          + ADD ROLE
        </button>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 28,
          marginBottom: 24,
        }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 20 }}>
            {editingId ? 'Edit Job Opening' : 'New Job Opening'}
          </div>

          {formError && (
            <div style={{
              color: 'var(--danger)', background: 'var(--danger-dim)',
              border: '1px solid rgba(248,113,113,0.2)',
              padding: '10px 14px', borderRadius: 6, fontSize: 12,
              fontFamily: 'var(--font-mono)', marginBottom: 16
            }}>
              {formError}
            </div>
          )}

          <form onSubmit={handleSave}>
            {/* Row 1 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <FormField label="Job Title" required>
                <input
                  className={styles.filterInput}
                  value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Lead ML Architect"
                />
              </FormField>
              <FormField label="Department" required>
                <input
                  className={styles.filterInput}
                  value={form.department}
                  onChange={e => setForm(p => ({ ...p, department: e.target.value }))}
                  placeholder="e.g. Cognitive Engineering"
                />
              </FormField>
            </div>

            {/* Row 2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
              <FormField label="Location">
                <input
                  className={styles.filterInput}
                  value={form.location}
                  onChange={e => setForm(p => ({ ...p, location: e.target.value }))}
                  placeholder="Remote"
                />
              </FormField>
              <FormField label="Salary" required>
                <input
                  className={styles.filterInput}
                  value={form.salary}
                  onChange={e => setForm(p => ({ ...p, salary: e.target.value }))}
                  placeholder="e.g. $120,000 - $150,000 / yr"
                />
              </FormField>
              <FormField label="Type">
                <select
                  className={styles.filterInput}
                  value={form.employment_type}
                  onChange={e => setForm(p => ({ ...p, employment_type: e.target.value }))}
                  style={{ cursor: 'pointer' }}
                >
                  <option>Full-Time</option>
                  <option>Part-Time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </FormField>
            </div>

            {/* Summary */}
            <FormField label="Summary (shown on card)" required>
              <input
                className={styles.filterInput}
                value={form.summary}
                onChange={e => setForm(p => ({ ...p, summary: e.target.value }))}
                placeholder="One-line description shown on the listings page"
              />
            </FormField>

            {/* About */}
            <FormField label="About this role (shown when expanded)" style={{ marginTop: 16 }}>
              <textarea
                className={styles.filterInput}
                value={form.about}
                onChange={e => setForm(p => ({ ...p, about: e.target.value }))}
                placeholder="A fuller description of the role, the team, and what they will be working on."
                rows={3}
                style={{ resize: 'vertical', minHeight: 72 }}
              />
            </FormField>

            {/* Responsibilities + Requirements */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
              <FormField label="Responsibilities (one per line)">
                <textarea
                  className={styles.filterInput}
                  value={form.responsibilities}
                  onChange={e => setForm(p => ({ ...p, responsibilities: e.target.value }))}
                  placeholder={"Design RAG pipelines\nFine-tune LLMs\nOptimize inference"}
                  rows={5}
                  style={{ resize: 'vertical', minHeight: 100 }}
                />
              </FormField>
              <FormField label="Requirements (one per line)">
                <textarea
                  className={styles.filterInput}
                  value={form.requirements}
                  onChange={e => setForm(p => ({ ...p, requirements: e.target.value }))}
                  placeholder={"5+ years ML experience\nPython and PyTorch\nRAG and vector DB experience"}
                  rows={5}
                  style={{ resize: 'vertical', minHeight: 100 }}
                />
              </FormField>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button
                type="submit"
                disabled={saving}
                style={{
                  background: 'var(--accent)', color: '#030508',
                  border: 'none', borderRadius: 6,
                  padding: '9px 22px', fontSize: 12,
                  fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  opacity: saving ? 0.6 : 1,
                }}
              >
                {saving ? 'Saving...' : editingId ? 'Update Role' : 'Create Role'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  background: 'none', border: '1px solid var(--border)',
                  color: 'var(--text-muted)', borderRadius: 6,
                  padding: '9px 18px', fontSize: 12,
                  cursor: 'pointer', fontFamily: 'var(--font-mono)',
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Jobs Table */}
      {loading ? (
        <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>Loading...</div>
      ) : jobs.length === 0 ? (
        <div style={{ color: 'var(--text-muted)', fontSize: 13, padding: '24px 0' }}>
          No job openings yet. Click <strong>+ ADD ROLE</strong> to create the first one.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {jobs.map(job => (
            <div
              key={job.id}
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: job.is_active ? 1 : 0.5,
              }}
            >
              {/* Status dot */}
              <div style={{
                width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                background: job.is_active ? 'var(--accent)' : 'var(--text-muted)',
              }} />

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{job.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {job.department} · {job.location} · {job.salary}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
                <button
                  onClick={() => handleToggleActive(job)}
                  style={{
                    background: 'none',
                    border: `1px solid ${job.is_active ? 'rgba(248,113,113,0.3)' : 'rgba(0,242,148,0.3)'}`,
                    color: job.is_active ? 'var(--danger)' : 'var(--accent)',
                    borderRadius: 5, padding: '4px 12px',
                    fontSize: 10, cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', letterSpacing: '0.05em',
                  }}
                >
                  {job.is_active ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => handleOpenEdit(job)}
                  style={{
                    background: 'none', border: '1px solid var(--border)',
                    color: 'var(--text-muted)', borderRadius: 5,
                    padding: '4px 12px', fontSize: 10, cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(job.id)}
                  style={{
                    background: 'none', border: 'none',
                    color: 'var(--text-muted)', fontSize: 14,
                    cursor: 'pointer', padding: '4px 6px', lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function FormField({ label, required, children, style }: { label: string; required?: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      <label style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}{required && <span style={{ color: 'var(--accent)', marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  )
}
