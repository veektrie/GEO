'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import styles from './login.module.css'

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

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  useEffect(() => {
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
  }, [router])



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
      <div className={styles.inner}>
        <div className={styles.rule} />
        <p className={styles.kicker}>CLIENT ACCESS</p>
        <h1 className={styles.title}>
          Client
          <br />
          <span className={styles.slab}>access.</span>
        </h1>
        <p className={styles.sub}>
          Agreed client workspaces only. This is not a public self-serve product.
        </p>

        <div className={styles.grid}>
          <div className={styles.art} aria-hidden="true">
            <div className={styles.layers}>
              <div className={`${styles.layer} ${styles.l1}`} />
              <div className={`${styles.layer} ${styles.l2}`} />
              <div className={`${styles.layer} ${styles.l3}`} />
              <div className={`${styles.layer} ${styles.l4}`} />
            </div>
            <h2>Your system, in your accounts.</h2>
            <p>Documentation, records and workflows stay with your team.</p>
          </div>

          <div className={styles.panel}>
            <h2>Sign in</h2>
            <p className={styles.panelSub}>Use the email agreed for your workspace.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleLogin()
              }}
            >
              <div className={styles.field}>
                <label htmlFor="login-email">EMAIL</label>
                <input
                  id="login-email"
                  className={styles.input}
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="login-password">PASSWORD</label>
                <div className={styles.inputWrap}>
                  <input
                    id="login-password"
                    className={styles.input}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className={styles.eye}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              {error && (
                <p className={styles.error} role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className={styles.submit} disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <p className={styles.small}>
              Need access or a password reset?{' '}
              <a href="mailto:adugbovictory@aeostrata.com">Contact Strata</a>.
            </p>
          </div>
        </div>
      </div>

      <section className={styles.dark}>
        <div className={styles.darkInner}>
          <div className={styles.rule} />
          <h2>Not a client yet?</h2>
          <p className={styles.sub}>Start with the written teardown of your pipeline.</p>
          <Link href="/#diagnostic-form" className={styles.cta}>
            Request a GTM teardown
          </Link>
        </div>
      </section>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className={styles.loading}>LOADING...</div>}>
      <LoginContent />
    </Suspense>
  )
}
