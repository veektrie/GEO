'use client'

import React, { useState, useRef } from 'react'
import Link from 'next/link'
import styles from './careers.module.css'

const SPECIALIST_TRACKS = [
  {
    id: 'gtm-engineering',
    title: 'GTM engineering',
    summary:
      'Clay and Apollo waterfalls, signal scoring, sequencer infrastructure, deliverability and experiments.',
    meta: ['Clay', 'Apollo', 'Smartlead'],
  },
  {
    id: 'revenue-systems',
    title: 'Revenue systems',
    summary:
      'HubSpot and Salesforce records, routing clocks, lifecycle definitions and reporting a sales team trusts.',
    meta: ['HubSpot', 'Salesforce', 'Routing'],
  },
  {
    id: 'research-messaging',
    title: 'Research and messaging',
    summary:
      'Buyer evidence, positioning and sequences tied to a real problem, not spray and pray.',
    meta: ['Research', 'Positioning', 'Sequences'],
  },
]

export default function CareersPage() {
  const [selectedTrack, setSelectedTrack] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', portfolio: '' })
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [cvDragOver, setCvDragOver] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (file: File | null) => {
    if (!file) return
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]
    if (!allowed.includes(file.type)) {
      setErrorMsg('Please upload a PDF or Word document.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('File must be under 5MB.')
      return
    }
    setErrorMsg('')
    setCvFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setCvDragOver(false)
    handleFileChange(e.dataTransfer.files[0] || null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSubmitting(true)

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please fill in your name and email.')
      setSubmitting(false)
      return
    }

    try {
      let cvUrl = ''

      if (cvFile) {
        const uploadForm = new FormData()
        uploadForm.append('file', cvFile)
        uploadForm.append('applicantName', formData.name)

        const uploadRes = await fetch('/api/careers/upload-cv', {
          method: 'POST',
          body: uploadForm,
        })
        const uploadData = await uploadRes.json()
        if (!uploadRes.ok) throw new Error(uploadData.error || 'CV upload failed.')
        cvUrl = uploadData.url || uploadData.path
      }

      const res = await fetch('/api/admin/recruitment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          resumeUrl: [cvUrl, formData.portfolio.trim()].filter(Boolean).join(' | '),
          roleApplied: selectedTrack || 'Project Specialist Roster',
          expectedSalary: 'Project-Scoped Contract',
          department: 'Specialist Roster',
          isOpenApplication: true,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setSubmitted(true)
    } catch (err: any) {
      setErrorMsg(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.rule} />
        <p className={styles.kicker}>CAREERS / EXPRESSION OF INTEREST</p>
        <h1 className={styles.title}>
          Build outbound
          <br />
          <span className={styles.slab}>like a system.</span>
        </h1>
        <p className={styles.sub}>
          Strata builds signal-based outbound for B2B SaaS, fintech and payments teams.{' '}
          <strong>Operators who like evidence, clean data and documented systems</strong> belong here.
        </p>
        <p className={styles.note}>
          No salaried full-time openings today. Specialists are contracted per engagement and named
          inside the client proposal only when contracted for that engagement. Live vacancies,
          location, employment type and compensation appear only when confirmed.
        </p>

        <div className={styles.tracks}>
          {SPECIALIST_TRACKS.map((track, i) => (
            <div key={track.id} className={styles.row}>
              <div className={styles.num}>
                {String(i + 1).padStart(2, '0')}
                <i />
              </div>
              <div>
                <h2>{track.title}</h2>
                <p>{track.summary}</p>
              </div>
              <div className={styles.meta}>
                {track.meta.map((m) => (
                  <div key={m}>{m}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className={styles.formSection} id="apply-form">
        <div className={styles.formGrid}>
          <div>
            <div className={styles.rule} />
            <h2 className={styles.title2}>Show the work.</h2>
            <p className={styles.sub}>
              A portfolio link beats a polished claim. Share a system, teardown, workflow or
              result you can explain honestly.
            </p>
            <ul className={styles.ticks}>
              <li>What you built and which tools owned each stage</li>
              <li>What broke, how you measured it, what changed</li>
              <li>Dummy or sample work labelled clearly</li>
            </ul>
            <p className={styles.direct}>
              Prefer email? Write to{' '}
              <a href="mailto:adugbovictory@aeostrata.com">adugbovictory@aeostrata.com</a>.
              Looking for client GTM work instead? Start with a{' '}
              <Link href="/#diagnostic-form">GTM teardown</Link>.
            </p>
          </div>

          <div className={styles.panel}>
            {submitted ? (
              <div>
                <div className={styles.successIcon} aria-hidden="true">✓</div>
                <h3>Profile received.</h3>
                <p className={styles.panelSub}>
                  Thank you. Specialist profiles stay on file for future client engagements where
                  that specific skill is contracted.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '', portfolio: '' })
                    setCvFile(null)
                    setSelectedTrack('')
                  }}
                  className={styles.submit}
                >
                  Submit another profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3>Register on the specialist roster</h3>
                <p className={styles.panelSub}>
                  Project-scoped outreach happens strictly when a client brief matches your
                  background.
                </p>

                {errorMsg && (
                  <div className={styles.error} role="alert">
                    {errorMsg}
                  </div>
                )}

                <div className={styles.field}>
                  <label htmlFor="role-select">PRIMARY DISCIPLINE</label>
                  <select
                    id="role-select"
                    value={selectedTrack}
                    onChange={(e) => setSelectedTrack(e.target.value)}
                    className={styles.select}
                  >
                    <option value="">General project specialist</option>
                    {SPECIALIST_TRACKS.map((track) => (
                      <option key={track.id} value={track.title}>
                        {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="name-field">FULL NAME</label>
                  <input
                    type="text"
                    id="name-field"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email-field">EMAIL</label>
                  <input
                    type="email"
                    id="email-field"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="portfolio-field">PORTFOLIO OR WORK SAMPLE URL</label>
                  <input
                    type="url"
                    id="portfolio-field"
                    autoComplete="url"
                    value={formData.portfolio}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, portfolio: e.target.value }))
                    }
                    placeholder="https://"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="cv-field">CV UPLOAD (OPTIONAL)</label>
                  <input
                    ref={fileInputRef}
                    id="cv-field"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                  />
                  <button
                    type="button"
                    className={`${styles.dropZone} ${cvDragOver ? styles.dropZoneActive : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setCvDragOver(true)
                    }}
                    onDragLeave={() => setCvDragOver(false)}
                    onDrop={handleDrop}
                  >
                    {cvFile ? (
                      <span className={styles.fileRow}>
                        <span>{cvFile.name}</span>
                        <span
                          className={styles.remove}
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation()
                            setCvFile(null)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.stopPropagation()
                              setCvFile(null)
                            }
                          }}
                        >
                          Remove
                        </span>
                      </span>
                    ) : (
                      <>
                        Drag and drop your CV here, or click to browse.
                        <span className={styles.dropHint}>PDF or Word, max 5MB</span>
                      </>
                    )}
                  </button>
                </div>

                <button type="submit" disabled={submitting} className={styles.submit}>
                  {submitting ? 'Sending...' : 'Send expression of interest'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className={styles.dark}>
        <div className={styles.darkInner}>
          <div className={styles.rule} />
          <h2 className={styles.title2}>No theatre. Just systems.</h2>
          <p className={styles.sub}>
            If there is a fit, the conversation starts with the work.{' '}
            <strong>Scoped roles only, confirmed before posting.</strong>
          </p>
          <Link href="/services" className={styles.ctaGreen}>
            See how we work
          </Link>
        </div>
      </section>
    </div>
  )
}
