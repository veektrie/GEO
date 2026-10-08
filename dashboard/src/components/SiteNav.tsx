'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import styles from '@/app/landing.module.css'

// ── Types ─────────────────────────────────────────────────────────────────────

type NavDropdownKey = 'services' | 'engine' | 'pricing' | 'insights' | null

interface DropdownItem {
  label: string
  desc: string
  href: string
  isNew?: boolean
  badge?: string
  isAction?: boolean
}

interface DropdownColumn {
  colLabel: string
  colBadge?: string
  items: DropdownItem[]
}

interface DropdownMenuConfig {
  key: NavDropdownKey
  label: string
  align?: 'center' | 'left' | 'right'
  isActive: (pathname: string) => boolean
  cols: [DropdownColumn, DropdownColumn]
}

// ── Dropdown Menus Data ───────────────────────────────────────────────────────

const NAV_DROPDOWNS: DropdownMenuConfig[] = [
  {
    key: 'services',
    label: 'Services',
    align: 'left',
    isActive: (p) => p.startsWith('/services'),
    cols: [
      {
        colLabel: 'GTM Engineering',
        items: [
          { label: 'GTM Engineering', href: '/services/gtm-engineering', desc: 'Full-stack revenue architecture' },
          { label: 'Diagnostic Audit', href: '/services/gtm-engineering/diagnostic', desc: 'Forensic commercial baseline' },
          { label: 'GTM & RevOps Engine', href: '/services/gtm-engineering/revenue-systems', desc: 'CRM, pipeline & sales ops' },
          { label: 'Positioning & Narrative', href: '/services/gtm-engineering/positioning-messaging', desc: 'Defensible category claim' },
          { label: 'Acquisition Velocity', href: '/services/gtm-engineering/acquisition-partnerships', desc: 'Outbound & partner systems' },
        ],
      },
      {
        colLabel: 'Launch Studio',
        colBadge: 'NEW',
        items: [
          { label: 'Launch Studio', href: '/services/launch-studio', desc: 'Your founding team, first 90 days', isNew: true },
          { label: 'Web Presence Build', href: '/services/launch-studio/web-presence', desc: 'Production-ready business website', isNew: true },
          { label: 'MVP Development', href: '/services/launch-studio/mvp-build', desc: 'Web · Mobile · Fintech · Web3', isNew: true },
          { label: 'GTM Research', href: '/services/launch-studio/gtm-research', desc: 'ICP, market & channel intelligence', isNew: true },
          { label: 'Launch Execution', href: '/services/launch-studio/launch-execution', desc: 'First 100 customers & market entry', isNew: true },
        ],
      },
    ],
  },
  {
    key: 'engine',
    label: 'The Engine',
    align: 'center',
    isActive: (p) => p === '/pipeline' || p === '/paradigm' || p.startsWith('/proof'),
    cols: [
      {
        colLabel: 'Autonomous Architecture',
        items: [
          { label: 'The 6-Layer Pipeline', href: '/pipeline', desc: 'Autonomous extraction, verification & CMS deployment' },
          { label: 'The AEO Paradigm', href: '/paradigm', desc: 'From legacy SEO to generative answer engines' },
          { label: 'Semantic Triplet Graph', href: '/pipeline#step-02', desc: 'Multi-model consensus fact verification' },
          { label: 'Headless CMS Webhooks', href: '/pipeline#step-04', desc: 'Zero-touch automated schema publishing' },
        ],
      },
      {
        colLabel: 'Evidence & Proof',
        colBadge: 'LIVE',
        items: [
          { label: 'Citation Proof Engine', href: '/proof', desc: 'Live tracker across Google, Perplexity & ChatGPT', badge: 'LIVE' },
          { label: 'Case Studies Library', href: '/proof/case-studies', desc: 'Forensic teardowns of category conquest' },
          { label: 'Self-Generated Receipt', href: '/proof/case-studies/self-generated-receipt', desc: 'Zero-to-one B2B SaaS citation ramp' },
          { label: 'RWA Authority Blueprint', href: '/proof/case-studies/rwa-blueprint', desc: 'Dominance in tokenized finance category' },
        ],
      },
    ],
  },
  {
    key: 'pricing',
    label: 'Pricing',
    align: 'center',
    isActive: (p) => p === '/pricing' || p === '/services/gtm-engineering/engagement-models',
    cols: [
      {
        colLabel: 'Software Platform Plans',
        items: [
          { label: 'Platform Subscriptions', href: '/pricing', desc: 'Growth Architect ($1,500/mo) & Sovereign tiers' },
          { label: 'Reserve Engine Allocation', href: '#waitlist', desc: 'Dedicated crawler threads & cluster compute', isAction: true },
          { label: 'Interactive Scope Estimator', href: '/services/launch-studio#estimator', desc: 'Estimate deliverables, sprints & retainers' },
        ],
      },
      {
        colLabel: 'Commercial Practice',
        items: [
          { label: 'Engagement Models', href: '/services/gtm-engineering/engagement-models', desc: 'Fractional squads, diagnostic sprints & builds' },
          { label: 'GTM Diagnostic Audit', href: '/services/gtm-engineering/diagnostic', desc: '3-week forensic pipeline baseline' },
          { label: 'Enterprise Sovereign SLA', href: 'mailto:sales@aeostrata.com', desc: 'Custom data rooms & dedicated architects' },
        ],
      },
    ],
  },
  {
    key: 'insights',
    label: 'Insights',
    align: 'right',
    isActive: (p) => p.startsWith('/insights') || p === '/docs' || p === '/careers' || p === '/privacy',
    cols: [
      {
        colLabel: 'Research & Publications',
        items: [
          { label: 'Research Publications', href: '/insights', desc: 'Technical papers on AEO, LLMs & revenue systems' },
          { label: 'Answer Engine Mechanics', href: '/insights', desc: 'Reverse-engineering AI citation algorithms' },
          { label: 'RevOps Engineering', href: '/insights', desc: 'Pipeline teardowns for technical founders' },
        ],
      },
      {
        colLabel: 'Docs & Organization',
        items: [
          { label: 'System Documentation', href: '/docs', desc: 'API architecture, schemas & webhook guides' },
          { label: 'Careers at Strata', href: '/careers', desc: 'Join our engineering & GTM practice squads' },
          { label: 'Security & Protocol', href: '/privacy', desc: 'Data isolation & cryptographic proof standards' },
        ],
      },
    ],
  },
]

