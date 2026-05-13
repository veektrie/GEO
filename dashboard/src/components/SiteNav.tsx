'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from '@/app/landing.module.css'

// Items with href → dedicated page link (always navigates to the page)
// Items with hash only → scroll anchor on home page
const NAV_ITEMS = [
  { label: 'Paradigm', href: '/paradigm' },
  { label: 'Pipeline', href: '/pipeline' },
  { label: 'Proof',    href: null, hash: 'proof' }, // no page yet — anchor only
  { label: 'Pricing',  href: '/pricing'  },
]

export default function SiteNav() {
  const pathname = usePathname()
  const isHome = pathname === '/'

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
        <div className={styles.glassNavTopRight}>
          <Link href="/login"      className={styles.glassCtaLink}>Sign In</Link>
          <Link href="/onboarding" className={styles.glassCtaPrimary}>Initialize Engine</Link>
        </div>
      </div>

      {/* Bottom row — nav items */}
      <div className={styles.glassNavBottom}>
        {NAV_ITEMS.map(({ label, href, hash }) => {
          const isActive = href ? pathname === href : false

          // Items with a dedicated page → always use Link
          if (href) {
            return (
              <Link
                key={label}
                href={href}
                className={`${styles.glassNavItem} ${isActive ? styles.glassNavItemActive : ''}`}
              >
                {label}
              </Link>
            )
          }

          // Anchor-only items (Proof) → scroll on home, go to home+anchor from other pages
          const anchorHref = isHome ? `#${hash}` : `/#${hash}`
          return (
            <a
              key={label}
              href={anchorHref}
              className={styles.glassNavItem}
            >
              {label}
            </a>
          )
        })}
      </div>
    </div>
  )
}
