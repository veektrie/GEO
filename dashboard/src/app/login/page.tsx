'use client'

import { useState, useEffect, Suspense } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import styles from '../onboarding/onboarding.module.css'

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  )
}

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const bypass = searchParams.get('bypass') === 'true' || searchParams.get('auth') === 'true'

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  useEffect(() => {
    if (!bypass) {
      router.replace('/?waitlist=true&source=login')
    } else {
      // Auto-redirect if they already have an active session
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          // Set cookie manually in case it is missing on server-side requests
          document.cookie = 'sb-auth-token=' + encodeURIComponent(JSON.stringify(session)) + '; path=/; max-age=604800; SameSite=Lax; Secure'
          supabase
            .from('users')
            .select('role')
            .eq('id', session.user.id)
            .single()
            .then(({ data: userData }) => {
              if (userData?.role === 'admin') {
                window.location.href = '/admin'
              } else {
                window.location.href = '/dashboard'
              }
            })
        }
      })
    }
  }, [bypass, router])

  if (!bypass) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>
          REDIRECTING TO ECHELON INTERFACE...
        </div>
      </div>
    )
  }

  async function handleLogin() {
    if (!email || !password) { setError('Enter your credentials.'); return }
    setLoading(true); setError('')
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError(error.message)
      } else if (data.session) {
        // Set cookie manually in case it is missing on server-side requests
        document.cookie = 'sb-auth-token=' + encodeURIComponent(JSON.stringify(data.session)) + '; path=/; max-age=604800; SameSite=Lax; Secure'
        
        // Fetch user's role to determine correct redirect target
        const { data: userData } = await supabase
          .from('users')
          .select('role')
          .eq('id', data.session.user.id)
          .single()

        if (userData?.role === 'admin') {
          window.location.href = '/admin'
        } else {
          window.location.href = '/dashboard'
        }
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
            <Image
              src="/logo-dark.jpeg"
              alt="Strata"
              width={120}
              height={40}
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>Sign in to your account</p>
        </div>

        <div className={styles.stepContent}>
          {/* Email */}
          <div className={styles.field}>
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
          </div>

          {/* Password with eye toggle */}
          <div className={styles.field}>
            <label className="label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 0,
                  transition: 'color 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>

          {error && <p className={styles.error} style={{ marginBottom: 16 }}>{error}</p>}

          <button
            className="btn btn-primary"
            style={{ 
              width: '100%', 
              justifyContent: 'center', 
              marginTop: 12, 
              marginBottom: 20,
              height: 44
            }}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ marginRight: 8 }} />
                Signing In...
              </>
            ) : (
              'Sign In ↗'
            )}
          </button>

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, marginTop: 8 }}>
            No account?{' '}
            <Link href="/onboarding" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              Get started free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>
          LOADING SECURE PORTAL...
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  )
}
