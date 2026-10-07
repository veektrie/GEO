'use client'

import Image from 'next/image'
import Link from 'next/link'
import styles from './SiteFooter.module.css'

interface SiteFooterProps {
  onOpenWaitlist?: () => void
}

export default function SiteFooter({ onOpenWaitlist }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>

        {/* Column 1: Brand & Contact Info (matching template) */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logoLink}>
            <Image
              src="/logo-horizontal.jpeg"
              alt="Strata"
              width={160}
              height={50}
              style={{ objectFit: 'contain', display: 'block' }}
            />
          </Link>

          <div className={styles.addressBlock}>
            <div>Strata Commercial Systems</div>
            <div>Victoria Island, Lagos</div>
            <div>Nigeria &amp; Global Engineering</div>
          </div>

          <div className={styles.contactRow}>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Phone number</span>
              <a href="tel:+2348100000000" className={styles.contactValue}>
                +234 810 000 0000
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Email</span>
              <a href="mailto:adugbovictory@aeostrata.com" className={styles.contactValue}>
                adugbovictory@aeostrata.com
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className={styles.navCol}>
          <div className={styles.navTitle}>Quick links</div>
          <Link href="/services/gtm-engineering/diagnostic" className={styles.navLink}>Diagnostic Audit</Link>
          <Link href="/services/launch-studio" className={styles.navLink}>
            Launch Studio <span className={styles.newTag}>NEW</span>
          </Link>
          <Link href="/pipeline" className={styles.navLink}>Software Engine</Link>
          <Link href="/pricing" className={styles.navLink}>Pricing</Link>
          <Link href="/proof/case-studies" className={styles.navLink}>Case Studies</Link>
          <Link href="/insights" className={styles.navLink}>Research</Link>
        </div>

        {/* Column 3: Practices */}
        <div className={styles.navCol}>
          <div className={styles.navTitle}>Practice</div>
          <Link href="/services/gtm-engineering" className={styles.navLink}>GTM Engineering</Link>
          <Link href="/services/gtm-engineering/engagement-models" className={styles.navLink}>Fractional Models</Link>
          <Link href="/services/gtm-engineering/revenue-systems" className={styles.navLink}>RevOps Stack</Link>
          <Link href="/services/launch-studio/web-presence" className={styles.navLink}>Web Presence Build</Link>
          <Link href="/services/launch-studio/mvp-build" className={styles.navLink}>MVP Development</Link>
        </div>

        {/* Column 4: Social */}
        <div className={styles.navCol}>
          <div className={styles.navTitle}>Social</div>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.navLink}>Twitter (𝕏)</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.navLink}>LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.navLink}>GitHub</a>
          <Link href="/docs" className={styles.navLink}>Documentation</Link>
          <Link href="/careers" className={styles.navLink}>Careers</Link>
        </div>

        {/* Column 5: Legal */}
        <div className={styles.navCol}>
          <div className={styles.navTitle}>Legal</div>
          <Link href="/terms" className={styles.navLink}>Terms of service</Link>
          <Link href="/privacy" className={styles.navLink}>Privacy policy</Link>
          <Link href="/proof" className={styles.navLink}>Cryptographic proof</Link>
          <Link href="/login?bypass=true" className={styles.navLink}>Platform sign in</Link>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className={styles.bottomBar}>
        <div className={styles.copyright}>
          &copy; 2026 Strata. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
