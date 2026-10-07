import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../studio.module.css'
import StudioSubpageInteractiveCTA from '@/components/StudioSubpageInteractiveCTA'

// ── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Web Presence Build | Strata Launch Studio',
  description:
    'Custom-engineered Next.js and Webflow business websites built for commercial conversion. Copy, SEO architecture, AEO structured data, and CMS integration included from day one.',
  keywords: [
    'Startup Website Development',
    'Next.js Business Website',
    'AEO Website Architecture',
    'Conversion Website Build Africa',
    'Launch Studio Web Presence',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio/web-presence',
  },
  openGraph: {
    title: 'Web Presence Build | Strata Launch Studio',
    description:
      'Not a template. A commercial asset engineered for credibility, search discovery, and conversion from day one.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Web Presence Build' }],
  },
  twitter: {
    title: 'Web Presence Build | Strata Launch Studio',
    description: 'Custom Next.js & Webflow websites engineered for conversion, AEO discovery, and founder authority.',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Web Presence Build',
  serviceType: 'Startup Web Development & Conversion Architecture',
  url: 'https://aeostrata.com/services/launch-studio/web-presence',
  mainEntityOfPage: 'https://aeostrata.com/services/launch-studio/web-presence',
  category: 'Commercial Web Engineering',
  description:
    'Custom-engineered business websites built on Next.js or Webflow. Includes conversion-focused copywriting, technical SEO, Answer Engine Optimization (AEO) structured data schemas, and CMS configuration.',
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  areaServed: 'Worldwide',
}

// ── Static Data ───────────────────────────────────────────────────────────────
const WEB_DIMENSIONS = [
  {
    num: '01',
    title: 'Full-Stack Architecture',
    desc: 'Built with Next.js (App Router, Server Components) or Webflow. Lightning-fast load speeds, sub-second TTFB, and zero bloated third-party plugin drag.',
  },
  {
    num: '02',
    title: 'Commercial Copywriting',
    desc: 'Positioning and message hierarchy crafted by commercial strategists, not generic placeholder text. Every heading clarifies what you do and drives action.',
  },
  {
    num: '03',
    title: 'AEO & Structured Data',
    desc: 'Complete Schema.org JSON-LD graph (Organization, Service, FAQPage, SoftwareApplication) baked into code so AI search engines (Perplexity, ChatGPT, Gemini) cite you directly.',
  },
  {
    num: '04',
    title: 'Modern Design System',
    desc: 'Tailored dark mode or crisp light aesthetics, custom typography, subtle micro-interactions, and responsive layouts that command immediate trust with investors and enterprise buyers.',
  },
  {
    num: '05',
    title: 'Headless CMS & Publishing',
    desc: 'Sanity, Strapi, or Webflow CMS configured so your team can publish blog insights, changelogs, and case studies without requiring developer intervention.',
  },
  {
    num: '06',
    title: 'Conversion Instrumentation',
    desc: 'PostHog, Google Tag Manager, Plausible analytics, and lead capture workflows integrated out of the box with custom webhook routing.',
  },
]

const DELIVERABLES = [
  {
    icon: '◎',
    title: 'Production-Ready Web Application / Site',
    desc: 'Fully deployed on Vercel or AWS with custom domain setup, automated SSL, CI/CD pipeline, and 99.9% uptime reliability.',
  },
  {
    icon: '◈',
    title: 'Complete Design System & Component Library',
    desc: 'Reusable UI tokens, typography system, interactive buttons, modal dialogs, and navigation primitives matching modern luxury tech standards.',
  },
  {
    icon: '▣',
    title: 'AEO / SEO Metadata Graph & Sitemaps',
    desc: 'Automated dynamic sitemaps, robots.txt, OpenGraph social sharing cards, and structured JSON-LD data graphs across every route.',
  },
  {
    icon: '◆',
    title: 'Full Codebase Ownership & Training',
    desc: 'Git repository transfer with comprehensive README documentation, environment variable guides, and CMS publishing walkthrough.',
  },
]

const COMPARISON_ROWS = [
  { dimension: 'Turnaround', sprint: '2–4 Weeks', agency: '8–16 Weeks' },
  { dimension: 'Copywriting', sprint: 'Included by GTM strategists', agency: 'Client must provide copy' },
  { dimension: 'AEO / AI Search', sprint: 'JSON-LD Graph baked in Day 1', agency: 'Basic meta tags only' },
  { dimension: 'Code Ownership', sprint: '100% IP transfer on day of handoff', agency: 'Proprietary locks or recurring fees' },
  { dimension: 'Design Standard', sprint: 'Bespoke high-contrast modern UI', agency: 'Repurposed theme templates' },
]

