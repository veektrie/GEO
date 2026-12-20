import Image from 'next/image'
import Link from 'next/link'
import styles from './SiteFooter.module.css'

const ON_THIS_PAGE = [
  { href: '/#leak-to-system', label: 'The leak' },
  { href: '/#proof', label: 'Proof' },
  { href: '/#engagement', label: 'Engagement' },
  { href: '/#fit', label: 'Fit' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#diagnostic-form', label: 'Teardown form' },
]

const EXPLORE = [
  { href: '/teardowns', label: 'Teardowns' },
  { href: '/services/gtm-engineering', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/insights', label: 'Insights' },
  { href: '/docs', label: 'Docs' },
  { href: '/faq', label: 'Full FAQ' },
]

interface SiteFooterProps {
  onOpenWaitlist?: () => void
}

export default function SiteFooter(_props: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <Link href="/" className={styles.logoLink} aria-label="Strata home">
              <Image
                src="/logo-horizontal.jpeg"
                alt="Strata"
                width={230}
                height={77}
                className={styles.logo}
              />
            </Link>
            <p className={styles.tagline}>
              <strong>Signal-based outbound, engineered to pipeline.</strong> Built in your
              accounts, kept by your team.
            </p>
          </div>
          <nav aria-label="Homepage sections">
            <p className={styles.label}>
              ON THIS PAGE
              <i aria-hidden="true" />
            </p>
            {ON_THIS_PAGE.map((link) => (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Explore Strata">
            <p className={styles.label}>
              EXPLORE
              <i aria-hidden="true" />
            </p>
            {EXPLORE.map((link) => (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div>
            <p className={styles.label}>
              START HERE
              <i aria-hidden="true" />
            </p>
            <p className={styles.lede}>
              <strong>Start with the teardown.</strong> We name the leaks in priority order, then
              your call.
            </p>
            <Link href="/#diagnostic-form" className={styles.cta}>
              Find your leak
            </Link>
            <p className={styles.note}>
              COMPANY EMAIL ONLY.
              <br />
              NO NEWSLETTER, NO SPAM.
            </p>
          </div>
        </div>
        <div className={styles.bar}>
          <p className={styles.copy}>STRATA &copy; 2026. B2B SAAS, FINTECH AND PAYMENTS.</p>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
        <div className={styles.giant} aria-hidden="true">
          aeostrata.com
        </div>
      </div>
    </footer>
  )
}
