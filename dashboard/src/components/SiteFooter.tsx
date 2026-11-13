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
            Eliminate deal slippage caused by fragmented tooling and uncalibrated positioning. Start with a 24-hour written teardown, then commission the Diagnostic Audit if a full read of your data is warranted. The audit isolates pipeline friction and recommends the right next engagement. A detailed systems specification is produced in the project-based build that follows.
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
          <Link href="/faq" className={styles.newFooterLink}>FAQ &amp; Knowledge Base</Link>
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
              href="#executive-enquiry"         
              className={styles.newFooterLink}
              style={{ color: 'var(--accent)', fontWeight: 700 }}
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
            {/* Visa */}
            <div className={styles.paymentBadge} title="Visa">
              <svg width="36" height="12" viewBox="0 0 36 12" fill="none">
                <path
                  d="M13.88 0.5L9.12 11.5H6.18L3.77 2.63C3.62 1.99 3.48 1.76 2.98 1.45C2.2 1.01 1.03 0.59 0 0.35L0.06 0.1H4.95C5.59 0.1 6.16 0.54 6.3 1.32L7.52 8.16L10.57 0.5H13.88ZM26.06 7.72C26.07 4.79 22.18 4.63 22.2 3.32C22.21 2.92 22.58 2.49 23.41 2.37C23.83 2.31 24.98 2.26 26.1 2.8L26.56 0.6C25.93 0.36 25.13 0.15 24.12 0.15C21.09 0.15 18.96 1.83 18.94 4.23C18.92 6 20.47 7 21.63 7.59C22.82 8.2 23.22 8.59 23.22 9.14C23.21 9.98 22.24 10.35 21.35 10.36C19.84 10.38 18.95 9.93 18.26 9.6L17.78 11.91C18.4 12.21 19.54 12.46 20.71 12.47C23.94 12.47 26.04 10.82 26.06 7.72ZM33.74 11.5H36L34.03 0.5H31.95C31.5 0.5 31.12 0.77 30.95 1.19L26.44 11.5H29.46L30.06 9.77H33.42L33.74 11.5ZM30.91 7.39L32.27 3.51L33.06 7.39H30.91ZM17.91 0.5L15.55 11.5H12.69L15.05 0.5H17.91Z"
                  fill="#1434CB"
                />
              </svg>
            </div>

            {/* Mastercard */}
            <div className={styles.paymentBadge} title="Mastercard">
              <svg width="28" height="17" viewBox="0 0 28 17" fill="none">
                <circle cx="8.5" cy="8.5" r="7.5" fill="#EB001B" />
                <circle cx="19.5" cy="8.5" r="7.5" fill="#F79E1B" fillOpacity="0.95" />
                <path
                  d="M14 3.42C15.52 4.79 16.5 6.53 16.5 8.5C16.5 10.47 15.52 12.21 14 13.58C12.48 12.21 11.5 10.47 11.5 8.5C11.5 6.53 12.48 4.79 14 3.42Z"
                  fill="#FF5F00"
                />
              </svg>
            </div>

            {/* Stripe */}
            <div className={styles.paymentBadge} title="Stripe">
              <svg width="34" height="14" viewBox="0 0 50 21" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M49.7 11.9c0-3.4-2.6-5.9-6-5.9-3.5 0-6 2.6-6 6 0 3.6 2.6 6 6.2 6 1.8 0 3.3-.6 4.3-1.5l-1.4-1.9c-.8.7-1.9 1.1-2.9 1.1-1.6 0-2.9-.9-3.2-2.5h9v-.3zm-6-3.6c1.5 0 2.6.9 2.9 2.3h-5.8c.3-1.4 1.4-2.3 2.9-2.3zm-12.5-2.3h3v11.7h-3V6zm1.5-4.2c1 0 1.9.8 1.9 1.9 0 1-.8 1.9-1.9 1.9s-1.9-.8-1.9-1.9c0-1 .8-1.9 1.9-1.9zm-5.9 5.3c1-.9 2.3-1.3 3.6-1.3v3.2c-.3 0-.7-.1-1-.1-1.6 0-2.6 1-2.6 2.8v5.9h-3V6h2.9v1.7c.7-1 1.7-1.4 2.6-1.7l-.5 1.1zm-7.8 10.6h3V1.7l-3 .6v15.4zm-6.3-2.6c-.9 0-1.5-.4-1.5-1.3 0-1.3 1.4-1.7 3.2-1.7h1.3v1.2c0 1.2-1.3 1.8-3 1.8zm3-6.3h-2.8c-3.5 0-5.5 1.7-5.5 4.5 0 2.8 2 4.4 4.8 4.4 1.6 0 3-.7 3.6-1.9v1.7h2.9V9.9c0-2.9-2.2-4.1-5.6-4.1-1.9 0-3.6.4-4.8 1.2l1 2.3c1-.6 2.3-1 3.8-1 1.9 0 2.9.7 2.9 2v.2zm-12.8-1.4c-1.9 0-3.1.9-3.1 2 0 2.3 3.3 2 3.3 3.6 0 .7-.7 1.2-1.7 1.2-1.3 0-2.9-.6-3.9-1.3l-.9 2.5c1.2.9 2.9 1.4 4.8 1.4 3.2 0 5.1-1.6 5.1-3.8 0-2.6-3.3-2.3-3.3-3.8 0-.6.6-1 1.4-1 1 0 2.5.4 3.3 1l.9-2.5c-1.2-.6-2.8-.8-4.6-.8z"
                  fill="#635BFF"
                />
              </svg>
            </div>

            {/* Apple Pay */}
            <div className={styles.paymentBadge} title="Apple Pay">
              <svg width="32" height="13" viewBox="0 0 32 13" fill="none">
                <path
                  d="M4.88 3.7C4.54 4.11 3.98 4.4 3.4 4.36C3.33 3.77 3.6 3.17 3.91 2.76C4.27 2.34 4.89 2.04 5.41 2.05C5.48 2.65 5.22 3.25 4.88 3.7ZM5.43 4.5C4.62 4.46 3.9 4.98 3.51 4.98C3.11 4.98 2.5 4.52 1.83 4.54C0.96 4.55 0.15 5.07 0.02 6.58C-0.15 8.5 1.38 11.95 2.56 11.95C3.13 11.95 3.46 11.53 4.2 11.53C4.92 11.53 5.21 11.95 5.81 11.95C7.02 11.95 7.98 8.91 8.07 7.68C6.73 6.96 6.63 5 8.04 4.38C7.43 3.48 6.47 4.46 5.43 4.5ZM11.8 2.4H14.32C15.97 2.4 17.07 3.44 17.07 4.96C17.07 6.48 15.95 7.53 14.28 7.53H13.01V11.07H11.8V2.4ZM13.01 6.48H14.26C15.3 6.48 15.84 5.9 15.84 4.96C15.84 4.03 15.3 3.46 14.26 3.46H13.01V6.48ZM20.35 11.07H19.2V10.22C18.84 10.84 18.08 11.21 17.21 11.21C15.86 11.21 15 10.39 15 9.2C15 7.94 16.03 7.22 17.8 7.15L19.2 7.1V6.67C19.2 5.93 18.74 5.47 17.85 5.47C17.1 5.47 16.55 5.77 16.4 6.31L15.34 6.08C15.61 5.13 16.57 4.52 17.9 4.52C19.53 4.52 20.41 5.35 20.41 6.77V11.07H20.35ZM19.2 8.51L17.99 8.56C16.84 8.6 16.21 9 16.21 9.71C16.21 10.4 16.75 10.82 17.53 10.82C18.53 10.82 19.2 10.14 19.2 9.19V8.51ZM22.08 13.5H23.34L27.02 4.67H25.73L23.33 10.87L23.3 10.87L22.68 7.73L22.03 4.67H20.79L22.08 10.68L21.31 12.48L20.88 13.5H22.08Z"
                  fill="#000000"
                />
              </svg>
            </div>

            {/* Google Pay */}
            <div className={styles.paymentBadge} title="Google Pay">
              <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
                <path d="M9.85 7.14C9.85 6.65 9.8 6.19 9.73 5.74H5V7.6H7.72C7.6 8.21 7.24 8.72 6.71 9.07V10.3H8.35C9.31 9.44 9.85 8.18 9.85 7.14Z" fill="#4285F4" />
                <path d="M5 11.89C6.39 11.89 7.55 11.45 8.35 10.74L6.71 9.5C6.26 9.8 5.68 9.98 5 9.98C3.65 9.98 2.51 9.1 2.1 7.93H0.4V9.2C1.24 10.8 2.98 11.89 5 11.89Z" fill="#34A853" />
                <path d="M2.1 7.93C1.99 7.61 1.94 7.27 1.94 6.93C1.94 6.59 1.99 6.25 2.1 5.93V4.66H0.4C0.14 5.15 0 5.7 0 6.28C0 6.86 0.14 7.41 0.4 7.9L2.1 7.93Z" fill="#FBBC05" />
                <path d="M5 3.88C5.75 3.88 6.43 4.13 6.97 4.63L8.38 3.26C7.55 2.51 6.39 2.05 5 2.05C2.98 2.05 1.24 3.14 0.4 4.74L2.1 6.01C2.51 4.84 3.65 3.88 5 3.88Z" fill="#EA4335" />
                <path d="M14.85 7.26V11.12H13.34V2.38H16.89C17.95 2.38 18.84 2.73 19.46 3.35C20.08 3.97 20.44 4.76 20.44 5.73C20.44 6.7 20.08 7.49 19.46 8.12C18.84 8.74 17.95 9.09 16.89 9.09H14.85V7.26ZM14.85 3.7V7.77H16.89C17.53 7.77 18.05 7.56 18.45 7.13C18.86 6.7 19.06 6.17 19.06 5.55C19.06 4.93 18.86 4.41 18.45 3.98C18.05 3.55 17.53 3.34 16.89 3.34H14.85V3.7ZM22.05 11.12H20.63V10.33C20.19 10.94 19.48 11.3 18.66 11.3C17.56 11.3 16.67 10.6 16.67 9.45C16.67 8.31 17.56 7.64 19.14 7.59L20.57 7.54V7.1C20.57 6.4 20.12 5.96 19.33 5.96C18.63 5.96 18.1 6.22 18.01 6.75L16.94 6.49C17.2 5.61 18.1 5.03 19.33 5.03C20.85 5.03 21.84 5.81 21.84 7.22V11.12H22.05ZM20.57 8.85L19.42 8.9C18.37 8.95 17.81 9.3 17.81 9.95C17.81 10.58 18.33 10.97 19.06 10.97C20 10.97 20.57 10.33 20.57 9.45V8.85ZM23.68 13.57H25L28.84 5.12H27.52L25 10.99L24.37 8L23.74 5.12H22.5L23.75 10.82L23 12.6L22.61 13.57H23.68Z" fill="#3C4043" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
