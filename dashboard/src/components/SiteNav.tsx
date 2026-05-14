'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import styles from '@/app/landing.module.css'

const NAV_ITEMS = [
  { label: 'Paradigm', href: '/paradigm' },
  { label: 'Pipeline', href: '/pipeline' },
  { label: 'Proof',    href: '/proof'    },
  { label: 'Pricing',  href: '/pricing'  },
]

export default function SiteNav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <div className={styles.glassNavWrapper}>
      {/* Top row — logo + CTAs */}
      <div className={styles.glassNavTop}>
        <div className={styles.glassNavTopLeft}>
          <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className={styles.glassLogo}>
              STR<span className={styles.logoAccent}>A</span>TA
            </span>
          </Link>
        </div>

        {/* Desktop right CTAs */}
        <div className={`${styles.glassNavTopRight} ${styles.navDesktopOnly}`}>
          <Link href="/login"      className={styles.glassCtaLink}>Sign In</Link>
          <Link href="/onboarding" className={styles.glassCtaPrimary}>Initialize Engine</Link>
        </div>

        {/* Mobile: hamburger button */}
        <button
          className={styles.navHamburger}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`${styles.navHamburgerBar} ${menuOpen ? styles.navHamburgerBarOpen1 : ''}`} />
          <span className={`${styles.navHamburgerBar} ${menuOpen ? styles.navHamburgerBarOpen2 : ''}`} />
          <span className={`${styles.navHamburgerBar} ${menuOpen ? styles.navHamburgerBarOpen3 : ''}`} />
        </button>
      </div>

      {/* Desktop: bottom pill nav */}
      <div className={`${styles.glassNavBottom} ${styles.navDesktopOnly}`}>
        {NAV_ITEMS.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className={`${styles.glassNavItem} ${pathname === href ? styles.glassNavItemActive : ''}`}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Mobile: full-screen dropdown sheet */}
      {menuOpen && (
        <div className={styles.navMobileSheet}>
          <nav className={styles.navMobileLinks}>
            {NAV_ITEMS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`${styles.navMobileLink} ${pathname === href ? styles.navMobileLinkActive : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className={styles.navMobileLinkLabel}>{label}</span>
                <span className={styles.navMobileLinkArrow}>↗</span>
              </Link>
            ))}
          </nav>
          <div className={styles.navMobileFooter}>
            <Link href="/login"      className={styles.navMobileBtn} onClick={() => setMenuOpen(false)}>Sign In</Link>
            <Link href="/onboarding" className={`${styles.navMobileBtn} ${styles.navMobileBtnPrimary}`} onClick={() => setMenuOpen(false)}>Initialize Engine ↗</Link>
          </div>
        </div>
      )}
    </div>
  )
}
