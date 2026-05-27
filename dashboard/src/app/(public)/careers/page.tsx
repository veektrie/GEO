'use client'

import React, { useState, useEffect, useRef } from 'react'
import styles from './careers.module.css'

interface Position {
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
}

// Seed data shown while the DB is empty
const SEED_JOBS: Position[] = [
  {
    id: 'ml-arch',
    title: 'Lead Machine Learning Architect',
    department: 'Cognitive Engineering',
    location: 'Remote',
    salary: '$180,000 - $220,000 / yr',
    employment_type: 'Full-Time',
    summary: 'Build the brain of our automated content engine. You will design the retrieval and generation pipelines that power everything we publish.',
    about: 'Strata runs a fully automated content intelligence engine. This role sits at the core of how that engine thinks. You will design, train, and optimize the ML systems that extract competitor knowledge, generate verified content, and continuously improve the quality of every output.',
    responsibilities: [
      'Design retrieval-augmented generation (RAG) pipelines from scratch',
      'Fine-tune open-source LLMs on our proprietary content style datasets',
      'Optimize inference latency across multiple model providers',
      'Build evaluation frameworks to measure and improve output quality',
      'Collaborate directly with the engineering team on production deployment',
    ],
    requirements: [
      '5+ years of ML engineering experience in production environments',
      'Hands-on experience with LLMs, RAG systems, and vector databases',
      'Strong Python skills and familiarity with PyTorch or JAX',
      'Experience deploying models at scale on cloud infrastructure',
      'Bonus: experience with automated content or SEO systems',
    ],
  },
  {
    id: 'growth-dir',
    title: 'Director of Algorithmic Growth',
    department: 'Growth',
    location: 'Remote',
    salary: '$160,000 - $190,000 / yr',
    employment_type: 'Full-Time',
    summary: 'Own how we grow. You will identify organic acquisition opportunities and build the systems that capture them at scale.',
    about: 'This role leads our growth strategy. You will analyse search engine behaviour, identify organic acquisition gaps, and design automated campaigns that close them. You will work directly with the product and engineering team to translate growth insights into new engine features.',
    responsibilities: [
      'Map competitor entity graphs and identify content gaps we can capture',
      'Design and run experiments across organic search, content, and SEO channels',
      'Build automated reporting systems that track growth metrics in real time',
      'Turn growth data into product requirements for the engineering team',
      'Own our growth targets and report directly to the founding team',
    ],
    requirements: [
      '5+ years of growth or SEO experience at a tech company or agency',
      'Deep understanding of search engine ranking algorithms and entity-based SEO',
      'Experience running data-driven experiments and interpreting results',
      'Comfortable working in a fully remote, fast-moving team',
      'Bonus: experience with AI-generated content or programmatic SEO',
    ],
  },
  {
    id: 'ent-sales',
    title: 'Enterprise Sales Director',
    department: 'Partnerships',
    location: 'Remote / London',
    salary: '$150,000 base + commission',
    employment_type: 'Full-Time',
    summary: 'Sell Strata to enterprise clients. You will manage the full sales cycle from first contact to signed contract.',
    about: 'We are expanding into enterprise. This role owns the full sales process for large accounts: identifying the right prospects, running discovery calls, building proposals, and closing deals.',
    responsibilities: [
      'Build and manage a pipeline of enterprise prospects',
      'Run discovery, demo, and proposal meetings with senior decision-makers',
      'Craft compelling ROI cases that demonstrate the value of autonomous content infrastructure',
      'Negotiate and close contracts with enterprise clients',
      'Feed market feedback directly back to the product team',
    ],
    requirements: [
      '5+ years of enterprise sales experience, ideally in SaaS or tech',
      'Proven track record of closing large deals with long sales cycles',
      'Strong written and verbal communication skills',
      'Comfortable selling complex, technical products to non-technical buyers',
      'Bonus: existing network in marketing, content, or SEO industries',
    ],
  },
  {
    id: 'sem-eng',
    title: 'Semantic Knowledge Engineer',
    department: 'Intelligence Layer',
    location: 'Remote',
    salary: '$130,000 - $160,000 / yr',
    employment_type: 'Full-Time',
    summary: 'Build the fact-checking layer of our engine. You will design systems that verify claims and build structured knowledge graphs from raw content.',
    about: 'Every fact in every article we publish must be verified against multiple sources. This role builds the systems that make that possible at scale.',
    responsibilities: [
      'Design and build semantic triplet extraction pipelines from raw article content',
      'Build automated multi-source fact verification systems',
      'Develop knowledge graph schemas and manage graph database infrastructure',
      'Create quality scoring systems that measure factual accuracy at scale',
      'Collaborate with the ML team to integrate knowledge layers into the main engine',
    ],
    requirements: [
      '4+ years of experience in knowledge engineering, NLP, or information extraction',
      'Strong experience with graph databases (Neo4j, or similar)',
      'Familiarity with semantic web standards (RDF, SPARQL, JSON-LD)',
      'Experience building automated data pipelines in Python',
      'Bonus: background in computational linguistics or structured data systems',
    ],
  },
]

