'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import styles from '@/app/landing.module.css'

const NAV_ITEMS = [
  { label: 'Paradigm', href: '/paradigm' },
  { label: 'Pipeline', href: '/pipeline' },
  { label: 'Proof',    href: '/proof'    },
  { label: 'Insights', href: '/insights' },
  { label: 'Pricing',  href: '/pricing'  },
  { label: 'GTM',      href: '/services/gtm-engineering' },
]

interface SiteNavProps {
  onOpenWaitlist?: () => void
}

export default function SiteNav({ onOpenWaitlist }: SiteNavProps) {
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
    <>
      {/* ── Fixed nav pill ── */}
      <div className={styles.glassNavWrapper}>
        {/* Top row — logo + CTAs */}
        <div className={styles.glassNavTop}>
          <div className={styles.glassNavTopLeft}>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Image
                src="/logo.jpeg"
                alt="Strata"
                width={36}
                height={36}
                style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }}
                priority
              />
            </Link>
          </div>

          {/* Desktop right CTAs */}
          <div className={`${styles.glassNavTopRight} ${styles.navDesktopOnly}`}>
            <Link 
              href="/login?bypass=true"      
              className={styles.glassCtaLink}
            >
              Sign In
            </Link>
            <Link 
              href="/onboarding" 
              className={styles.glassCtaPrimary}
              onClick={(e) => {
                if (onOpenWaitlist) {
                  e.preventDefault()
                  onOpenWaitlist()
                }
              }}
            >
              Join Waitlist
            </Link>
          </div>

          {/* Mobile: hamburger / close button */}
          <button
            className={`${styles.navHamburger} ${menuOpen ? styles.navHamburgerActive : ''}`}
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
      </div>

      {/* ── Mobile sheet ── */}
      {menuOpen && (
        <div className={styles.navMobileSheet}>
          {/* Close button fixed top-right */}
          <button
            className={styles.navMobileClose}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>

          {/* Strata logo inside sheet */}
          <div className={styles.navMobileSheetLogo}>
            <Image
              src="/logo.jpeg"
              alt="Strata"
              width={44}
              height={44}
              style={{ objectFit: 'contain', display: 'block', borderRadius: 8 }}
            />
          </div>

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
            <Link 
              href="/login?bypass=true"      
              className={styles.navMobileBtn} 
              onClick={() => setMenuOpen(false)}
            >
              Sign In
            </Link>
            <Link 
              href="/onboarding" 
              className={`${styles.navMobileBtn} ${styles.navMobileBtnPrimary}`} 
              onClick={(e) => {
                setMenuOpen(false)
                if (onOpenWaitlist) {
                  e.preventDefault()
                  onOpenWaitlist()
                }
              }}
            >
              Join Waitlist ↗
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
