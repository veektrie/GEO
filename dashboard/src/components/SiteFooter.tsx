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
        <div className={`container ${styles.newFooterBottomContent}`}>
          <div className={styles.newFooterBottomLeft}>
            <span>© 2026 Strata. Autonomous content authority engine &amp; GTM practice.</span>
            <span className={styles.newFooterDomain}>aeostrata.com</span>
          </div>
          <div className={styles.newFooterPaymentBadges}>
            <div className={styles.paymentBadge} title="Visa">
              <svg width="34" height="11" viewBox="0 0 48 16" fill="none">
                <path d="M19.5 1.5L14.3 14.5H10.5L6.6 4.2C6.4 3.4 6.2 3.1 5.5 2.7C4.3 2.1 2.3 1.5 0.5 1.1L0.7 0.3H8.3C9.4 0.3 10.3 1 10.5 2.2L12.4 12.3L16.4 0.3H19.5M36.7 10.2C36.7 6.4 31.4 6.2 31.5 4.5C31.5 3.9 32.1 3.3 33.3 3.1C33.9 3 35.6 2.9 37.4 3.7L38.2 0.3C37.1 0.1 35.7 0 34 0C29.8 0 26.9 2.2 26.9 5.3C26.9 10.2 33.7 10.5 33.7 12.5C33.7 13.1 33.1 13.7 31.9 13.9C30.7 14 28.7 13.8 26.8 12.9L26 16.3C27.9 17.1 30.3 17.5 32.7 17.5C37.2 17.5 40.2 15.2 40.2 11.9M48 14.5H44.6C43.6 14.5 42.8 14 42.4 13L36.3 1.5H40.2L42.5 8.9L44.8 1.5H48L48 14.5M25.7 1.5L22.6 14.5H19L22.1 1.5H25.7Z" fill="#1A1F71"/>
              </svg>
            </div>
            <div className={styles.paymentBadge} title="Mastercard">
              <svg width="28" height="17" viewBox="0 0 32 20" fill="none">
                <circle cx="11" cy="10" r="9" fill="#EB001B"/>
                <circle cx="21" cy="10" r="9" fill="#F79E1B" fillOpacity="0.92"/>
                <path d="M16 3.8a8.96 8.96 0 0 1 3.2 6.2 8.96 8.96 0 0 1-3.2 6.2 8.96 8.96 0 0 1-3.2-6.2c0-2.4 1.2-4.6 3.2-6.2z" fill="#FF5F00"/>
              </svg>
            </div>
            <div className={styles.paymentBadge} title="Stripe">
              <svg width="32" height="13" viewBox="0 0 40 16" fill="none">
                <path d="M13.8 6.4c0-1.7-1.3-2.6-3.3-2.6-2.5 0-4.4 1.2-4.4 1.2l-.7-2.3S7.7 1.4 10.9 1.4C14.7 1.4 17 3.3 17 6.6v8.9h-3.2v-1.9c-.8 1.3-2.3 2.1-4.1 2.1-2.9 0-4.9-1.9-4.9-4.8 0-3.3 2.5-4.8 6.3-4.8h2.7v-.1zm-2.8 6.9c1.6 0 2.8-1.1 2.8-2.6v-1.3h-2.4c-2 0-3.2.8-3.2 2.3 0 1.2.9 1.6 2.8 1.6z" fill="#635BFF"/>
              </svg>
            </div>
            <div className={styles.paymentBadge} title="Apple Pay">
              <svg width="30" height="13" viewBox="0 0 42 18" fill="none">
                <path d="M6.8 5.7c-.5.6-1.3 1-2.1 1-.1-.8.2-1.6.7-2.2.5-.6 1.4-1.1 2.1-1.1.1.8-.2 1.7-.7 2.3zm.7 1.1c-1.1 0-2.1-.7-2.6-.7-.6 0-1.5.7-2.5.7C1 6.8 0 8 0 10.3c0 3.3 2.9 7.7 4.9 7.7.9 0 1.4-.6 2.5-.6s1.6.6 2.5.6c1.9 0 3.8-3.4 4.3-5.2-2.3-1.1-2.5-4.3-.2-5.6-.9-1.2-2.3-1.4-2.8-1.4h-.7zM17.5 3h3.8c2.4 0 4 1.5 4 3.7 0 2.3-1.7 3.8-4.1 3.8h-1.9v5.2h-1.8V3zm1.8 5.9h1.8c1.4 0 2.3-.9 2.3-2.2s-.9-2.2-2.3-2.2h-1.8v4.4zm9.3 6.9c-.2-.4-.3-.9-.3-1.5 0-1.4 1-2.2 2.6-2.3l2.2-.1v-.5c0-.9-.6-1.4-1.6-1.4-.8 0-1.5.3-2.1.8l-.8-1c.9-.7 2-1.1 3.2-1.1 2.1 0 3.1 1.1 3.1 2.9v4.2h-1.7v-1.1c-.6.8-1.5 1.3-2.6 1.3-1.2 0-2-.7-2-1.8zm4.8-2.6v-.6l-1.9.1c-.9.1-1.4.5-1.4 1.1 0 .6.5 1 1.2 1 .9 0 1.6-.6 2.1-1.4z" fill="#000000"/>
              </svg>
            </div>
            <div className={styles.paymentBadge} title="Google Pay">
              <svg width="30" height="13" viewBox="0 0 38 16" fill="none">
                <path d="M15.4 7.6v5.8h-1.8V1.5h4.7c1.4 0 2.6.5 3.5 1.4.9.9 1.4 2 1.4 3.3 0 1.4-.5 2.5-1.4 3.4-.9.9-2.1 1.4-3.5 1.4h-2.9v-3.4zm0-4.5v3.1h2.9c.9 0 1.6-.3 2.1-.9.6-.6.9-1.3.9-2.1 0-.8-.3-1.5-.9-2.1-.6-.6-1.3-.9-2.1-.9h-2.9v2.9z" fill="#5F6368"/>
                <path d="M7 6.7v2.2h5.1c-.2 1.2-.8 2.2-1.7 2.8-.8.6-1.9 1-3.4 1-2.7 0-4.9-2.2-4.9-4.9s2.2-4.9 4.9-4.9c1.2 0 2.3.4 3.1 1.2l1.6-1.6C10.5 1.3 8.9.7 7 .7 3.1.7 0 3.9 0 7.8s3.1 7.1 7 7.1c2.1 0 3.7-.7 5-2 1.3-1.3 1.7-3.1 1.7-4.6 0-.5 0-.9-.1-1.6H7z" fill="#4285F4"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