interface SiteNavProps {
  onOpenWaitlist?: () => void
}

export default function SiteNav({ onOpenWaitlist }: SiteNavProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<NavDropdownKey>(null)
  const navRef = useRef<HTMLDivElement>(null)

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close dropdown on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      {/* ── Floating Glass Nav Bar ── */}
      <nav className={styles.glassNavWrapper} aria-label="Main Navigation">
        <div className={styles.glassBarInner} ref={navRef}>

          {/* Brand Logo (Text removed per user instruction) */}
          <Link href="/" className={styles.glassBrandLink} aria-label="Strata Home">
            <Image
              src="/logo.jpeg"
              alt="Strata Logo"
              width={34}
              height={34}
              style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }}
            />
          </Link>

          {/* Desktop Links (All 4 Dropdowns) */}
          <div className={`${styles.glassNavLinks} ${styles.navDesktopOnly}`}>
            {NAV_DROPDOWNS.map((menu) => {
              const isOpen = activeDropdown === menu.key
              const isSectionActive = menu.isActive(pathname)

              return (
                <div key={menu.key} className={styles.navDropdownWrapper}>
                  {/* Trigger Button */}
                  <button
                    className={`${styles.navDropdownTrigger} ${isOpen ? styles.navDropdownTriggerOpen : ''} ${isSectionActive ? styles.glassNavLinkActive : ''}`}
                    onClick={() => setActiveDropdown(curr => (curr === menu.key ? null : menu.key))}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    type="button"
                  >
                    {menu.label}
                    <svg
                      className={styles.navDropdownChevron}
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                      aria-hidden="true"
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {/* Dropdown Panel */}
                  {isOpen && (
                    <div
                      className={`${styles.navDropdownPanel} ${
                        menu.align === 'right'
                          ? styles.navDropdownPanelAlignRight
                          : menu.align === 'left'
                          ? styles.navDropdownPanelAlignLeft
                          : ''
                      }`}
                      role="menu"
                    >
                      {/* Column 1 */}
                      <div className={styles.navDropdownColLabel}>
                        {menu.cols[0].colLabel}
                        {menu.cols[0].colBadge && (
                          <span className={styles.navDropdownBadge} style={{ marginLeft: 6 }}>
                            {menu.cols[0].colBadge}
                          </span>
                        )}
                      </div>

                      {/* Column 2 */}
                      <div className={styles.navDropdownColLabel}>
                        {menu.cols[1].colLabel}
                        {menu.cols[1].colBadge && (
                          <span
                            className={`${styles.navDropdownBadge} ${
                              menu.cols[1].colBadge === 'LIVE' ? styles.navDropdownBadgeLive : ''
                            }`}
                            style={{ marginLeft: 6 }}
                          >
                            {menu.cols[1].colBadge}
                          </span>
                        )}
                      </div>

                      {/* Column 1 Items */}
                      <div className={styles.navDropdownCol}>
                        {menu.cols[0].items.map((item) => {
                          if (item.isAction) {
                            return (
                              <button
                                key={item.label}
                                type="button"
                                className={styles.navDropdownItem}
                                role="menuitem"
                                style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}
                                onClick={() => {
                                  setActiveDropdown(null)
                                  onOpenWaitlist?.()
                                }}
                              >
                                <span className={styles.navDropdownItemTitle}>{item.label}</span>
                                <span className={styles.navDropdownItemDesc}>{item.desc}</span>
                              </button>
                            )
                          }

                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={styles.navDropdownItem}
                              role="menuitem"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <span className={styles.navDropdownItemTitle}>
                                {item.label}
                                {item.isNew && <span className={styles.navDropdownBadge}>NEW</span>}
                                {item.badge && (
                                  <span
                                    className={`${styles.navDropdownBadge} ${
                                      item.badge === 'LIVE' ? styles.navDropdownBadgeLive : ''
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </span>
                              <span className={styles.navDropdownItemDesc}>{item.desc}</span>
                            </Link>
                          )
                        })}
                      </div>

                      {/* Column 2 Items */}
                      <div className={styles.navDropdownCol}>
                        {menu.cols[1].items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={styles.navDropdownItem}
                            role="menuitem"
                            onClick={() => setActiveDropdown(null)}
                          >
                            <span className={styles.navDropdownItemTitle}>
                              {item.label}
                              {item.isNew && <span className={styles.navDropdownBadge}>NEW</span>}
                              {item.badge && (
                                <span
                                  className={`${styles.navDropdownBadge} ${
                                    item.badge === 'LIVE' ? styles.navDropdownBadgeLive : ''
                                  }`}
                                >
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            <span className={styles.navDropdownItemDesc}>{item.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <div className={`${styles.glassRightGroup} ${styles.navDesktopOnly}`}>
            <a href="mailto:sales@aeostrata.com" className={styles.glassCtaWhite}>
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
          </div>

          <nav className={styles.navMobileLinks}>
            {NAV_DROPDOWNS.map((menu) => (
              <div key={menu.key} style={{ marginBottom: 20 }}>
                {/* Menu Title */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    color: 'var(--accent)',
                    textTransform: 'uppercase',
                    marginBottom: 10,
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    paddingBottom: 6,
                  }}
                >
                  {menu.label}
                </div>

                {/* Sub columns */}
                {menu.cols.map((col, idx) => (
                  <div key={idx} className={styles.navMobileServiceGroup} style={{ marginBottom: 12 }}>
                    <div className={styles.navMobileServiceGroupLabel}>
                      {col.colLabel}
                      {col.colBadge && (
                        <span
                          className={`${styles.navDropdownBadge} ${
                            col.colBadge === 'LIVE' ? styles.navDropdownBadgeLive : ''
                          }`}
                          style={{ marginLeft: 8 }}
                        >
                          {col.colBadge}
                        </span>
                      )}
                    </div>
                    {col.items.map((item) => {
                      if (item.isAction) {
                        return (
                          <button
                            key={item.label}
                            type="button"
                            className={styles.navMobileServiceLink}
                            style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
                            onClick={() => {
                              setMenuOpen(false)
                              onOpenWaitlist?.()
                            }}
                          >
                            <span>{item.label}</span>
                            <span style={{ fontSize: 16, color: 'var(--accent)' }}>↗</span>
                          </button>
                        )
                      }

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={styles.navMobileServiceLink}
                          onClick={() => setMenuOpen(false)}
                        >
                          <span>{item.label}</span>
                          <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>↗</span>
                        </Link>
                      )
                    })}
                  </div>
                ))}
              </div>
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
              href="mailto:sales@aeostrata.com"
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
