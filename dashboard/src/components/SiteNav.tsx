'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from '@/app/landing.module.css'

const NAV_ITEMS = [
  { label: 'Paradigm', href: '/paradigm' },
  { label: 'Pipeline', href: '/pipeline' },
  { label: 'Proof',    href: '/proof'    },
  { label: 'Pricing',  href: '/pricing'  },
]

export default function SiteNav() {
  const pathname = usePathname()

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

      {/* Bottom row — nav items, active based on current pathname */}
      <div className={styles.glassNavBottom}>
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
  )
}
