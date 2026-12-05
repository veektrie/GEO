'use client'

import React, { useState, useRef } from 'react'
import Link from 'next/link'
import styles from './careers.module.css'

const SPECIALIST_TRACKS = [
  {
    id: 'revops-crm',
    title: 'RevOps & CRM Automation (Project-Scoped)',
    department: 'Per-Engagement Contract',
    summary:
      'HubSpot and Salesforce lifecycle schema builds, Clay waterfall enrichment, webhook integrations, and pipeline reporting contracted per GTM Build brief.',
  },
  {
    id: 'technical-aeo',
    title: 'Technical Content & Schema Engineering (Project-Scoped)',
    department: 'Per-Engagement Contract',
    summary:
      'Technical documentation writers and Next.js / CMS engineers engaged strictly for client-scoped builds with Victory Adugbo acting as lead architect.',
  },
]

export default function CareersPage() {
  const [selectedTrack, setSelectedTrack] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '' })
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
          resumeUrl: cvUrl,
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
    <div className={styles.pageWrap}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.sectionTag}>SOLO PRINCIPAL PRACTICE &amp; SPECIALIST ROSTER</div>
          <h1 className={styles.heroTitle}>How Strata Staffs Client Builds</h1>
          <p className={styles.heroSubtitle}>
            Victory Adugbo runs Strata as sole principal (Founding Partner and GTM Architect) under Strata Engineering and Ventures. There are no salaried full-time openings today. Specialists are contracted per engagement and named directly inside the client proposal only when contracted for that engagement.
          </p>
        </header>

        <section className={styles.rolesSection}>
          <div className={styles.rolesGrid}>
            {SPECIALIST_TRACKS.map((track) => (
              <article key={track.id} className={styles.roleCard}>
                <div className={styles.roleCardHeader}>
                  <div className={styles.roleMain}>
                    <div className={styles.roleHeader}>
                      <h2 className={styles.roleTitle}>{track.title}</h2>
                      <span className={styles.roleDept}>{track.department}</span>
                    </div>
                    <p className={styles.roleDesc}>{track.summary}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.openSection}>
          <div className={styles.openCard}>
            <div className={styles.openCardLeft}>
              <h3 className={styles.openTitle}>Independent Specialist Introductions</h3>
              <p className={styles.openDesc}>
                If you build production RevOps systems, schema pipelines, or full-stack web infrastructure and work as an independent contractor, share your CV below or write directly to{' '}
                <a href="mailto:adugbovictory@aeostrata.com" style={{ color: '#00F294', textDecoration: 'none' }}>
                  adugbovictory@aeostrata.com
                </a>
                . Looking for client GTM work instead? Start with a{' '}
                <Link href="/#diagnostic-form" style={{ color: '#00F294', textDecoration: 'none' }}>
                  24-Hour GTM Teardown
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className={styles.formSection} id="apply-form">
          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.successCard}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.formTitle}>Profile Received</h3>
                <p className={styles.formSubtitle}>
                  Thank you. I keep specialist profiles on file for future client engagements where that specific skill is contracted.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '' })
                    setCvFile(null)
                    setSelectedTrack('')
                  }}
                  className={styles.backBtn}
                >
                  Submit Another Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Register on the Specialist Roster</h3>
                <p className={styles.formSubtitle}>
                  Share your contact details and portfolio or CV. Project-scoped outreach happens strictly when a client brief matches your background.
                </p>

                {errorMsg && <div className={styles.errorBanner}>{errorMsg}</div>}

                <div className={styles.formGroup}>
                  <label htmlFor="role-select">Primary Discipline</label>
                  <select
                    id="role-select"
                    value={selectedTrack}
                    onChange={(e) => setSelectedTrack(e.target.value)}
                    className={styles.formSelect}
                  >
                    <option value="">General Project Specialist</option>
                    {SPECIALIST_TRACKS.map((track) => (
                      <option key={track.id} value={track.title}>
                        {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="name-field">Full name</label>
                  <input
                    type="text"
                    id="name-field"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email-field">Email address</label>
                  <input
                    type="email"
                    id="email-field"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>CV or resume (optional)</label>
                  <div
                    className={`${styles.dropZone} ${cvDragOver ? styles.dropZoneActive : ''} ${cvFile ? styles.dropZoneFilled : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setCvDragOver(true)
                    }}
                    onDragLeave={() => setCvDragOver(false)}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                    />
                    {cvFile ? (
                      <div className={styles.dropZoneFile}>
                        <span className={styles.dropZoneFileIcon}>📄</span>
                        <span className={styles.dropZoneFileName}>{cvFile.name}</span>
                        <button
                          type="button"
                          className={styles.dropZoneRemove}
                          onClick={(e) => {
                            e.stopPropagation()
                            setCvFile(null)
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className={styles.dropZoneEmpty}>
                        <span className={styles.dropZoneIcon}>⬆</span>
                        <span className={styles.dropZoneText}>
                          Drag and drop your CV here, or <span className={styles.dropZoneLink}>click to browse</span>
                        </span>
                        <span className={styles.dropZoneHint}>PDF or Word · Max 5MB</span>
                      </div>
                    )}
                  </div>
                </div>

                <button type="submit" disabled={submitting} className={styles.submitBtn}>
                  {submitting ? 'Sending...' : 'Submit Specialist Profile'}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
