'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import styles from '@/app/landing.module.css'

const NAV_ITEMS = [
  { label: 'GTM Engineering', href: '/services/gtm-engineering' },
  { label: 'The Engine',      href: '/pipeline' },
  { label: 'Pricing',         href: '/pricing'  },
  { label: 'Insights',        href: '/insights' },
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
      {/* ── Floating Single-Bar Glass Nav (1:1 Template Match) ── */}
      <nav className={styles.glassNavWrapper} aria-label="Main Navigation">
        <div className={styles.glassBarInner}>
          
          {/* Brand Logo & Name */}
          <Link href="/" className={styles.glassBrandLink} aria-label="Strata Home">
            <Image
              src="/logo.jpeg"
              alt="Strata Logo"
              width={34}
              height={34}
              style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }}
            />
            <span className={styles.glassBrandName}>Strata</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className={`${styles.glassNavLinks} ${styles.navDesktopOnly}`}>
            {NAV_ITEMS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`${styles.glassNavLinkItem} ${pathname === href ? styles.glassNavLinkActive : ''}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right Group: High-Contrast White CTA */}
          <div className={`${styles.glassRightGroup} ${styles.navDesktopOnly}`}>
            <Link 
              href="/services/gtm-engineering" 
              className={styles.glassCtaWhite}
            >
              Contact Now
            </Link>
          </div>

          {/* Mobile: Hamburger Button */}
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
      </nav>

      {/* ── Mobile Sheet ── */}
      {menuOpen && (
        <div className={styles.navMobileSheet}>
          <button
            className={styles.navMobileClose}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>

          <div className={styles.navMobileSheetLogo}>
            <Image
              src="/logo.jpeg"
              alt="Strata Logo"
              width={34}
              height={34}
              style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }}
            />
            <span className={styles.glassBrandName} style={{ fontSize: 24 }}>Strata</span>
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
              href="/services/gtm-engineering" 
              className={`${styles.navMobileBtn} ${styles.navMobileBtnPrimary}`} 
              onClick={() => setMenuOpen(false)}
            >
              Contact Now ↗
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
