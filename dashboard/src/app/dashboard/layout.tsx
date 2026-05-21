'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { DashboardProvider, useDashboard } from './DashboardContext'
import { supabase } from '@/lib/supabaseClient'
import styles from './dashboard.module.css'

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { engineOnline, credits, tenantInfo } = useDashboard()
  const pathname = usePathname()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const navItems = [
    { label: 'Overview', href: '/dashboard' },
    { label: 'Content Queue', href: '/dashboard/queue' },
    { label: 'CMS Connect', href: '/dashboard/connect' },
    { label: 'Tone Calibrator', href: '/dashboard/tones' },
    { label: 'Settings', href: '/dashboard/settings' },
  ]

  return (
    <div className={styles.layout}>
      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          STR<span className={styles.sidebarLogoAccent}>A</span>TA
        </div>
        
        <div className={styles.capacityCard}>
          <div className={styles.capacityLabel}>Credits Left</div>
          <div className={styles.capacityValue}>{credits}<span className={styles.capacityUnit}>articles</span></div>
          <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 16 }}>Get More Credits</button>
        </div>

        <nav className={styles.sidebarNav}>
          {navItems.map(({ label, href }) => {
            const isActive = pathname === href
            return (
              <Link key={label} href={href} className={`${styles.navItem} ${isActive ? styles.active : ''}`} style={isActive ? { color: 'var(--accent)', borderLeft: '2px solid var(--accent)' } : {}}>
                <span>{label}</span>
              </Link>
            )
          })}
        </nav>

        <div className={styles.engineStatus}>
          <div className={engineOnline ? `${styles.statusDot} ${styles.online}` : `${styles.statusDot} ${styles.offline}`} />
          <span>{engineOnline ? 'Engine Online' : 'Engine Offline'}</span>
        </div>
      </aside>

      {/* MAIN */}
      <main className={styles.main}>
        <header className={styles.topBar}>
          <div>
            <div className={styles.topBarSub}>
              welcome : {tenantInfo?.name || 'Vee Clothing Co'} · {tenantInfo?.location || 'Lagos'}
            </div>
            <h1 className={styles.topBarTitle}>Dashboard</h1>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className="label-upper" style={{ color: 'var(--accent)' }}>[PAYSTACK WEBHOOK ACTIVE]</span>
            <span className="label-upper" style={{ border: '1px solid var(--border)', padding: '6px 12px', borderRadius: '4px' }}>Operator Plan</span>
            <button className="btn btn-ghost btn-sm" onClick={handleSignOut}>Sign Out</button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </DashboardProvider>
  )
}
