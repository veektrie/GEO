'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import styles from './SiteNav.module.css'

interface NavItem {
  label: string
  desc: string
  href: string
}

const GTM_ITEMS: NavItem[] = [
  {
    label: 'Overview',
    href: '/services/gtm-engineering',
    desc: 'Signal-based outbound, engineered to pipeline.',
  },
  {
    label: 'Diagnostic',
    href: '/services/gtm-engineering/diagnostic',
    desc: 'The teardown. Leaks named in priority order.',
  },
  {
    label: 'Revenue Systems',
    href: '/services/gtm-engineering/revenue-systems',
    desc: 'Targeting, enrichment, sending, CRM record.',
  },
  {
    label: 'Engagement Models',
    href: '/services/gtm-engineering/engagement-models',
    desc: 'Build, run, handover. You keep the keys.',
  },
]

const ALSO_ITEMS: NavItem[] = [
  {
    label: 'Positioning and Messaging',
    href: '/services/gtm-engineering/positioning-messaging',
    desc: 'Offer and copy matched to the account.',
  },
  {
    label: 'Acquisition Partnerships',
    href: '/services/gtm-engineering/acquisition-partnerships',
    desc: 'Partner routes into target accounts.',
  },
  {
    label: 'Launch Studio',
    href: '/services/launch-studio',
    desc: 'Launch support for new motions.',
  },
  {
    label: 'GTM Research',
    href: '/services/launch-studio/gtm-research',
    desc: 'Market and account research first.',
  },
  {
    label: 'Paradigm',
    href: '/paradigm',
    desc: 'How we think about pipeline.',
  },
]

const MOBILE_SERVICE_ITEMS: NavItem[] = [
  { label: 'Overview', href: '/services/gtm-engineering', desc: 'Signal-based outbound, engineered.' },
  {
    label: 'Diagnostic',
    href: '/services/gtm-engineering/diagnostic',
    desc: 'The teardown, leaks in priority order.',
  },
  {
    label: 'Revenue Systems',
    href: '/services/gtm-engineering/revenue-systems',
    desc: 'Targeting, enrichment, sending, CRM.',
  },
  {
    label: 'Engagement Models',
    href: '/services/gtm-engineering/engagement-models',
    desc: 'Build, run, handover.',
  },
  {
    label: 'Positioning and Messaging',
    href: '/services/gtm-engineering/positioning-messaging',
    desc: 'Offer and copy matched to the account.',
  },
  {
    label: 'Acquisition Partnerships',
    href: '/services/gtm-engineering/acquisition-partnerships',
    desc: 'Partner routes into target accounts.',
  },
  { label: 'Launch Studio', href: '/services/launch-studio', desc: 'Launch support for new motions.' },
  {
    label: 'GTM Research',
    href: '/services/launch-studio/gtm-research',
    desc: 'Market and account research first.',
  },
]

