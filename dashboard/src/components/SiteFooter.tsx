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
            Autonomous revenue architecture &amp; machine-readable content authority built for category leaders.
          </p>
          <div className={styles.newFooterSocials}>
            {SOCIALS.map(s => (
              <span key={s} className={styles.newFooterSocialIcon}>{s}</span>
            ))}
          </div>
        </div>

        {/* Col 2 — GTM Services */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>GTM Services</div>
          <Link href="/services/gtm-engineering" className={styles.newFooterLink}>GTM Engineering</Link>
          <Link href="/services/gtm-engineering/diagnostic" className={styles.newFooterLink}>Diagnostic Audit</Link>
          <Link href="/services/gtm-engineering/revenue-systems" className={styles.newFooterLink}>RevOps Engine</Link>
          <Link href="/services/gtm-engineering/positioning-messaging" className={styles.newFooterLink}>Positioning &amp; Narrative</Link>
          <Link href="/services/gtm-engineering/acquisition-partnerships" className={styles.newFooterLink}>Acquisition Velocity</Link>
          <Link href="/services/gtm-engineering/engagement-models" className={styles.newFooterLink}>Engagement Models</Link>
        </div>

        {/* Col 3 — Launch Studio (NEW) */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>
            Launch Studio <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent)', marginLeft: 4, fontWeight: 700 }}>NEW</span>
          </div>
          <Link href="/services/launch-studio" className={styles.newFooterLink}>Studio Overview</Link>
          <Link href="/services/launch-studio/web-presence" className={styles.newFooterLink}>Web Presence Build</Link>
          <Link href="/services/launch-studio/mvp-build" className={styles.newFooterLink}>MVP Development</Link>
          <Link href="/services/launch-studio/gtm-research" className={styles.newFooterLink}>GTM Research</Link>
          <Link href="/services/launch-studio/launch-execution" className={styles.newFooterLink}>Launch Execution</Link>
        </div>

        {/* Col 4 — Software & Proof */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>Engine &amp; Proof</div>
          <Link href="/pipeline" className={styles.newFooterLink}>Software Engine</Link>
          <Link href="/paradigm" className={styles.newFooterLink}>Paradigm Analysis</Link>
          <Link href="/proof" className={styles.newFooterLink}>Cryptographic Proof</Link>
          <Link href="/proof/case-studies" className={styles.newFooterLink}>Case Studies</Link>
          <Link href="/insights" className={styles.newFooterLink}>Insights &amp; Research</Link>
          <Link href="/pricing" className={styles.newFooterLink}>Plans &amp; Pricing</Link>
        </div>

        {/* Col 5 — Resources & Legal */}
        <div className={styles.newFooterCol}>
          <div className={styles.newFooterColTitle}>Resources &amp; Legal</div>
          <Link href="/docs" className={styles.newFooterLink}>Documentation</Link>
          <Link href="/careers" className={styles.newFooterLink}>Careers</Link>
          <Link href="/terms" className={styles.newFooterLink}>Terms of Service</Link>
          <Link href="/privacy" className={styles.newFooterLink}>Privacy Policy</Link>
          <Link href="/login?bypass=true" className={styles.newFooterLink}>Platform Sign In</Link>
        </div>

        {/* Col 6 — Contact */}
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
          <div style={{ marginTop: '8px' }}>
            <Link 
              href="/onboarding"         
              className={styles.newFooterLink}
              style={{ color: 'var(--accent)', fontWeight: 700 }}
              onClick={(e) => {
                if (onOpenWaitlist) {
                  e.preventDefault()
                  onOpenWaitlist()
                }
              }}
            >
              Get Started &rarr;
            </Link>
          </div>
        </div>

      </div>

      <div className={styles.newFooterBottom}>
        <div className="container">
          <span>© 2026 Strata. Autonomous content authority engine &amp; GTM practice.</span>
          <span>aeostrata.com</span>
        </div>
      </div>
    </footer>
  )
}
