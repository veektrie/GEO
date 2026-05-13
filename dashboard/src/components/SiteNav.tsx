'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from '@/app/landing.module.css'

const NAV_ITEMS = [
  { label: 'Paradigm', hash: 'paradigm' },
  { label: 'Pipeline', hash: 'pipeline' },
  { label: 'Proof',    hash: 'proof'    },
  { label: 'Pricing',  hash: 'pricing'  },
]

export default function SiteNav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [activeNav, setActiveNav] = useState('paradigm')

  // Build the correct href — on non-home pages prefix with /
  function navHref(hash: string) {
    return isHome ? `#${hash}` : `/#${hash}`
  }

  return (
    <div className={styles.glassNavWrapper}>
      <div className={styles.glassNavTop}>
        <div className={styles.glassNavTopLeft}>
          {/* Keep identical markup to the original — span, not Link, to preserve styling */}
          <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className={styles.glassLogo}>
              STR<span className={styles.logoAccent}>A</span>TA
            </span>
          </Link>
        </div>
        <div className={styles.glassNavTopRight}>
          <Link href="/login"      className={styles.glassCtaLink}>Sign In</Link>
          <Link href="/onboarding" className={styles.glassCtaPrimary}>Initialize Engine</Link>
        </div>
      </div>

      <div className={styles.glassNavBottom}>
        {NAV_ITEMS.map(({ label, hash }) => (
          <a
            key={hash}
            href={navHref(hash)}
            onClick={() => isHome && setActiveNav(hash)}
            className={`${styles.glassNavItem} ${isHome && activeNav === hash ? styles.glassNavItemActive : ''}`}
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  )
}
