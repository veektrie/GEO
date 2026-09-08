'use client'

import Image from 'next/image'
import Link from 'next/link'
import styles from '@/app/landing.module.css'

const SOCIALS = ['𝕏', 'in', '◎', '▶']

interface SiteFooterProps {
  onOpenWaitlist?: () => void
}

export default function SiteFooter({ onOpenWaitlist }: SiteFooterProps) {
  return (
    <footer className={styles.newFooter}>
      <div className={`container ${styles.newFooterInner}`}>

        {/* Col 1 — Brand */}
        <div className={styles.newFooterBrand}>
          <Link href="/" className={styles.footerLogo} style={{ textDecoration: 'none' }}>
            <Image
              src="/logo-horizontal.jpeg"
              alt="Strata"
              width={160}
              height={54}
              style={{ objectFit: 'contain', display: 'block' }}
            />
          </Link>
          <p className={styles.newFooterTagline}>
            Autonomous content authority for businesses that want to own their search rankings, not rent them.
          </p>
          <div className={styles.newFooterSocials}>
            {SOCIALS.map(s => (
              <span key={s} className={styles.newFooterSocialIcon}>{s}</span>
            ))}
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>Quick Links</div>
          <Link href="/paradigm"          className={styles.newFooterLink}>Paradigm</Link>
          <Link href="/pipeline"           className={styles.newFooterLink}>Pipeline</Link>
          <Link href="/proof"              className={styles.newFooterLink}>Proof</Link>
          <Link href="/proof/case-studies" className={styles.newFooterLink}>Case Studies</Link>
          <Link href="/insights"           className={styles.newFooterLink}>Insights</Link>
          <Link href="/pricing"            className={styles.newFooterLink}>Pricing</Link>
          <Link href="/services/gtm-engineering" className={styles.newFooterLink}>GTM Engineering</Link>
          <Link href="/careers"            className={styles.newFooterLink}>Careers</Link>
          <Link 
            href="/onboarding"         
            className={styles.newFooterLink}
            onClick={(e) => {
              if (onOpenWaitlist) {
                e.preventDefault()
                onOpenWaitlist()
              }
            }}
          >
            Get Started
          </Link>
        </div>

        {/* Col 3 — Legal & Support */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>Legal &amp; Support</div>
          <Link href="/terms"   className={styles.newFooterLink}>Terms of Service</Link>
          <Link href="/privacy" className={styles.newFooterLink}>Privacy Policy</Link>
          <Link href="/docs" className={styles.newFooterLink}>Documentation</Link>
          <Link 
            href="/login?bypass=true"   
            className={styles.newFooterLink}
          >
            Sign In
          </Link>
        </div>

        {/* Col 4 — Contact */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>Contact</div>
          <div className={styles.newFooterContact}>
            <span>◎</span>
            <span>Lagos, Nigeria &amp; Remote</span>
          </div>
          <div className={styles.newFooterContact}>
            <span>✉</span>
            <a href="mailto:help@aeostrata.com" style={{ color: 'inherit', textDecoration: 'none' }}>
              help@aeostrata.com
            </a>
          </div>
          <div className={styles.newFooterContact}>
            <span>✉</span>
            <a href="mailto:sales@aeostrata.com" style={{ color: 'inherit', textDecoration: 'none' }}>
              sales@aeostrata.com
            </a>
          </div>
        </div>

      </div>

      <div className={styles.newFooterBottom}>
        <div className="container">
          <span>© 2026 Strata. Autonomous content authority engine.</span>
          <span>aeostrata.com</span>
        </div>
      </div>
    </footer>
  )
}
