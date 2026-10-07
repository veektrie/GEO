'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import styles from '@/app/landing.module.css'

// ── Non-services nav items ────────────────────────────────────────────────────
const OTHER_NAV = [
  { label: 'The Engine', href: '/pipeline'  },
  { label: 'Pricing',    href: '/pricing'   },
  { label: 'Insights',   href: '/insights'  },
]

// ── Services dropdown data ────────────────────────────────────────────────────
const GTM_LINKS = [
  { label: 'GTM Engineering',        href: '/services/gtm-engineering',                          desc: 'Full-stack revenue architecture' },
  { label: 'Diagnostic Audit',       href: '/services/gtm-engineering/diagnostic',               desc: 'Forensic commercial baseline' },
  { label: 'GTM & RevOps Engine',    href: '/services/gtm-engineering/revenue-systems',          desc: 'CRM, pipeline & sales ops' },
  { label: 'Positioning & Narrative',href: '/services/gtm-engineering/positioning-messaging',    desc: 'Defensible category claim' },
  { label: 'Acquisition Velocity',   href: '/services/gtm-engineering/acquisition-partnerships', desc: 'Outbound & partner systems' },
]

const STUDIO_LINKS = [
  { label: 'Launch Studio',         href: '/services/launch-studio',                     desc: 'Your founding team, first 90 days', isNew: true },
  { label: 'Web Presence Build',    href: '/services/launch-studio/web-presence',        desc: 'Production-ready business website', isNew: true },
  { label: 'MVP Development',       href: '/services/launch-studio/mvp-build',           desc: 'Web · Mobile · Fintech · Web3', isNew: true },
  { label: 'GTM Research',          href: '/services/launch-studio/gtm-research',        desc: 'ICP, market & channel intelligence', isNew: true },
  { label: 'Launch Execution',      href: '/services/launch-studio/launch-execution',    desc: 'First 100 customers & market entry', isNew: true },
]

interface SiteNavProps {
  onOpenWaitlist?: () => void
}

export default function SiteNav({ onOpenWaitlist }: SiteNavProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); setDropOpen(false) }, [pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const servicesActive =
    pathname.startsWith('/services/gtm-engineering') ||
    pathname.startsWith('/services/launch-studio')

  return (
    <>
      {/* ── Floating Glass Nav Bar ── */}
      <nav className={styles.glassNavWrapper} aria-label="Main Navigation">
        <div className={styles.glassBarInner}>

          {/* Brand */}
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

          {/* Desktop Links */}
          <div className={`${styles.glassNavLinks} ${styles.navDesktopOnly}`}>

            {/* Services Dropdown */}
            <div className={styles.navDropdownWrapper} ref={dropRef}>
              <button
                className={`${styles.navDropdownTrigger} ${dropOpen ? styles.navDropdownTriggerOpen : ''} ${servicesActive ? styles.glassNavLinkActive : ''}`}
                onClick={() => setDropOpen(o => !o)}
                aria-expanded={dropOpen}
                aria-haspopup="true"
              >
                Services
                <svg className={styles.navDropdownChevron} viewBox="0 0 12 12" fill="none" style={{ transform: dropOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}>
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {dropOpen && (
                <div className={styles.navDropdownPanel} role="menu">
                  {/* GTM Engineering column label */}
                  <div className={styles.navDropdownColLabel}>GTM Engineering</div>
                  {/* Launch Studio column label */}
                  <div className={styles.navDropdownColLabel}>
                    Launch Studio
                    <span className={styles.navDropdownBadge} style={{ marginLeft: 6 }}>NEW</span>
                  </div>

                  {/* GTM column */}
                  <div className={styles.navDropdownCol}>
                    {GTM_LINKS.map(link => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={styles.navDropdownItem}
                        role="menuitem"
                        onClick={() => setDropOpen(false)}
                      >
                        <span className={styles.navDropdownItemTitle}>{link.label}</span>
                        <span className={styles.navDropdownItemDesc}>{link.desc}</span>
                      </Link>
                    ))}
                  </div>

                  {/* Studio column */}
                  <div className={styles.navDropdownCol}>
                    {STUDIO_LINKS.map(link => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={styles.navDropdownItem}
                        role="menuitem"
                        onClick={() => setDropOpen(false)}
                      >
                        <span className={styles.navDropdownItemTitle}>
                          {link.label}
                          {link.isNew && (
                            <span className={styles.navDropdownBadge}>NEW</span>
                          )}
                        </span>
                        <span className={styles.navDropdownItemDesc}>{link.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Other nav links */}
            {OTHER_NAV.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`${styles.glassNavLinkItem} ${pathname === href ? styles.glassNavLinkActive : ''}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className={`${styles.glassRightGroup} ${styles.navDesktopOnly}`}>
            <a href="mailto:adugbovictory@aeostrata.com" className={styles.glassCtaWhite}>
              Contact Now
            </a>
          </div>

          {/* Mobile Hamburger */}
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
            <Image src="/logo.jpeg" alt="Strata Logo" width={34} height={34} style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }} />
            <span className={styles.glassBrandName} style={{ fontSize: 24 }}>Strata</span>
          </div>

          <nav className={styles.navMobileLinks}>

            {/* GTM Engineering group */}
            <div className={styles.navMobileServiceGroup}>
              <div className={styles.navMobileServiceGroupLabel}>GTM Engineering</div>
              {GTM_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={styles.navMobileServiceLink}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{label}</span>
                  <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>↗</span>
                </Link>
              ))}
            </div>

            {/* Launch Studio group */}
            <div className={styles.navMobileServiceGroup}>
              <div className={styles.navMobileServiceGroupLabel}>
                Launch Studio
                <span className={styles.navDropdownBadge} style={{ marginLeft: 8 }}>NEW</span>
              </div>
              {STUDIO_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={styles.navMobileServiceLink}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{label}</span>
                  <span style={{ fontSize: 16, color: 'var(--accent)' }}>↗</span>
                </Link>
              ))}
            </div>

            {/* Other links */}
            {OTHER_NAV.map(({ label, href }) => (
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
            <a
              href="mailto:adugbovictory@aeostrata.com"
              className={`${styles.navMobileBtn} ${styles.navMobileBtnPrimary}`}
            >
              Contact Now ↗
            </a>
          </div>
        </div>
      )}
    </>
  )
}
