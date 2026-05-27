'use client'

import React, { useState } from 'react'
import styles from './careers.module.css'

interface Position {
  id: string
  title: string
  dept: string
  location: string
  salary: string
  type: string
  desc: string
}

const OPENINGS: Position[] = [
  {
    id: 'ml-arch',
    title: 'Lead Machine Learning Architect',
    dept: 'Cognitive Engineering',
    location: 'Remote / Delaware Hub',
    salary: '$180,000 - $220,000 / yr',
    type: 'Full-Time',
    desc: 'Design and deploy proprietary retrieval-augmented generation pipelines. You will optimize inference latency and strict adherence to clinical luxury tone parameters across our automated publishing infrastructure.'
  },
  {
    id: 'ai-align',
    title: 'Senior AI Alignment & Tone Architect',
    dept: 'Cognitive Engineering',
    location: 'Remote',
    salary: '$140,000 - $170,000 / yr',
    type: 'Full-Time',
    desc: 'Fine-tune generative LLM inference models to adhere to rigid stylistic constraints. Architect autonomous critique agents and reflection loops to purge low-value marketing copy dynamically.'
  },
  {
    id: 'growth-dir',
    title: 'Director of Algorithmic Growth',
    dept: 'Growth Engineering',
    location: 'Remote / Zurich Nodes',
    salary: '$160,000 - $190,000 / yr',
    type: 'Full-Time',
    desc: 'Reverse-engineer search engine ranking algorithms to uncover organic acquisition vectors. You will map competitor entity graphs and orchestrate automated gap-closure campaigns at scale.'
  },
  {
    id: 'ent-sales',
    title: 'Enterprise Sales Director',
    dept: 'Institutional Partnerships',
    location: 'Remote / London',
    salary: '$150,000 base + commission',
    type: 'Full-Time',
    desc: 'Facilitate high-level deployments of the Strata Engine for enterprise clients. You will manage complex stakeholder acquisition cycles and articulate the precise ROI of autonomous infrastructure.'
  },
  {
    id: 'sem-eng',
    title: 'Semantic Knowledge Engineer',
    dept: 'Intelligence Layer',
    location: 'Remote',
    salary: '$130,000 - $160,000 / yr',
    type: 'Full-Time',
    desc: 'Construct semantic triangulation systems that independently verify factual claims. Your algorithms will build verifiable knowledge graphs used to inject absolute truth into every generated asset.'
  }
]

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resumeUrl: '',
    paymentMethod: 'ACH'
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [txHash, setTxHash] = useState('')

  const handleApplyClick = (title: string) => {
    setSelectedRole(title)
    // Smooth scroll to form
    const formElement = document.getElementById('application-form-card')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Cryptographic transaction hash generation helper
  const generateSimulatedHash = async (name: string, email: string) => {
    try {
      const msgBuffer = new TextEncoder().encode(`${name}-${email}-${Date.now()}`)
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
      return `0x${hashHex}`
    } catch {
      return `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSubmitting(true)

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Required parameters (Name and Email) are missing.')
      setSubmitting(false)
      return
    }

    try {
      const res = await fetch('/api/admin/recruitment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          resumeUrl: formData.resumeUrl,
          paymentMethod: formData.paymentMethod,
          roleApplied: selectedRole || 'Institutional Compliance Specialist',
          expectedSalary: OPENINGS.find(o => o.title === selectedRole)?.salary || 'Not specified',
          department: OPENINGS.find(o => o.title === selectedRole)?.dept || 'Operations'
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to dispatch application parameter.')
      }

      // Generate a simulated transaction hash for our high-authority ledger alignment theme
      const hashVal = await generateSimulatedHash(formData.name, formData.email)
      setTxHash(hashVal)
      setSubmitted(true)
    } catch (err: any) {
      setErrorMsg(err.message || 'System fault encountered while writing record.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.pageWrap}>
      <div className={styles.container}>
        
        {/* Hero Section */}
        <header className={styles.hero}>
          <div className={styles.sectionTag}>STRATA DECENTRALIZED TALENT NETWORK</div>
          <h1 className={styles.heroTitle}>Autonomous Infrastructure Engineering</h1>
          <p className={styles.heroSubtitle}>
            We build algorithmic content authority loops and secure deployment protocols. 
            Join our distributed nodes and help shape high-density enterprise architecture.
          </p>
        </header>

        {/* Roles Section */}
        <section className={styles.rolesSection}>
          <div className={styles.rolesGrid}>
            {OPENINGS.map(pos => (
              <article key={pos.id} className={styles.roleCard}>
                <div className={styles.roleMain}>
                  <div className={styles.roleHeader}>
                    <h2 className={styles.roleTitle}>{pos.title}</h2>
                    <span className={styles.roleDept}>{pos.dept}</span>
                  </div>
                  <p className={styles.roleDesc}>{pos.desc}</p>
                  <div className={styles.roleMeta}>
                    <div className={styles.metaItem}>
                      <span>📍</span> {pos.location}
                    </div>
                    <div className={styles.metaItem}>
                      <span>💼</span> {pos.type}
                    </div>
                    <div className={styles.metaItem}>
                      <span>💰</span> <span className={styles.metaHighlight}>{pos.salary}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleApplyClick(pos.title)}
                  className={styles.applyBtn}
                >
                  Configure Apply
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Form Section */}
        <section className={styles.formSection} id="application-form-card">
          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.successCard}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.formTitle}>Candidacy Dispatched</h3>
                <p className={styles.formSubtitle} style={{ marginBottom: 0 }}>
                  Your recruitment parameters have been anchored successfully in the Strata HR Operations registry. 
                  Our ledger monitors will review your profile credentials.
                </p>
                <div className={styles.ledgerPanel}>
                  <div className={styles.ledgerHeader}>CRYPTOGRAPHIC ANCHOR LOG</div>
                  <div className={styles.ledgerRow}>
                    <div className={styles.ledgerLabel}>SYSTEM STATE</div>
                    <div className={styles.ledgerVal} style={{ color: '#00F294' }}>ANCHORED_SUCCESS</div>
                  </div>
                  <div className={styles.ledgerRow}>
                    <div className={styles.ledgerLabel}>BLOCK HASH</div>
                    <div className={styles.ledgerVal}>{txHash}</div>
                  </div>
                  <div className={styles.ledgerRow}>
                    <div className={styles.ledgerLabel}>CANDIDATE</div>
                    <div className={styles.ledgerVal}>{formData.name}</div>
                  </div>
                  <div className={styles.ledgerRow}>
                    <div className={styles.ledgerLabel}>TARGET ROLE</div>
                    <div className={styles.ledgerVal}>{selectedRole || 'Operations Specialist'}</div>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '', resumeUrl: '', paymentMethod: 'ACH' })
                    setSelectedRole('')
                  }}
                  className={styles.backBtn}
                >
                  Submit Another Record
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Initialize Candidacy Parameter</h3>
                <p className={styles.formSubtitle}>
                  Provide your operational coordinates below. Applications are immediately loaded into our live recruitment pipelines.
                </p>

                {errorMsg && (
                  <div style={{ color: 'var(--danger)', background: 'var(--danger-dim)', border: '1px solid rgba(248,113,113,0.2)', padding: '12px 16px', borderRadius: 6, fontSize: 13, fontFamily: 'var(--font-mono)', marginBottom: 20 }}>
                    🛑 ERROR: {errorMsg}
                  </div>
                )}

                <div className={styles.formGroup}>
                  <label htmlFor="name-field">Full Legal Name</label>
                  <input
                    type="text"
                    id="name-field"
                    required
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Alexis Sterling"
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email-field">Secure Email Address</label>
                  <input
                    type="email"
                    id="email-field"
                    required
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="e.g. alexis@sterling-rwa.net"
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="role-select">Target Engineering Node</label>
                  <select
                    id="role-select"
                    value={selectedRole}
                    onChange={e => setSelectedRole(e.target.value)}
                    className={styles.formSelect}
                  >
                    <option value="">Select a target role...</option>
                    {OPENINGS.map(pos => (
                      <option key={pos.id} value={pos.title}>{pos.title} ({pos.dept})</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="portfolio-field">Portfolio or Resume Link (URL)</label>
                  <input
                    type="url"
                    id="portfolio-field"
                    value={formData.resumeUrl}
                    onChange={e => setFormData(prev => ({ ...prev, resumeUrl: e.target.value }))}
                    placeholder="e.g. https://github.com/alexis-integrity"
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="payout-select">Preferred Compliance Payout Method</label>
                  <select
                    id="payout-select"
                    value={formData.paymentMethod}
                    onChange={e => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className={styles.formSelect}
                  >
                    <option value="ACH">Standard Payroll Direct Deposit</option>
                    <option value="Wire">International SWIFT Transfer</option>
                    <option value="USDC">USDC Stablecoin Settlement</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  disabled={submitting}
                  className={styles.submitBtn}
                >
                  {submitting ? 'DISPATCHING RECORD...' : 'DISPATCH APPLICATION PARAMETER'}
                </button>
              </form>
            )}
          </div>
        </section>

      </div>
    </div>
  )
}
