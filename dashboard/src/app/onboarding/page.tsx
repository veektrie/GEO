'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import styles from './onboarding.module.css'

const CMS_OPTIONS = [
  { id: 'webflow',   icon: '🌊', name: 'Webflow',   detail: 'API token: no plugin required' },
  { id: 'wordpress', icon: '🔵', name: 'WordPress', detail: 'REST API + Application Password' },
  { id: 'nextjs',    icon: '▲',  name: 'Next.js',   detail: 'Webhook endpoint in your repo' },
  { id: 'other',     icon: '⚙',  name: 'Custom API', detail: 'Any headless CMS via webhook' },
]

const STEPS = [
  { num: '01', label: 'Domain' },
  { num: '02', label: 'CMS' },
  { num: '03', label: 'Competitors' },
  { num: '04', label: 'Launch' },
]

function OnboardingInner() {
  const router      = useRouter()
  const searchParams = useSearchParams()

  const [step, setStep]         = useState(0)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  // Step 1 — Domain
  const [domain, setDomain]     = useState(searchParams.get('domain') || '')
  const [email, setEmail]       = useState(searchParams.get('email')  || '')
  const [password, setPassword] = useState('')

  // Step 2 — CMS
  const [cms, setCms]           = useState('')

  // Step 3 — Competitors
  const [competitors, setCompetitors] = useState([''])

  const next = () => { setError(''); setStep(s => Math.min(s + 1, 3)) }
  const prev = () => { setError(''); setStep(s => Math.max(s - 1, 0)) }

  function addCompetitor() {
    if (competitors.length < 5) setCompetitors(c => [...c, ''])
  }

  function removeCompetitor(i: number) {
    setCompetitors(c => c.filter((_, idx) => idx !== i))
  }

  function setCompetitorUrl(i: number, val: string) {
    setCompetitors(c => c.map((u, idx) => idx === i ? val : u))
  }

  function validateStep() {
    if (step === 0) {
      if (!domain.trim()) { setError('Please enter your website URL.'); return false }
      if (!email.trim())  { setError('Please enter your email address.'); return false }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); return false }
    }
    if (step === 1 && !cms) { setError('Please select your CMS.'); return false }
    if (step === 2 && !competitors.some(c => c.trim())) {
      setError('Add at least one competitor domain.'); return false
    }
    return true
  }

  function handleNext() {
    if (validateStep()) next()
  }

  async function handleLaunch() {
    setLoading(true)
    setError('')
    
    try {
      // 1. Sign up the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      })

      if (authError) throw authError
      if (!authData.user) throw new Error('Sign up failed.')

      // 2. Create profile in public.users (Supabase trigger might handle this, but let's be explicit if not)
      const { error: profileError } = await supabase
        .from('users')
        .insert([{ id: authData.user.id, email: authData.user.email }])
        .select()
      
      // If user already exists (e.g. from previous attempt), insert might fail. We can ignore or handle.
      // 3. Create the project
      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .insert([{
          user_id: authData.user.id,
          name: domain.replace(/https?:\/\//, ''),
          target_location: 'Global', // Default
          cms_type: cms,
          site_url: domain
        }])
        .select()
        .single()

      if (projectError) throw projectError

      // 4. Create competitor research entries
      const filledCompetitors = competitors.filter(c => c.trim())
      if (filledCompetitors.length > 0) {
        const researchRows = filledCompetitors.map(url => ({
          project_id: projectData.id,
          competitor_url: url
        }))
        const { error: researchError } = await supabase
          .from('competitor_research')
          .insert(researchRows)
        
        if (researchError) console.error('Failed to insert competitors:', researchError)
      }

      // 5. Store CMS info in a session or similar if needed, or just redirect
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'An error occurred during launch.')
    } finally {
      setLoading(false)
    }
  }

  const filledCompetitors = competitors.filter(c => c.trim())

  return (
    <div className={styles.page}>
      <div className={styles.card}>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoAccent}>Strata</span> Engine
          </div>
          <div className={styles.headerSub}>INITIALIZE YOUR AUTHORITY ENGINE</div>
        </div>

        {/* Progress */}
        <div className={styles.progress}>
          {STEPS.map((s, i) => (
            <div
              key={s.num}
              className={`${styles.progressStep} ${i < step ? styles.done : ''} ${i === step ? styles.active : ''}`}
            >
              <div className={styles.progressDot}>
                {i < step ? '✓' : s.num}
              </div>
            </div>
          ))}
        </div>

        {/* ── STEP 0: DOMAIN ── */}
        {step === 0 && (
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>Your Domain</div>
            <p className={styles.stepDesc}>Enter the website the engine will build authority for. This is where your articles will be deployed.</p>
            <div className={styles.field}>
              <label className={styles.label}>WEBSITE URL</label>
              <input
                className={styles.input}
                type="url"
                placeholder="https://yourwebsite.com"
                value={domain}
                onChange={e => setDomain(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>BUSINESS EMAIL</label>
              <input
                className={styles.input}
                type="email"
                placeholder="you@yourcompany.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>CREATE PASSWORD</label>
              <input
                className={styles.input}
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.btnRow}>
              <button className={styles.btnPrimary} onClick={handleNext}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 1: CMS ── */}
        {step === 1 && (
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>Your CMS</div>
            <p className={styles.stepDesc}>Select the platform the engine will deploy articles to. You can add more integrations later from your dashboard.</p>
            <div className={styles.cmsGrid}>
              {CMS_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  className={`${styles.cmsCard} ${cms === opt.id ? styles.cmsCardActive : ''}`}
                  onClick={() => setCms(opt.id)}
                >
                  <div className={styles.cmsIcon}>{opt.icon}</div>
                  <div className={styles.cmsName}>{opt.name}</div>
                  <div className={styles.cmsDetail}>{opt.detail}</div>
                </button>
              ))}
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.btnRow}>
              <button className={styles.btnGhost} onClick={prev}>← Back</button>
              <button className={styles.btnPrimary} onClick={handleNext} disabled={!cms}>Continue →</button>
            </div>
          </div>
        )}

        {/* ── STEP 2: COMPETITORS ── */}
        {step === 2 && (
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>Your Competitors</div>
            <p className={styles.stepDesc}>Add up to 5 competitor domains. The Vampire Pipeline will scan these to identify your unclaimed search intent.</p>
            <div className={styles.competitorList}>
              {competitors.map((url, i) => (
                <div key={i} className={styles.competitorRow}>
                  <span className={styles.competitorNum}>#{i + 1}</span>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="competitor.com"
                    value={url}
                    onChange={e => setCompetitorUrl(i, e.target.value)}
                    style={{ margin: 0 }}
                  />
                  {competitors.length > 1 && (
                    <button className={styles.removeBtn} onClick={() => removeCompetitor(i)}>✕</button>
                  )}
                </div>
              ))}
            </div>
            {competitors.length < 5 && (
              <button className={styles.addCompBtn} onClick={addCompetitor}>
                + Add another competitor
              </button>
            )}
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.btnRow}>
              <button className={styles.btnGhost} onClick={prev}>← Back</button>
              <button className={styles.btnPrimary} onClick={handleNext}>Continue →</button>
            </div>
          </div>
        )}

        {/* ── STEP 3: CONFIRM ── */}
        {step === 3 && (
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>Ready to Launch</div>
            <p className={styles.stepDesc}>Confirm your configuration. The engine will initialize your Vampire Extraction immediately after launch.</p>

            <div className={styles.confirmCard}>
              <div className={styles.confirmRow}>
                <span className={styles.confirmRowLabel}>DOMAIN</span>
                <span className={styles.confirmRowVal}>{domain}</span>
              </div>
              <div className={styles.confirmRow}>
                <span className={styles.confirmRowLabel}>EMAIL</span>
                <span className={styles.confirmRowVal}>{email}</span>
              </div>
              <div className={styles.confirmRow}>
                <span className={styles.confirmRowLabel}>CMS</span>
                <span className={`${styles.confirmRowVal} ${styles.accent}`}>{CMS_OPTIONS.find(c => c.id === cms)?.name}</span>
              </div>
              <div className={styles.confirmRow}>
                <span className={styles.confirmRowLabel}>COMPETITORS</span>
                <span className={styles.confirmRowVal}>{filledCompetitors.length} domain{filledCompetitors.length !== 1 ? 's' : ''} queued</span>
              </div>
              <div className={styles.confirmRow}>
                <span className={styles.confirmRowLabel}>FIRST EXTRACTION</span>
                <span className={`${styles.confirmRowVal} ${styles.accent}`}>Immediate</span>
              </div>
            </div>

            <div className={styles.btnRow}>
              <button className={styles.btnGhost} onClick={prev}>← Back</button>
              <button className={styles.btnPrimary} onClick={handleLaunch} disabled={loading}>
                {loading ? 'Initializing...' : 'Launch Engine ↗'}
              </button>
            </div>
            <p className={styles.legalNote}>
              By launching, you accept our{' '}
              <Link href="/terms">Terms of Service</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.{' '}
              First 2 articles are free. No card required.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>INITIALIZING ENGINE...</div>
      </div>
    }>
      <OnboardingInner />
    </Suspense>
  )
}
