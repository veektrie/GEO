'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import styles from '../onboarding/onboarding.module.css'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin() {
    if (!email || !password) { setError('Enter your credentials.'); return }
    setLoading(true); setError('')
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        setError(error.message)
      } else if (data.session) {
        router.push('/dashboard')
      }
    } catch (err: any) {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.logo}><span className="gradient-text">GEO</span> Engine</span>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>Sign in to your account</p>
        </div>
        <div className={styles.stepContent}>
          <div className={styles.field}>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          <div className={styles.field}>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="Your password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} onClick={handleLogin} disabled={loading}>
            {loading ? <span className="spinner" /> : 'Sign In →'}
          </button>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            No account?{' '}
            <Link href="/onboarding" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Get started free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