const TOP_LINKS = [
  { label: 'Teardowns', href: '/teardowns' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Insights', href: '/insights' },
  { label: 'Docs', href: '/docs' },
  { label: 'FAQ', href: '/faq' },
]

interface SiteNavProps {
  onOpenWaitlist?: () => void
}

export default function SiteNav(_props: SiteNavProps) {
  const pathname = usePathname() || '/'
  const [servicesOpen, setServicesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true)

  const navRef = useRef<HTMLElement>(null)
  const servicesTriggerRef = useRef<HTMLButtonElement>(null)
  const servicesPanelRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const mobileCloseRef = useRef<HTMLButtonElement>(null)
  const mobileSheetRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const suppressFocusOpenRef = useRef(false)

  const servicesActive =
    pathname.startsWith('/services') || pathname === '/paradigm'

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const openServices = () => {
    clearCloseTimer()
    setServicesOpen(true)
  }

  const scheduleCloseServices = () => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 150)
  }

  const closeServicesAndRefocus = () => {
    suppressFocusOpenRef.current = true
    setServicesOpen(false)
    servicesTriggerRef.current?.focus()
  }

  const closeMobileAndRefocus = () => {
    setMenuOpen(false)
    requestAnimationFrame(() => hamburgerRef.current?.focus())
  }

  useEffect(() => {
    setServicesOpen(false)
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => () => clearCloseTimer(), [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    mobileCloseRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  const focusPanelLink = (position: 'first' | 'last') => {
    const links = servicesPanelRef.current?.querySelectorAll<HTMLAnchorElement>('a[href]')
    if (!links?.length) return
    links[position === 'first' ? 0 : links.length - 1].focus()
  }

  const onServicesTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      suppressFocusOpenRef.current = false
      setServicesOpen(true)
      requestAnimationFrame(() =>
        focusPanelLink(event.key === 'ArrowDown' ? 'first' : 'last'),
      )
    }
    if (event.key === 'Escape' && servicesOpen) {
      event.preventDefault()
      closeServicesAndRefocus()
    }
  }

  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeServicesAndRefocus()
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    const links = Array.from(
      servicesPanelRef.current?.querySelectorAll<HTMLAnchorElement>('a[href]') || [],
    )
    if (!links.length) return
    event.preventDefault()
    const current = links.indexOf(document.activeElement as HTMLAnchorElement)
    if (event.key === 'Home') links[0].focus()
    else if (event.key === 'End') links[links.length - 1].focus()
    else if (event.key === 'ArrowDown') links[(current + 1) % links.length].focus()
    else links[(current - 1 + links.length) % links.length].focus()
  }

  const onMobileSheetKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeMobileAndRefocus()
      return
    }
    if (event.key !== 'Tab') return
    const focusable = Array.from(
      mobileSheetRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      ) || [],
    ).filter((element) => element.offsetParent !== null)
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header
        ref={navRef}
        className={styles.shell}
        onMouseLeave={scheduleCloseServices}
      >
        <nav className={styles.bar} aria-label="Main navigation">
          <Link href="/" className={styles.logoLink} aria-label="Strata home">
            <Image
              src="/logo-horizontal.jpeg"
              alt="Strata"
              width={230}
              height={77}
              priority
              className={styles.logo}
            />
          </Link>

          <div className={styles.desktopLinks}>
            <Link
              href="/teardowns"
              className={`${styles.navLink} ${isActive('/teardowns') ? styles.navLinkActive : ''}`}
              aria-current={isActive('/teardowns') ? 'page' : undefined}
            >
              Teardowns
            </Link>

            <button
              ref={servicesTriggerRef}
              type="button"
              className={`${styles.servicesTrigger} ${
                servicesOpen ? styles.servicesTriggerOpen : ''
              } ${servicesActive && !servicesOpen ? styles.navLinkActive : ''}`}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              aria-haspopup="true"
              onMouseEnter={openServices}
              onFocus={() => {
                if (!suppressFocusOpenRef.current) openServices()
              }}
              onBlur={() => {
                suppressFocusOpenRef.current = false
              }}
              onClick={() => {
                if (servicesOpen) {
                  suppressFocusOpenRef.current = true
                  setServicesOpen(false)
                } else {
                  suppressFocusOpenRef.current = false
                  openServices()
                }
              }}
              onKeyDown={onServicesTriggerKeyDown}
            >
              Services
              <span className={styles.chevron} aria-hidden="true">
                ▾
              </span>
            </button>

            {TOP_LINKS.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${isActive(link.href) ? styles.navLinkActive : ''}`}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}

            <Link href="/#diagnostic-form" className={styles.cta}>
              Find your leak
            </Link>
          </div>

          <button
            ref={hamburgerRef}
            type="button"
            className={styles.hamburger}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </nav>

        {servicesOpen && (
          <div
            ref={servicesPanelRef}
            id="services-menu"
            className={styles.dropdown}
            role="region"
            aria-label="Services"
            onMouseEnter={openServices}
            onMouseLeave={scheduleCloseServices}
            onKeyDown={onPanelKeyDown}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setServicesOpen(false)
              }
            }}
          >
            <div className={styles.dropdownColumn}>
              <p className={styles.label}>
                GTM ENGINEERING
                <i aria-hidden="true" />
              </p>
              {GTM_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.dropdownItem}
                  onClick={() => setServicesOpen(false)}
                >
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </Link>
              ))}
            </div>

            <div className={styles.dropdownColumn}>
              <p className={styles.label}>
                ALSO IN SERVICES
                <i aria-hidden="true" />
              </p>
              {ALSO_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.dropdownItem}
                  onClick={() => setServicesOpen(false)}
                >
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </Link>
              ))}
            </div>

            <aside className={styles.startPanel}>
              <p className={`${styles.label} ${styles.startLabel}`}>START HERE</p>
              <h2>
                37+ teardowns. <em>Yours next.</em>
              </h2>
              <p>
                Written findings on where pipeline leaks, in priority order. Then
                your call.
              </p>
              <Link
                href="/#diagnostic-form"
                className={styles.cta}
                onClick={() => setServicesOpen(false)}
              >
                Start with teardown
              </Link>
              <p className={styles.panelNote}>
                COMPANY EMAIL ONLY.
                <br />
                NO NEWSLETTER, NO SPAM.
              </p>
              <p className={`${styles.panelNote} ${styles.stackNote}`}>
                CLAY / APOLLO / HUBSPOT / SALESFORCE
                <br />
                SMARTLEAD / INSTANTLY / N8N / GA4
              </p>
            </aside>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          ref={mobileSheetRef}
          id="mobile-menu"
          className={styles.mobileSheet}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onKeyDown={onMobileSheetKeyDown}
        >
          <div className={styles.mobileBar}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="Strata home"
              onClick={() => setMenuOpen(false)}
            >
              <Image
                src="/logo-horizontal.jpeg"
                alt="Strata"
                width={230}
                height={77}
                className={styles.mobileLogo}
              />
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              className={styles.mobileClose}
              aria-label="Close menu"
              onClick={closeMobileAndRefocus}
            >
              ✕
            </button>
          </div>

          <nav className={styles.mobileNav} aria-label="Mobile">
            <Link
              href="/teardowns"
              className={styles.mobileRow}
              onClick={() => setMenuOpen(false)}
            >
              Teardowns <span aria-hidden="true">↗</span>
            </Link>

            <button
              type="button"
              className={`${styles.mobileRow} ${styles.mobileServicesTrigger}`}
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services"
              onClick={() => setMobileServicesOpen((open) => !open)}
            >
              Services
              <span
                className={`${styles.mobileChevron} ${
                  mobileServicesOpen ? styles.mobileChevronOpen : ''
                }`}
                aria-hidden="true"
              >
                ▾
              </span>
            </button>

            {mobileServicesOpen && (
              <div id="mobile-services" className={styles.mobileSubmenu}>
                {MOBILE_SERVICE_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.mobileSubLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <span>{item.desc}</span>
                  </Link>
                ))}
              </div>
            )}

            {TOP_LINKS.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileRow}
                onClick={() => setMenuOpen(false)}
              >
                {link.label} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>

          <div className={styles.mobileFoot}>
            <p>
              <strong>37+ teardowns.</strong> Written findings, then your call.
            </p>
            <Link
              href="/#diagnostic-form"
              className={styles.mobileCta}
              onClick={() => setMenuOpen(false)}
            >
              Find your leak
            </Link>
            <p className={styles.mobileNote}>COMPANY EMAIL ONLY</p>
          </div>
        </div>
      )}
    </>
  )
}