// ── Page Component ────────────────────────────────────────────────────────────
export default function WebPresencePage() {
  return (
    <>
      <Script
        id="ld-web-presence"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />

      <div className={styles.page}>
        {/* ── BREADCRUMB ── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/launch-studio">Launch Studio</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Web Presence Build</span>
        </nav>

        {/* ── HERO ── */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>LAUNCH STUDIO · PILLAR A</div>
          <h1 className={styles.heroTitle}>
            Not a Template. A Commercial Asset That Converts.
          </h1>
          <p className={styles.heroSubtext}>
            Before your first customer uses your product, they visit your website. We build custom, high-velocity Next.js and Webflow web presences engineered with clear positioning, Answer Engine Optimization (AEO), and instant credibility.
          </p>
          <div className={styles.heroBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Start Web Presence Sprint"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-web-presence-primary"
              pillarId="web-presence"
              initialPlatforms={['web-nextjs']}
              initialTimeline="30_days"
            />
            <Link href="#architecture" className={styles.ctaBtnGhost}>
              See what we build ↓
            </Link>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className={styles.body}>
          {/* ── STAT STRIP ── */}
          <div className={styles.statStrip} style={{ marginTop: 56 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>2–4w</div>
              <div className={styles.statStripLabel}>Rapid deployment timeline from kickoff to live production</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>100%</div>
              <div className={styles.statStripLabel}>Clean IP & repository handoff with zero ongoing lock-in</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>Day 1</div>
              <div className={styles.statStripLabel}>AEO structured data for AI engine discovery (Perplexity, ChatGPT)</div>
            </div>
          </div>

          {/* ── THE PROBLEM ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Why Most Startup Websites Underperform</h2>
            <div className={styles.prose}>
              <p>
                Early-stage founders usually fall into two traps: spending months tinkering on DIY website builders that look generic, or paying high agency fees for pretty animations that fail to articulate value. Neither drives enterprise trust or customer signups.
              </p>
              <div className={styles.pullQuote}>
                <p>A great website is not art. It is a precision commercial tool that explains your value in 5 seconds and converts intent into pipeline.</p>
              </div>
              <p>
                Our Web Presence Sprint brings full-stack software engineers and GTM copywriters together. We write the narrative, design a bespoke visual interface, configure your CMS, and deploy lightning-fast code so you look like a market leader before your product even goes live.
              </p>
            </div>
          </div>

          {/* ── WHAT WE BUILD (6 DIMENSIONS) ── */}
          <div className={styles.chapter} id="architecture">
            <h2 className={styles.chapterTitle}>The Six Pillars of Our Web Build</h2>
            <p className={styles.prose} style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 0 }}>
              Every web presence we ship incorporates technical excellence, search intelligence, and conversion ergonomics.
            </p>
            <div className={styles.coverGrid}>
              {WEB_DIMENSIONS.map((dim) => (
                <div key={dim.num} className={styles.coverCard}>
                  <div className={styles.coverCardNum}>{dim.num}</div>
                  <div className={styles.coverCardTitle}>{dim.title}</div>
                  <div className={styles.coverCardDesc}>{dim.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── DELIVERABLES ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>What You Receive at Handoff</h2>
            <div className={styles.prose}>
              <p>
                Everything is delivered with full documentation and zero proprietary dependencies. You own every line of code, every design asset, and every configuration.
              </p>
            </div>
            <div className={styles.deliverableList}>
              {DELIVERABLES.map((item) => (
                <div key={item.title} className={styles.deliverableItem}>
                  <div className={styles.deliverableIcon}>{item.icon}</div>
                  <div className={styles.deliverableBody}>
                    <div className={styles.deliverableTitle}>{item.title}</div>
                    <div className={styles.deliverableDesc}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── COMPARISON TABLE ── */}
          <div className={styles.chapter}>
            <h2 className={styles.chapterTitle}>Launch Studio Sprint vs Traditional Agencies</h2>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '1fr 1fr 1fr' }}
            >
              <div
                className={styles.dataTableHeader}
                style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
              >
                <div className={styles.dataTableHeaderCell}>Dimension</div>
                <div className={styles.dataTableHeaderCell}>Launch Studio Web Sprint</div>
                <div className={styles.dataTableHeaderCell}>Traditional Agency</div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className={styles.dataTableRow}
                  style={{ gridTemplateColumns: '1fr 1fr 1fr' }}
                >
                  <div className={`${styles.dataTableCell} ${styles.dim}`}>{row.dimension}</div>
                  <div className={`${styles.dataTableCell} ${styles.accent}`}>{row.sprint}</div>
                  <div className={styles.dataTableCell}>{row.agency}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── BACK LINK ── */}
          <Link href="/services/launch-studio" className={styles.backLink}>
            ← Back to Launch Studio Overview
          </Link>
        </div>

        {/* ── FINAL CTA ── */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            Ready to Build Your Digital Flagship?
          </h2>
          <p className={styles.ctaSubtext}>
            Let&rsquo;s discuss your concept, target market, and timeline. We will deliver a scoped proposal and get your build started immediately.
          </p>
          <div className={styles.ctaBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Book a Web Sprint Call"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-web-presence-footer"
              pillarId="web-presence"
              initialPlatforms={['web-nextjs']}
              initialTimeline="30_days"
            />
            <Link href="/services/launch-studio/mvp-build" className={styles.ctaBtnGhost}>
              Next: MVP Development →
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
