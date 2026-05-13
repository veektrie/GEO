'use client'
import { Suspense } from 'react'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import styles from './onboarding.module.css'

const STEPS = ['Account', 'Your Website', 'Target City', 'Billing']

// Inner component uses useSearchParams — must be inside Suspense
function OnboardingInner() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState(searchParams.get('email') || '')
  const [password, setPassword] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [city, setCity] = useState('')

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1))
  const prev = () => setStep(s => Math.max(s - 1, 0))

  async function handleAuth() {
    if (!email || !password) { setError('Please enter email and password.'); return }
    setLoading(true); setError('')
    // Mock: just proceed
    await new Promise(r => setTimeout(r, 400))
    setLoading(false)
    next()
  }

  async function handleFinish() {
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    setLoading(false)
    router.push('/dashboard')
  }

  function handlePaystack() {
    // Skip billing in dev/demo mode
    handleFinish()
  }

  const stepValid = [email && password, websiteUrl, city, true]

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.logo}><span className="gradient-text">GEO</span> Engine</span>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>Setup your authority engine in 2 minutes</p>
        </div>

        <div className={styles.progress}>
          {STEPS.map((s, i) => (
            <div key={s} className={`${styles.step} ${i < step ? styles.done : ''} ${i === step ? styles.active : ''}`}>
              <div className={styles.stepDot}>{i < step ? '✓' : i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className={styles.stepContent}>
            <h2 className="heading-md">Create your account</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4, marginBottom: 24 }}>
              Access is powered by Supabase Auth — enterprise-grade security.
            </p>
            <div className={styles.field}>
              <label className="label">Email address</label>
              <input className="input" type="email" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className={styles.field}>
              <label className="label">Password</label>
              <input className="input" type="password" placeholder="min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={handleAuth} disabled={loading || !stepValid[0]}>
              {loading ? <span className="spinner" /> : 'Continue →'}
            </button>
          </div>
        )}

        {step === 1 && (
          <div className={styles.stepContent}>
            <h2 className="heading-md">Your website URL</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4, marginBottom: 24 }}>
              This is the domain the engine will build authority for and deploy articles to.
            </p>
            <div className={styles.field}>
              <label className="label">Website URL</label>
              <input className="input" type="url" placeholder="https://yourwebsite.com" value={websiteUrl} onChange={e => setWebsiteUrl(e.target.value)} />
            </div>
            <div className={styles.btnRow}>
              <button className="btn btn-ghost" onClick={prev}>← Back</button>
              <button className="btn btn-primary" onClick={next} disabled={!stepValid[1]}>Continue →</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepContent}>
            <h2 className="heading-md">Target city or region</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4, marginBottom: 24 }}>
              The engine will dominate local search in this area first. You can add more later.
            </p>
            <div className={styles.field}>
              <label className="label">Primary target location</label>
              <input className="input" type="text" placeholder="e.g. Lagos, Abuja, New York..." value={city} onChange={e => setCity(e.target.value)} />
            </div>
            <div className={styles.btnRow}>
              <button className="btn btn-ghost" onClick={prev}>← Back</button>
              <button className="btn btn-primary" onClick={next} disabled={!stepValid[2]}>Continue →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className={styles.stepContent}>
            <h2 className="heading-md">Start building authority</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4, marginBottom: 24 }}>
              Your first 2 articles are free. Add credits to keep the engine running.
            </p>
            <div className={styles.planCard}>
              <div className={styles.planHeader}>
                <div>
                  <p className="heading-sm">Starter Pack</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>10 authority articles · Deploy to any CMS</p>
                </div>
                <span className="metric-num">$50</span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
                {['10 article credits', 'Competitor analysis', 'WordPress / Webflow deploy', 'Self-healing links'].map(f => (
                  <li key={f} style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--green)' }}>✓</span>{f}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.btnRow} style={{ marginTop: 24 }}>
              <button className="btn btn-ghost" onClick={prev}>← Back</button>
              <button className="btn btn-primary" onClick={handlePaystack} disabled={loading}>
                {loading ? <span className="spinner" /> : 'Pay & Launch Engine →'}
              </button>
            </div>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, marginTop: 12 }}>
              Secured by Paystack · Demo mode — billing skipped
            </p>
            <button className={styles.skipBtn} onClick={handleFinish} disabled={loading}>Skip for now →</button>
          </div>
        )}
      </div>
    </div>
  )
}

// Wrap in Suspense — required by Next.js 15 for any component using useSearchParams
export default function OnboardingPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <span className="spinner" style={{ width: 32, height: 32 }} />
      </div>
    }>
      <OnboardingInner />
    </Suspense>
  )
}