type FormMode = 'role' | 'open'

export default function CareersPage() {
  const [jobs, setJobs] = useState<Position[]>([])
  const [loadingJobs, setLoadingJobs] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [formMode, setFormMode] = useState<FormMode>('role')
  const [selectedRole, setSelectedRole] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [cvDragOver, setCvDragOver] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/careers/jobs')
      .then(r => r.json())
      .then(d => {
        const fetched = d.jobs || []
        setJobs(fetched.length > 0 ? fetched : SEED_JOBS)
      })
      .catch(() => setJobs(SEED_JOBS))
      .finally(() => setLoadingJobs(false))
  }, [])

  const handleApplyClick = (title: string) => {
    setFormMode('role')
    setSelectedRole(title)
    setSubmitted(false)
    setErrorMsg('')
    const el = document.getElementById('apply-form')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleOpenApplyClick = () => {
    setFormMode('open')
    setSelectedRole('')
    setSubmitted(false)
    setErrorMsg('')
    const el = document.getElementById('apply-form')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleFileChange = (file: File | null) => {
    if (!file) return
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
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

      // Upload CV if provided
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

      // Submit application
      const res = await fetch('/api/admin/recruitment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          resumeUrl: cvUrl,
          roleApplied: formMode === 'open' ? 'Open Application' : selectedRole,
          expectedSalary: jobs.find((o: Position) => o.title === selectedRole)?.salary || 'Not specified',
          department: jobs.find((o: Position) => o.title === selectedRole)?.department || 'General',
          isOpenApplication: formMode === 'open',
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

  const selectedJob = jobs.find((j: Position) => j.title === selectedRole)

  return (
    <div className={styles.pageWrap}>
      <div className={styles.container}>

        {/* Hero */}
        <header className={styles.hero}>
          <div className={styles.sectionTag}>STRATA CAREERS</div>
          <h1 className={styles.heroTitle}>Join the Team</h1>
          <p className={styles.heroSubtitle}>
            We are building autonomous infrastructure for content authority.
            We hire people who prefer systems over shortcuts.
          </p>
        </header>

        {/* Roles */}
        <section className={styles.rolesSection}>
          {loadingJobs ? (
            <div className={styles.loadingState}>Loading open roles...</div>
          ) : (
            <div className={styles.rolesGrid}>
              {jobs.map((pos: Position) => {
                const isOpen = expandedId === pos.id
                return (
                  <article key={pos.id} className={`${styles.roleCard} ${isOpen ? styles.roleCardOpen : ''}`}>
                    <div
                      className={styles.roleCardHeader}
                      onClick={() => setExpandedId(isOpen ? null : pos.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => e.key === 'Enter' && setExpandedId(isOpen ? null : pos.id)}
                    >
                      <div className={styles.roleMain}>
                        <div className={styles.roleHeader}>
                          <h2 className={styles.roleTitle}>{pos.title}</h2>
                          <span className={styles.roleDept}>{pos.department}</span>
                        </div>
                        <p className={styles.roleDesc}>{pos.summary}</p>
                        <div className={styles.roleMeta}>
                          <div className={styles.metaItem}>📍 {pos.location}</div>
                          <div className={styles.metaItem}>💼 {pos.employment_type}</div>
                          <div className={styles.metaItem}>💰 <span className={styles.metaHighlight}>{pos.salary}</span></div>
                        </div>
                      </div>
                      <div className={styles.roleActions}>
                        <span className={styles.toggleBtn}>{isOpen ? '↑ Close' : '↓ View Role'}</span>
                      </div>
                    </div>

                    {isOpen && (
                      <div className={styles.jdPanel}>
                        {pos.about && (
                          <div className={styles.jdSection}>
                            <p className={styles.jdAbout}>{pos.about}</p>
                          </div>
                        )}
                        <div className={styles.jdColumns}>
                          {pos.responsibilities?.length > 0 && (
                            <div className={styles.jdCol}>
                              <div className={styles.jdHeading}>What you will do</div>
                              <ul className={styles.jdList}>
                                {pos.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                              </ul>
                            </div>
                          )}
                          {pos.requirements?.length > 0 && (
                            <div className={styles.jdCol}>
                              <div className={styles.jdHeading}>What we are looking for</div>
                              <ul className={styles.jdList}>
                                {pos.requirements.map((r, i) => <li key={i}>{r}</li>)}
                              </ul>
                            </div>
                          )}
                        </div>
                        <button className={styles.applyBtn} onClick={() => handleApplyClick(pos.title)}>
                          Apply for this role
                        </button>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* Open Application CTA */}
        <section className={styles.openSection}>
          <div className={styles.openCard}>
            <div className={styles.openCardLeft}>
              <h3 className={styles.openTitle}>Don't see the right role?</h3>
              <p className={styles.openDesc}>We are always open to hearing from exceptional people. Send us your CV and we will reach out when something fits. You can also email us directly at <a href="mailto:hr@aeostrata.com" style={{ color: '#00F294', textDecoration: 'none' }}>hr@aeostrata.com</a>.</p>
            </div>
            <button className={styles.openApplyBtn} onClick={handleOpenApplyClick}>Send your CV</button>
          </div>
        </section>

        {/* Application Form */}
        <section className={styles.formSection} id="apply-form">
          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.successCard}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.formTitle}>Application received</h3>
                <p className={styles.formSubtitle}>
                  {formMode === 'open'
                    ? 'Thanks for reaching out. We will be in touch if we find a strong match.'
                    : `Thanks for applying for ${selectedRole}. We will review your application and be in touch shortly.`}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '' })
                    setCvFile(null)
                    setSelectedRole('')
                  }}
                  className={styles.backBtn}
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>
                  {formMode === 'open' ? 'Send us your CV' : selectedRole ? `Apply: ${selectedRole}` : 'Apply for a role'}
                </h3>
                <p className={styles.formSubtitle}>
                  {formMode === 'open'
                    ? 'Fill in your details and attach your CV. We will reach out when we have a match.'
                    : 'Fill in your details and attach your CV. We will be in touch.'}
                </p>

                {errorMsg && (
                  <div className={styles.errorBanner}>{errorMsg}</div>
                )}

                {formMode === 'role' && (
                  <div className={styles.formGroup}>
                    <label htmlFor="role-select">Role</label>
                    <select
                      id="role-select"
                      value={selectedRole}
                      onChange={e => setSelectedRole(e.target.value)}
                      className={styles.formSelect}
                    >
                      <option value="">Select a role...</option>
                      {jobs.map((pos: Position) => (
                        <option key={pos.id} value={pos.title}>{pos.title}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className={styles.formGroup}>
                  <label htmlFor="name-field">Full name</label>
                  <input
                    type="text"
                    id="name-field"
                    required
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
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
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={styles.formInput}
                  />
                </div>

                {/* CV Upload */}
                <div className={styles.formGroup}>
                  <label>CV or resume</label>
                  <div
                    className={`${styles.dropZone} ${cvDragOver ? styles.dropZoneActive : ''} ${cvFile ? styles.dropZoneFilled : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={e => { e.preventDefault(); setCvDragOver(true) }}
                    onDragLeave={() => setCvDragOver(false)}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      style={{ display: 'none' }}
                      onChange={e => handleFileChange(e.target.files?.[0] || null)}
                    />
                    {cvFile ? (
                      <div className={styles.dropZoneFile}>
                        <span className={styles.dropZoneFileIcon}>📄</span>
                        <span className={styles.dropZoneFileName}>{cvFile.name}</span>
                        <button
                          type="button"
                          className={styles.dropZoneRemove}
                          onClick={e => { e.stopPropagation(); setCvFile(null) }}
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className={styles.dropZoneEmpty}>
                        <span className={styles.dropZoneIcon}>⬆</span>
                        <span className={styles.dropZoneText}>Drag and drop your CV here, or <span className={styles.dropZoneLink}>click to browse</span></span>
                        <span className={styles.dropZoneHint}>PDF or Word · Max 5MB</span>
                      </div>
                    )}
                  </div>
                </div>

                <button type="submit" disabled={submitting} className={styles.submitBtn}>
                  {submitting ? 'Sending...' : 'Send application'}
                </button>
              </form>
            )}
          </div>
        </section>

      </div>
    </div>
  )
}
