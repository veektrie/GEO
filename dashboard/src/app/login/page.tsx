'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/?waitlist=true&source=login')
  }, [router])

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>
        REDIRECTING TO ECHELON INTERFACE...
      </div>
    </div>
  )
}
