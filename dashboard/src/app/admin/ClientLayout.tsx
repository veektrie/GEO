'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAdminAuth } from '@/lib/useAdminAuth'
import CommandPalette from './CommandPalette'
import styles from './admin.module.css'

const NAV = [
  { label: 'Intelligence Monitor', href: '/admin/monitor', icon: '◈' },
  { label: 'Tenant Control',       href: '/admin/tenants',  icon: '⬡' },
  { label: 'Graph Auditor',        href: '/admin/graph',    icon: '⬢' },
  { label: 'Tone Engine',          href: '/admin/tones',    icon: '◎' },
  { label: 'Infrastructure',       href: '/admin/infrastructure', icon: '⬟' },
  { label: 'Recruitment',          href: '/admin/recruitment',   icon: '◉' },
  { label: 'Waitlist Inbox',       href: '/admin/waitlist',      icon: '✉' },
]


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { loading, isAdmin } = useAdminAuth()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (loading) {
    return (
      <div className={styles.bootScreen}>
        <div className={styles.bootLogo}>
          <Image src="/strata-logo-horizontal-white.svg" alt="Strata" width={120} height={31} style={{ objectFit: 'contain', display: 'block' }} />
        </div>
        <div className={styles.bootSubtitle}>ADMIN COMMAND CENTER</div>
        <div className={styles.bootBar}>
          <div className={styles.bootBarFill} />
        </div>
        <div className={styles.bootLabel}>Verifying clearance level...</div>
      </div>
    )
  }

  if (!isAdmin) return null

  return (
    <div className={`${styles.shell} ${sidebarOpen ? styles.sidebarExpanded : styles.sidebarCollapsed}`}>
      {/* ── SIDEBAR ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.adminLogo}>
            <Image
              src="/strata-logo-horizontal-white.svg"
              alt="Strata"
              width={100}
              height={26}
              style={{ objectFit: 'contain', display: 'block' }}
              priority
            />
          </div>
          <div className={styles.adminBadge}>ADMIN</div>
        </div>

        <div className={styles.sidebarDivider} />

        <nav className={styles.sidebarNav}>
          <div className={styles.navGroup}>MISSION CONTROL</div>
          {NAV.map(({ label, href, icon }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`${styles.navItem} ${active ? styles.navItemActive : ''}`}
                style={{ position: 'relative' }}
              >
                {active && (
                  <motion.div
                    layoutId="adminActiveNav"
                    className={styles.navActiveBackground}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={styles.navIcon} style={{ zIndex: 2 }}>{icon}</span>
                <span className={styles.navLabel} style={{ zIndex: 2 }}>{label}</span>
                {active && <span className={styles.navActivePip} style={{ zIndex: 2 }} />}
              </Link>
            )
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.footerStatus}>
            <span className={styles.liveDot} />
            <span>ENGINE LIVE</span>
          </div>
          <Link href="/dashboard" className={styles.footerLink}>
            ← User Dashboard
          </Link>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className={styles.main}>
        <header className={styles.topbar}>
          <button
            className={styles.sidebarToggle}
            onClick={() => setSidebarOpen(o => !o)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? '◁' : '▷'}
          </button>
          <div className={styles.topbarBreadcrumb}>
            STRATA / ADMIN / {pathname.split('/').filter(Boolean).slice(1).join(' / ').toUpperCase()}
          </div>
          <div className={styles.topbarRight}>
            <span className={styles.topbarClock} suppressHydrationWarning>
              {new Date().toLocaleTimeString('en-US', { hour12: false })} UTC+1
            </span>
          </div>
        </header>

        <div className={styles.pageContent}>
          <CommandPalette />
          {children}
        </div>
      </div>
    </div>
  )
}
