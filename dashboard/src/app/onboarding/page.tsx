'use client'

import { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function OnboardingRedirectInner() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const url = searchParams.get('url') || searchParams.get('domain') || ''
    const email = searchParams.get('email') || ''
    const query = new URLSearchParams()
    query.set('waitlist', 'true')
    query.set('source', 'onboarding')
    if (url) query.set('domain', url)
    if (email) query.set('email', email)
    
    router.replace(`/?${query.toString()}`)
  }, [router, searchParams])

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>
        REDIRECTING TO ECHELON INTERFACE...
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>
          INITIALIZING SECURE PORTAL...
        </div>
      </div>
    }>
      <OnboardingRedirectInner />
    </Suspense>
  )
}
