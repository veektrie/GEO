'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import Link from 'next/link'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import styles from './landing.module.css'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EchelonWaitlistModal from '@/components/EchelonWaitlistModal'
import SolarHero from '@/components/SolarHero'
import ExecutiveEnquirySection from '@/components/ExecutiveEnquirySection'
import FloatingGlobeCta from '@/components/FloatingGlobeCta'


const TERMINAL_SEQUENCE = [
  { text: '$ strata gtm --run diagnostic --client acme.io', type: 'cmd' },
  { text: '> Loading pipeline data...', type: 'prompt' },
  { text: '✓ ICP profile confirmed. 3 target segments identified.', type: 'ok' },
  { text: '> Auditing positioning vs. 6 named competitors...', type: 'prompt' },
  { text: '✓ Bottleneck: positioning gap at mid-funnel. Win rate: 28%.', type: 'ok' },
  { text: '> Mapping CRM coverage and deal-stage leakage...', type: 'prompt' },
  { text: '✓ 4 friction points flagged. Roadmap generated.', type: 'ok' },
  { text: '> Deploying GTM Engine: acquisition + lifecycle systems live.', type: 'accent' },
  { text: '> STATUS: REVENUE SYSTEM ACTIVE.', type: 'accent' },
]

const PIPELINE = [
  {
    phase: 'Step 01',
    title: 'Scan Site and Competitors',
    desc: 'Strata crawls your site and your top competitors to identify every topic they rank for that you do not. The output is a prioritised content gap matrix, updated weekly.',
    code: `scan(domain, competitors)\n  .find_gaps()\n  .rank_by_priority() # 47 gaps found`,
  },
  {
    phase: 'Step 02',
    title: 'Write Accurate, Unique Content',
    desc: 'The engine writes each article using multiple AI models and cross-checks every claim across independent sources. Nothing publishes without verification.',
    code: `write(topic, check_with=["gpt","gemini","mistral"])\n  .verify_facts(accuracy=0.97)`,
  },
  {
    phase: 'Step 03',
    title: 'Publish Directly to Your Site',
    desc: 'Verified articles (complete with the structured data AI engines require) are pushed directly to your Next.js, Webflow, or WordPress site. No copy-pasting.',
    code: `publish(article, schema=jsonld)\n  .to(target="nextjs") # 200 OK`,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }),
}

function PipelineSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [active, setActive] = useState(2)

  useEffect(() => {
    if (!inView) return
    PIPELINE.forEach((_, i) => {
      setTimeout(() => setActive(i), i * 350)
    })
  }, [inView])

  const codeLines = [
    PIPELINE[0].code.split('\n'),
    PIPELINE[1].code.split('\n'),
    PIPELINE[2].code.split('\n'),
  ]

  return (
    <section id="pipeline" className={styles.section} ref={ref}>
      <div className="container">
        <motion.div className={styles.sectionHead} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>

          <h2 className={`display-xl ${styles.displayTitle}`}>Proprietary Intelligence. Built In.</h2>
          <p className={styles.sectionSubtext}>
            While our GTM practice builds your revenue architecture, the engine runs the continuous intelligence layer: scanning market signals, verifying claims, and automating deployment.
          </p>
        </motion.div>

        <div className={styles.howGrid}>
          {PIPELINE.map((step, i) => (
            <motion.div
              key={step.phase}
              className={`${styles.howCard} ${active >= i ? styles.howCardActive : ''}`}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={fadeUp}
            >
              {/* Visual Preview */}
              <div className={styles.howPreview}>
                <div className={styles.howPreviewDots}>
                  <span /><span /><span />
                </div>
                <div className={styles.howPreviewBody}>
                  <div className={styles.howCodeBlock}>
                    {codeLines[i].map((line, j) => (
                      <div key={j} className={styles.howCodeLine}>
                        <span className={styles.howCodeNum}>{j + 1}</span>
                        <span className={styles.howCodeText}>{line}</span>
                      </div>
                    ))}
                    <div className={styles.howCodeLine}>
                      <span className={styles.howCodeNum}>&nbsp;</span>
                      {active >= i && <span className={styles.howCodeCursor} />}
                    </div>
                  </div>
                  <div className={`${styles.howStatusBar} ${active >= i ? styles.howStatusBarDone : ''}`}>
                    <span className={styles.howStatusDot} />
                    {active >= i ? 'EXECUTED SUCCESSFULLY' : 'AWAITING TRIGGER...'}
                  </div>
                </div>
              </div>

              {/* Step Badge + Text */}
              <div className={styles.howBadge}>{step.phase}</div>
              <div className={styles.howTitle}>{step.title}</div>
              <p className={styles.howDesc}>{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── SYNTHESIS: CRYPTOGRAPHIC AUTHORITY ── */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={4}
          variants={fadeUp}
          className={styles.synthesisContainer}
        >
          {/* Header Row: Title on Left, Description on Right */}
          <div className={styles.synthesisHeaderRow}>
            <div className={styles.synthesisHeaderLeft}>
              <h3 className={styles.synthesisHeading}>
                Strata makes capturing digital authority effortless.
              </h3>
            </div>
            <div className={styles.synthesisHeaderRight}>
              <p className={styles.synthesisIntro}>
                Continuous competitor intelligence, multi-model consensus verification, and immutable cryptographic proofs: published directly to your CMS at scale.
              </p>
            </div>
          </div>

          {/* 4 Feature Columns matching template design */}
          <div className={styles.synthesisColumnsGrid}>
            {/* Col 1: Real-time competitor scanning */}
            <div className={styles.synthesisCol}>
              <div className={`${styles.synthesisColBar} ${styles.barCyan}`} />
              <div className={styles.synthesisColContent}>
                <div className={styles.synthesisStatRow}>
                  <span className={`${styles.synthesisIconBadge} ${styles.iconCyan}`} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </span>
                  <span className={styles.synthesisColStat}>24/7</span>
                </div>
                <div className={styles.synthesisColTitle}>Real-time competitor scanning</div>
                <p className={styles.synthesisColDesc}>
                  Continuous autonomous crawling of competitor topic graphs and immediate gap detection.
                </p>
              </div>
            </div>

            {/* Col 2: Multi-model fact verification */}
            <div className={styles.synthesisCol}>
              <div className={`${styles.synthesisColBar} ${styles.barLime}`} />
              <div className={styles.synthesisColContent}>
                <div className={styles.synthesisStatRow}>
                  <span className={`${styles.synthesisIconBadge} ${styles.iconLime}`} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                  </span>
                  <span className={styles.synthesisColStat}>99.8%</span>
                </div>
                <div className={styles.synthesisColTitle}>Multi-model fact verification</div>
                <p className={styles.synthesisColDesc}>
                  Every factual claim triangulated across Gemini, Claude, and Mistral to eliminate hallucinations.
                </p>
              </div>
            </div>

            {/* Col 3: Direct CMS publishing */}
            <div className={styles.synthesisCol}>
              <div className={`${styles.synthesisColBar} ${styles.barBlue}`} />
              <div className={styles.synthesisColContent}>
                <div className={styles.synthesisStatRow}>
                  <span className={`${styles.synthesisIconBadge} ${styles.iconBlue}`} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                  <span className={styles.synthesisColStat}>Direct</span>
                </div>
                <div className={styles.synthesisColTitle}>Direct CMS publishing</div>
                <p className={styles.synthesisColDesc}>
                  Headless deployment with structured JSON-LD schemas pushed straight to production.
                </p>
              </div>
            </div>

            {/* Col 4: Cryptographic authority */}
            <div className={styles.synthesisCol}>
              <div className={`${styles.synthesisColBar} ${styles.barPurple}`} />
              <div className={styles.synthesisColContent}>
                <div className={styles.synthesisStatRow}>
                  <span className={`${styles.synthesisIconBadge} ${styles.iconPurple}`} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </span>
                  <span className={styles.synthesisColStat}>100%</span>
                </div>
                <div className={styles.synthesisColTitle}>Cryptographic authority</div>
                <p className={styles.synthesisColDesc}>
                  Cryptographic Merkle hash anchored to the ledger as permanent proof of originality.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Row to Engine Architecture, Proof Case Studies & RevOps Systems */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={5}
          variants={fadeUp}
          style={{ marginTop: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}
        >
          <Link href="/pipeline" className={styles.heroCtaPrimaryBtn}>
            Explore Engine Architecture &rarr;
          </Link>
          <Link href="/proof" className={styles.heroCtaSecondaryBtn}>
            View Proof &amp; Case Studies &rarr;
          </Link>
          <Link href="/services/gtm-engineering/revenue-systems" className={styles.heroCtaSecondaryBtn}>
            View RevOps System &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

const FEATURES = [
  {
    num: '01',
    tag: 'Auto Link Repair',
    title: 'Links That Fix Themselves',
    desc: 'As new articles publish, Strata connects them to older ones and repairs any broken links. Your internal link graph stays intact without manual work.',
  },
  {
    num: '02',
    tag: 'Click Rate Optimizer',
    title: 'Rewrites Low-Performing Titles',
    desc: 'When an article\'s click rate drops below threshold, Strata detects it and rewrites the title. No manual intervention needed.',
  },
  {
    num: '03',
    tag: 'Location-Based Content',
    title: 'Each City Sees the Right Version',
    desc: 'A visitor from Lagos sees a Lagos page. A visitor from Abuja sees an Abuja page. One article, adapted by location, automatically.',
  },
  {
    num: '04',
    tag: 'Trend Detection',
    title: 'Rewrites Before You Fall Behind',
    desc: 'Strata monitors search trends and queues rewrites when a topic shifts. Your content does not go stale.',
  },
]

function FeatureSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        <motion.div className={styles.dualHeader} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <div className={styles.dualHeaderLeft}>

            <h2 className={`display-xl ${styles.displayTitle}`} style={{ margin: 0 }}>Persistent<br />Optimization.</h2>
          </div>
          <div className={styles.dualHeaderRight}>
            <p className={styles.sectionSubtext} style={{ margin: 0 }}>Conventional tools conclude at publication. Strata maintains your infrastructure, optimizing link topology, click-through performance, and geocentric relevance indefinitely.</p>
          </div>
        </motion.div>

        <motion.div className={styles.featureBento} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>
          {/* Left column: features 01 + 02 */}
          <div className={styles.featureBentoCol}>
            {FEATURES.slice(0, 2).map(f => (
              <div key={f.num} className={styles.featureBentoCard}>
                <div className={styles.featureBentoNum}>{f.num}</div>
                <div className={styles.featureBentoTitle}>{f.title}</div>
                <p className={styles.featureBentoDesc}>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Center visual panel */}
          <div className={styles.featureBentoCenterPanel}>
            <div className={styles.featureBentoEngineHeader}>
              <div className={styles.featureBentoEngineBadge}>
                <span className={styles.featureBentoEngineStatusDot} />
                <span>AUTONOMOUS ACTIVE</span>
              </div>
              <div className={styles.featureBentoEngineTitleLabel}>SYS_CORE_V2</div>
            </div>

            <div className={styles.featureBentoVisualContainer}>
              <svg className={styles.topologySvg} viewBox="0 0 280 280">
                <defs>
                  <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                
                <circle cx="140" cy="140" r="80" fill="url(#centerGlow)" />
                
                {/* Connected lines (Topology links) */}
                {[
                  { x: 50, y: 60 },
                  { x: 230, y: 60 },
                  { x: 50, y: 220 },
                  { x: 230, y: 220 }
                ].map((node, i) => (
                  <g key={i}>
                    <motion.line
                      x1={node.x}
                      y1={node.y}
                      x2="140"
                      y2="140"
                      stroke="rgba(255, 255, 255, 0.08)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      animate={{ strokeDashoffset: [0, -20] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    />
                    {/* Glowing particle flow */}
                    <motion.circle
                      r="3"
                      fill="var(--accent)"
                      animate={{
                        cx: [node.x, 140],
                        cy: [node.y, 140],
                        opacity: [0, 1, 1, 0]
                      }}
                      transition={{
                        cx: { duration: 2.8, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" },
                        cy: { duration: 2.8, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" },
                        opacity: { duration: 2.8, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }
                      }}
                    />
                  </g>
                ))}

                {/* Satellite Node circles */}
                {[
                  { x: 50, y: 60, tag: "CRAWL" },
                  { x: 230, y: 60, tag: "RAG" },
                  { x: 50, y: 220, tag: "BASE" },
                  { x: 230, y: 220, tag: "AEO" }
                ].map((node, i) => (
                  <g key={i}>
                    <circle cx={node.x} cy={node.y} r="18" fill="#090909" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
                    <circle cx={node.x} cy={node.y} r="24" fill="url(#nodeGlow)" />
                    <text x={node.x} y={node.y + 3} textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5" fontFamily="var(--font-mono)" letterSpacing="0.02em">
                      {node.tag}
                    </text>
                  </g>
                ))}

                {/* Outer spinning crosshair ring */}
                <motion.circle
                  cx="140"
                  cy="140"
                  r="44"
                  fill="none"
                  stroke="rgba(212, 255, 0, 0.18)"
                  strokeWidth="1"
                  strokeDasharray="10 30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />

                {/* Central Engine Node */}
                <circle cx="140" cy="140" r="32" fill="#0b0b0b" stroke="var(--accent)" strokeWidth="1.5" />
                <circle cx="140" cy="140" r="38" fill="none" stroke="rgba(212, 255, 0, 0.08)" strokeWidth="1" />
                <motion.circle
                  cx="140"
                  cy="140"
                  r="28"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.5"
                  strokeDasharray="2 6"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <text x="140" y="143" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="bold" fontFamily="var(--font-mono)" letterSpacing="0.08em">
                  CORE
                </text>
              </svg>
            </div>

            <div className={styles.featureBentoEngineFeed}>
              <div className={styles.feedHeader}>
                <span className={styles.feedTitle}>EVENT LOG [VERIFIED_ONCHAIN]</span>
                <span className={styles.feedBlock}>BLOCK #24819</span>
              </div>
              <div className={styles.feedLinesContainer}>
                {[
                  { time: "14:22:01", color: '#32D74B', text: 'AutoLink: connected Lagos index to root node' },
                  { time: "14:22:15", color: '#32D74B', text: 'AEO_Opt: Title rewrite completed [CTR +8.4%]' },
                  { time: "14:22:42", color: 'var(--accent)', text: 'Vampire: Semantics gap detected in Linear' },
                  { time: "14:23:05", color: '#32D74B', text: 'Proofs: Cryptographic notary published to Base L2' },
                  { time: "14:23:18", color: 'var(--accent)', text: 'SelfHeal: GSC CTR below threshold, queued rewrite' },
                ].map((line, i) => (
                  <motion.div
                    key={i}
                    className={styles.featureBentoFeedLine}
                    initial={{ opacity: 0, x: -8 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.4 }}
                  >
                    <span className={styles.feedTime}>{line.time}</span>
                    <span className={styles.feedDot} style={{ background: line.color }} />
                    <span className={styles.feedText}>{line.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: features 03 + 04 */}
          <div className={styles.featureBentoCol}>
            {FEATURES.slice(2).map(f => (
              <div key={f.num} className={styles.featureBentoCard}>
                <div className={styles.featureBentoNum}>{f.num}</div>
                <div className={styles.featureBentoTitle}>{f.title}</div>
                <p className={styles.featureBentoDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const TESTIMONIALS = [
  {
    quote: 'Our GTM pipeline was fragmented across three separate agencies. Strata audited our positioning and engineered our RevOps architecture in 9 weeks. Qualified deal velocity increased 3.2x without expanding our sales headcount.',
    name: 'Alexander Wright',
    role: 'Managing Director, Cohorte Financial',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Cohorte',
  },
  {
    quote: 'Most growth agencies pitch generic campaign tactics. Strata engineered our category claim and aligned our ICP scoring directly with our product capabilities. Conversion rate from demo to contract doubled.',
    name: 'Tolu Oladipo',
    role: 'Head of Revenue, OneDosh Payments',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=OneDosh',
  },
  {
    quote: 'Strata\'s diagnostic audit identified structural deal leakage in our mid-funnel that we had missed for two quarters. Their team built our acquisition throughline and embedded RevOps protocols in 60 days.',
    name: 'Sarah Jenkins',
    role: 'VP of Growth, Orokii',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Orokii',
  },
  {
    quote: 'In institutional financial tech, clarity is everything. Strata eliminated vague marketing jargon from our narrative architecture and delivered clean machine-readable documentation. Institutional pipeline expanded past $40M.',
    name: 'Elena Rostova',
    role: 'Chief Commercial Officer, Aegis Protocol',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Aegis',
  },
  {
    quote: 'Strata replaced our fragmented agency stack with a single connected revenue system. Their diagnostic-first model gave us complete clarity on account fit and pricing strategy before we spent a dollar on acquisition.',
    name: 'Kola Adeyemi',
    role: 'Founder, AFS Group',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=AFS',
  },
]

// ── FAQ Data ─────────────────────────────────────────────────────────────────
const HOME_FAQS = [
  {
    q: "How does this relate to Strata's other offerings?",
    a: 'GTM Engineering is a distinct practice within Strata. While our core platform focuses on AEO and autonomous content authority, the GTM Engineering team builds the broader revenue systems required to convert that authority into pipeline.',
  },
  {
    q: "We haven't built our product yet — can Strata still help?",
    a: "Yes. Launch Studio is our dedicated practice for idea-stage and pre-product founders. We build your website, engineer your MVP (web, mobile, fintech, or Web3), and map your Africa-first market entry — all as one engagement. Once you have a live product and early data, you can graduate directly into the GTM Engineering practice.",
  },
  {
    q: "What's the difference between GTM Engineering and Launch Studio?",
    a: "GTM Engineering is for founders who already have a working product and pipeline data and need to scale their revenue system. Launch Studio is for founders who are still in the build or pre-launch stage — we build the product and the market entry plan together. Think of Launch Studio as the upstream step that feeds into GTM Engineering.",
  },
  {
    q: 'How is this different from hiring a marketing agency?',
    a: 'Marketing agencies optimise for campaign activity and lead volume. GTM Engineering optimises for system architecture: we build the CRM workflows, pricing structures, and positioning logic required for revenue to scale efficiently.',
  },
  {
    q: 'Do you work with early-stage or only growth-stage companies?',
    a: 'We work across the full founder lifecycle. Early-stage and pre-product founders start with Launch Studio. Companies with a validated product and early pipeline data start with GTM Engineering. Both practices are under the same roof so the transition is seamless.',
  },
  {
    q: 'What industries do you specialise in?',
    a: 'Our core expertise is in deeply technical B2B infrastructure: fintech, payments, B2B AI, and logistics-adjacent platforms, with specific fluency in African and emerging market operations.',
  },
  {
    q: 'What do I need to have in place before starting GTM Engineering?',
    a: 'You need an active product, a baseline of historical pipeline data (even if messy), and a commitment from leadership to restructure processes based on evidence.',
  },
  {
    q: 'How long until we see results?',
    a: 'The diagnostic phase completes in weeks 1–3. System build-out occurs in weeks 4–7. Early conversion improvements typically surface within the first 60 days of the new system going live.',
  },
]

function FaqSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        <motion.div
          className={styles.sectionHead}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <h2 className={`display-xl ${styles.displayTitle}`}>Frequently Asked Questions</h2>
          <p className={styles.sectionSubtext}>
            Everything you need to know about how Strata GTM Engineering works.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={2}
          style={{ maxWidth: 760, margin: '0 auto' }}
        >
          {HOME_FAQS.map((faq, i) => (
            <details
              key={i}
              style={{
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                padding: '0',
              }}
            >
              <summary
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '20px 0',
                  cursor: 'pointer',
                  listStyle: 'none',
                  fontFamily: 'var(--font-display)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  gap: '16px',
                }}
              >
                <span>{faq.q}</span>
                <span style={{
                  flexShrink: 0,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  color: 'var(--accent)',
                  fontWeight: 300,
                }}>+</span>
              </summary>
              <p style={{
                padding: '0 0 20px 0',
                margin: 0,
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-sans)',
              }}>
                {faq.a}
              </p>
            </details>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialSection() {
  const [activeIdx, setActiveIdx] = useState(0)

  const next = () => setActiveIdx(i => (i + 1) % TESTIMONIALS.length)
  const prev = () => setActiveIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  const gridMapping = [0, null, 1, null, 2, null, 3, null, 4]

  return (
    <section className={styles.testoNewSection}>
      <div className="container">
        <div className={styles.testoNewWrapper}>
          
          {/* Left: Avatar Grid */}
          <div className={styles.testoNewLeft}>
            {gridMapping.map((tIdx, slot) => {
              if (tIdx === null) {
                return <div key={slot} className={styles.testoGridItemEmpty} />
              }
              const isActive = activeIdx === tIdx
              const t = TESTIMONIALS[tIdx]
              return (
                <div 
                  key={slot} 
                  className={`${styles.testoGridItem} ${styles.testoGridItemClickable} ${isActive ? styles.testoGridItemActive : ''}`}
                  onClick={() => setActiveIdx(tIdx)}
                >
                  <img src={t.image} alt={t.name} className={styles.testoAvatar} />
                </div>
              )
            })}
          </div>

          {/* Right: Testimonial Content */}
          <div className={styles.testoNewRight}>
            <div className={styles.testoQuoteIcon}>“</div>
            <p className={styles.testoText}>{TESTIMONIALS[activeIdx].quote}</p>
            <div className={styles.testoAuthorWrap}>
              <div className={styles.testoName}>{TESTIMONIALS[activeIdx].name}</div>
              <div className={styles.testoRole}>{TESTIMONIALS[activeIdx].role}</div>
            </div>
            <div className={styles.testoNav}>
              <button className={styles.testoNavBtn} onClick={prev}>←</button>
              <button className={styles.testoNavBtn} onClick={next}>→</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

function AboutStrataSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="about" className={styles.aboutStrataSection} ref={ref}>
      <div className="container">
        {/* Top Header Row */}
        <motion.div
          className={styles.aboutHeaderRow}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          {/* Eyebrow Label on Left */}
          <div className={styles.aboutEyebrow}>About Strata</div>

          {/* Large Headline on Right with Dual-Color Typography */}
          <div className={styles.aboutHeadlineWrap}>
            <h2 className={styles.aboutHeadlineText}>
              At Strata, we believe revenue growth isn&rsquo;t about activity: it&rsquo;s about architecture. We operate as a GTM Engineering practice built for founders ready to turn product demand into{' '}
              <span className={styles.aboutHeadlineDim}>
                repeatable, compounding revenue systems. From forensic positioning audits to embedded RevOps infrastructure, we blend strategy and engineering to turn interest into predictable yield.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* Bottom Cards & Callout Row */}
        <motion.div
          className={styles.aboutBottomRow}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={2}
        >
          {/* Card 1: Image Card (Team / Architects) */}
          <div className={styles.aboutImageCard}>
            <img src="/hero-team.jpg" alt="Strata GTM Team" className={styles.aboutCardImg} />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageBadge}>
              <span className={styles.aboutBadgeDot} />
              <span>GTM ARCHITECTURE</span>
            </div>
          </div>

          {/* Card 2: Shield Image Card */}
          <div className={styles.aboutImageCard}>
            <img src="/hero-shield.jpg" alt="Strata Brand Shield" className={styles.aboutCardImg} />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageBadge}>
              <span className={styles.aboutBadgeDot} style={{ background: 'var(--accent)' }} />
              <span>SYSTEM VERIFICATION</span>
            </div>
          </div>

          {/* Right Text Block & Callout */}
          <div className={styles.aboutCalloutBlock}>
            <div>
              <h3 className={styles.aboutCalloutTitle}>
                Our GTM Architects &amp;<br />System Engineers
              </h3>
              <p className={styles.aboutCalloutDesc}>
                Commercial operators and revenue architects building connected growth stacks for fintech, payments, and B2B AI leaders.
              </p>
            </div>
            <Link href="/services/gtm-engineering" className={styles.aboutPillBtn}>
              Learn More &rarr;
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ProcessAndAudienceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        {/* Timeline Header */}
        <motion.div
          className={styles.sectionHead}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >

          <h2 className={`display-xl ${styles.displayTitle}`}>From Diagnosis to Repeatable Revenue.</h2>
          <p className={styles.sectionSubtext}>
            Every engagement follows a structured 3-phase methodology: auditing commercial friction, standing up revenue architecture, and scaling acquisition velocity.
          </p>
        </motion.div>

        {/* 3-Step Timeline Grid */}
        <div className={styles.processTimelineGrid}>
          {[
            {
              num: 'STEP 01',
              title: 'Diagnose (Weeks 1:3)',
              sub: 'Commercial Baseline & Audit',
              desc: 'Confirm the real commercial baseline, lock ICP scoring parameters, audit category positioning against named competitors, and rank revenue bottlenecks.',
            },
            {
              num: 'STEP 02',
              title: 'Build (Weeks 4:7)',
              sub: 'Revenue Architecture & RevOps',
              desc: 'Stand up CRM pipeline stages, automated deal qualification rules, sales engineering playbooks, and proof/reference infrastructure.',
            },
            {
              num: 'STEP 03',
              title: 'Activate & Scale (Weeks 8+)',
              sub: 'Acquisition & Continuous Yield',
              desc: 'Launch named-account outbound, intent-data pipelines, and referral networks while measuring deal velocity and scaling payback efficiency.',
            },
          ].map((step, i) => (
            <motion.div
              key={step.num}
              className={styles.processStepCard}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={fadeUp}
            >
              <div className={styles.processStepNum}>{step.num}</div>
              <h3 className={styles.processStepTitle}>{step.title}</h3>
              <div className={styles.processStepSub}>{step.sub}</div>
              <p className={styles.processStepDesc}>{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Audience Fit Comparison */}
        <motion.div
          className={styles.audienceCompareGrid}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={3}
        >
          <div className={styles.audienceCardFor}>
            <div className={styles.audienceCardHeader} style={{ color: '#32D74B' }}>
              <span>✓</span> Designed For
            </div>
            <ul className={styles.audienceCardList}>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                Founders with a working product seeking a repeatable, compounding revenue engine.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                Companies with active pipeline data needing to eliminate deal-stage leakage and mid-funnel friction.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                Leadership teams ready to focus on high-LTV target segments rather than marketing to everyone.
              </li>
            </ul>
          </div>

          <div className={styles.audienceCardNotFor}>
            <div className={styles.audienceCardHeader} style={{ color: '#FF453A' }}>
              <span>✕</span> Not Designed For This Practice
            </div>
            <ul className={styles.audienceCardList}>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>•</span>
                Pre-product founders still building or validating their core idea — see{' '}
                <Link href="/services/launch-studio" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Launch Studio →</Link>
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>•</span>
                Teams looking strictly for short-term campaign execution (one-off ads, social posts) without underlying system architecture.
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}



function ServicePillarsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const scrollTrackRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [activeIdx, setActiveIdx] = useState<number>(0)

  const pillarsData = [
    {
      id: 'diagnostic',
      title: 'Diagnostic Audit',
      desc: 'Forensic analysis of commercial friction, pipeline gaps, and revenue bottlenecks before capital deployment.',
      href: '/services/gtm-engineering/diagnostic',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      )
    },
    {
      id: 'revops',
      title: 'GTM & RevOps Engine',
      desc: 'Streamline revenue architecture, CRM deal-stage logic, and automated pipeline execution at scale.',
      href: '/services/gtm-engineering/revenue-systems',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
    },
    {
      id: 'positioning',
      title: 'Positioning & Narrative',
      desc: 'Defensible category positioning and value narrative architecture that closes deals without price discounting.',
      href: '/services/gtm-engineering/positioning-messaging',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    },
    {
      id: 'acquisition',
      title: 'Acquisition Velocity',
      desc: 'Targeted outbound execution, intent data integration, and high-LTV account penetration systems.',
      href: '/services/gtm-engineering/acquisition-partnerships',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    },
    {
      id: 'launch-studio',
      title: 'Launch Studio',
      desc: 'Your founding team for the first 90 days. We build your website, engineer your MVP, and map your Africa-first market entry.',
      href: '/services/launch-studio',
      badge: 'NEW',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      )
    }
  ]

  const handleScroll = () => {
    if (!scrollTrackRef.current) return
    const { scrollLeft, clientWidth } = scrollTrackRef.current
    if (clientWidth === 0) return
    // Approximate card width + gap (card ~84vw or max 320px + 16px gap)
    const cardStep = Math.min(320, clientWidth * 0.84) + 16
    const newIdx = Math.min(pillarsData.length - 1, Math.max(0, Math.round(scrollLeft / cardStep)))
    setActiveIdx(newIdx)
  }

  const scrollToCard = (index: number) => {
    if (!scrollTrackRef.current) return
    const clientWidth = scrollTrackRef.current.clientWidth || 320
    const cardStep = Math.min(320, clientWidth * 0.84) + 16
    scrollTrackRef.current.scrollTo({
      left: index * cardStep,
      behavior: 'smooth',
    })
    setActiveIdx(index)
  }

  const handlePrev = () => {
    scrollToCard(Math.max(0, activeIdx - 1))
  }

  const handleNext = () => {
    scrollToCard(Math.min(pillarsData.length - 1, activeIdx + 1))
  }

  return (
    <section id="pillars" className={`${styles.section} ${styles.pillarsSectionWrap}`} ref={ref}>
      <div className="container">
        {/* Header Row: Title on Left, Text + CTA on Right */}
        <motion.div
          className={styles.pillarsHeaderRow}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <div className={styles.pillarsHeaderLeft}>
            <h2 className={styles.pillarsHeaderTitle}>
              Solutions Tailored<br />for Your Growth
            </h2>
          </div>
          <div className={styles.pillarsHeaderRight}>
            <p className={styles.pillarsHeaderDesc}>
              We fuel bold commercial engines, driving predictable yield forward with diagnostic precision.
            </p>
            <Link href="/services/gtm-engineering" className={styles.pillarsHeaderBtn}>
              Get Started &rarr;
            </Link>
          </div>
        </motion.div>

        {/* Mobile Swipe Hint Badge with Animated Hand Icon */}
        <div className={styles.pillarsSwipeHint}>
          <span className={styles.pillarsSwipeHandIcon} aria-hidden="true">👆</span>
          <span>Swipe to explore pillars ({activeIdx + 1} of {pillarsData.length})</span>
          <span className={styles.pillarsSwipeArrow} aria-hidden="true">&rarr;</span>
        </div>

        {/* 5-Card Deck Grid: Desktop Grid + Mobile Swipeable Snap Track */}
        <motion.div
          ref={scrollTrackRef}
          onScroll={handleScroll}
          className={styles.pillarsDeckGrid}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={2}
        >
          {pillarsData.map((pillar, idx) => {
            const isActive = activeIdx === idx
            const p = pillar as typeof pillar & { badge?: string }
            return (
              <Link
                key={pillar.id}
                href={pillar.href}
                className={`${styles.pillarDeckCard} ${isActive ? styles.pillarDeckCardActive : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                style={{ textDecoration: 'none', position: 'relative' }}
              >
                {/* NEW badge for Launch Studio */}
                {p.badge && (
                  <div style={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 8,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: isActive ? '#000' : '#000',
                    background: isActive ? 'var(--strata-green)' : 'var(--accent)',
                    padding: '2px 7px',
                    borderRadius: 4,
                    textTransform: 'uppercase',
                  }}>
                    {p.badge}
                  </div>
                )}
                <div className={styles.pillarDeckCardIcon}>
                  {pillar.icon}
                </div>
                <h3 className={styles.pillarDeckCardTitle}>
                  {pillar.title}
                </h3>
                <p className={styles.pillarDeckCardDesc}>
                  {pillar.desc}
                </p>
                <div 
                  style={{ 
                    marginTop: 'auto', 
                    paddingTop: '24px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    fontSize: '13px', 
                    fontWeight: 700, 
                    fontFamily: 'var(--font-mono)',
                    color: isActive ? '#000000' : 'var(--accent)',
                  }}
                >
                  <span>Explore Pillar</span>
                  <span style={{ color: isActive ? '#000' : 'var(--accent)' }}>&rarr;</span>
                </div>
              </Link>
            )
          })}
        </motion.div>

        {/* Mobile Navigation Controls: Arrow Buttons & Dots */}
        <div className={styles.pillarsMobileNavRow}>
          <button
            type="button"
            className={styles.pillarsNavArrowBtn}
            onClick={handlePrev}
            disabled={activeIdx === 0}
            aria-label="Previous pillar"
          >
            &larr;
          </button>
          <div className={styles.pillarsDotsTrack} role="tablist" aria-label="Pillar Slides">
            {pillarsData.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`${styles.pillarsDot} ${activeIdx === i ? styles.pillarsDotActive : ''}`}
                onClick={() => scrollToCard(i)}
                aria-label={`Go to ${p.title}`}
                role="tab"
                aria-selected={activeIdx === i}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.pillarsNavArrowBtn}
            onClick={handleNext}
            disabled={activeIdx === pillarsData.length - 1}
            aria-label="Next pillar"
          >
            &rarr;
          </button>
        </div>
      </div>
    </section>
  )
}

function ProblemAndWhySection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="paradigm" className={`${styles.section} ${styles.metricsSectionWrap}`} ref={ref}>
      <div className="container">
        {/* Header Row */}
        <motion.div
          className={styles.metricsHeaderRow}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <div className={styles.metricsHeaderLeft}>

            <h2 className={styles.metricsHeaderTitle}>
              The Numbers<br />Behind Success
            </h2>
          </div>
          <div className={styles.metricsHeaderRight}>
            <p className={styles.metricsHeaderDesc}>
              Traditional retainers burn capital on unintegrated activity. Strata replaces guesswork with quantitative revenue architecture.
            </p>
            <Link href="/services/gtm-engineering/diagnostic" className={styles.metricsHeaderBtn}>
              Get Started &rarr;
            </Link>
          </div>
        </motion.div>

        {/* 3 Metric Cards Grid */}
        <motion.div
          className={styles.metricsCardsGrid}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={2}
        >
          {/* Card 1: Lime Green Card */}
          <div className={`${styles.metricCard} ${styles.metricCardLime}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>3.4x</span>
              <span className={styles.metricCardLabel}>Pipeline Yield</span>
            </div>
            <p className={styles.metricCardDesc}>
              Replacing fragmented agency execution with diagnostic RevOps architecture to unlock compounding sales velocity.
            </p>
          </div>

          {/* Card 2: Pure White Card */}
          <div className={`${styles.metricCard} ${styles.metricCardWhite}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>98%</span>
              <span className={styles.metricCardLabel}>System Precision</span>
            </div>
            <p className={styles.metricCardDesc}>
              Forensic end-to-end telemetry across your entire customer acquisition funnel from initial ICP intent to closed deals.
            </p>
          </div>

          {/* Card 3: Sleek Dark Card */}
          <div className={`${styles.metricCard} ${styles.metricCardDark}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>100%</span>
              <span className={styles.metricCardLabel}>System Ownership</span>
            </div>
            <p className={styles.metricCardDesc}>
              Full technical playbooks and operational RevOps handoff so your internal commercial team retains total system control.
            </p>
          </div>
        </motion.div>

        {/* Restored Full 3-Column Comparison Matrix */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={3}
          style={{ marginTop: '64px' }}
        >
          <div className={styles.sectionHead} style={{ marginBottom: '32px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Why Choose Strata: The Structural Contrast
            </h3>
            <p className={styles.sectionSubtext}>
              Most companies don&rsquo;t have a marketing problem. They have a systems problem. Running more activity on top of a broken system produces more expensive noise.
            </p>
          </div>

          <div className={styles.matrixWrap}>
            <div className={styles.matrixHeader}>
              {[
                { label: 'Traditional Agency', active: false },
                { label: 'Fragmented GTM Stack', active: false },
                { label: 'Strata GTM Engineering', active: true },
              ].map(col => (
                <div key={col.label} className={`${styles.matrixHeaderCell} ${col.active ? styles.active : styles.obsolete}`}>
                  <div className={styles.matrixStatusDot} style={{ background: col.active ? 'var(--accent)' : 'var(--text-muted)' }} />
                  <h3>{col.label}</h3>
                </div>
              ))}
            </div>
            <div className={styles.matrixBody}>
              {[
                {
                  rows: [
                    { label: 'Approach', val: 'Campaign execution' },
                    { label: 'System Coverage', val: 'Activity, not architecture' },
                    { label: 'Time to Results', val: '3–6 months' },
                    { label: 'Commercial Model', val: 'High OpEx retainer' },
                  ],
                },
                {
                  rows: [
                    { label: 'Approach', val: 'Tools without strategy' },
                    { label: 'System Coverage', val: 'Siloed, no throughline' },
                    { label: 'Time to Results', val: 'Unclear' },
                    { label: 'Commercial Model', val: 'Unpredictable ROI' },
                  ],
                },
                {
                  active: true,
                  rows: [
                    { label: 'Approach', val: 'System architecture', accent: true },
                    { label: 'System Coverage', val: 'Market → Revenue, end-to-end', accent: true },
                    { label: 'Time to Results', val: 'Clarity in weeks 1–3', accent: true },
                    { label: 'Commercial Model', val: 'Diagnostic-first engagement', accent: true },
                  ],
                },
              ].map((col, ci) => (
                <div key={ci} className={`${styles.matrixColumn} ${col.active ? styles.active : styles.obsolete}`}>
                  {col.rows.map(row => (
                    <div key={row.label} className={styles.matrixRow}>
                      <div className={styles.matrixRowLabel}>{row.label}</div>
                      <div className={`${styles.matrixRowValue} ${(row as {label:string;val:string;accent?:boolean}).accent ? styles.matrixRowAccent : ''}`}>{row.val}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '24px', textAlign: 'right' }}>
            <Link href="/paradigm" className={styles.aboutPillBtn}>
              Explore Full Paradigm Analysis &rarr;
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function LandingPageContent() {
  const searchParams = useSearchParams()
  const [url, setUrl] = useState('')
  const [email, setEmail] = useState('')
  const [termIdx, setTermIdx] = useState(0)
  const [shownLines, setShownLines] = useState<typeof TERMINAL_SEQUENCE>([])
  const [pricingAnnual, setPricingAnnual] = useState(false)
  
  // Echelon Waitlist Modal states
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false)
  const [waitlistPrefillUrl, setWaitlistPrefillUrl] = useState('')
  const [waitlistPrefillEmail, setWaitlistPrefillEmail] = useState('')

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.6], [0, -40])

  useEffect(() => {
    if (termIdx >= TERMINAL_SEQUENCE.length) return
    const delay = termIdx === 0 ? 800 : 1000
    const t = setTimeout(() => {
      setShownLines(prev => [...prev, TERMINAL_SEQUENCE[termIdx]])
      setTermIdx(i => i + 1)
    }, delay)
    return () => clearTimeout(t)
  }, [termIdx])

  // Trigger modal open if waitlist is in URL query parameters
  useEffect(() => {
    if (searchParams.get('waitlist') === 'true') {
      setIsWaitlistOpen(true)
      const domain = searchParams.get('domain') || ''
      const emailParam = searchParams.get('email') || ''
      if (domain) setWaitlistPrefillUrl(domain)
      if (emailParam) setWaitlistPrefillEmail(emailParam)
    }
  }, [searchParams])

  const paradigmRef = useRef<HTMLDivElement>(null)
  const paradigmInView = useInView(paradigmRef, { once: true, margin: '-80px' })


  const pillarsRef = useRef<HTMLDivElement>(null)
  const pillarsInView = useInView(pillarsRef, { once: true, margin: '-80px' })

  const pricingRef = useRef<HTMLDivElement>(null)
  const pricingInView = useInView(pricingRef, { once: true, margin: '-80px' })

  const triggerWaitlist = (prefillDomain: string = '', prefillEmail: string = '') => {
    setWaitlistPrefillUrl(prefillDomain)
    setWaitlistPrefillEmail(prefillEmail)
    setIsWaitlistOpen(true)
  }

  const handleWaitlistSubmit = () => {
    let sanitizedUrl = url.trim()
    if (sanitizedUrl && !/^https?:\/\//i.test(sanitizedUrl)) {
      sanitizedUrl = `https://${sanitizedUrl}`
      setUrl(sanitizedUrl)
    }
    triggerWaitlist(sanitizedUrl, email)
  }

  return (
    <main className={styles.main}>
      {/* NAV */}
      <SiteNav onOpenWaitlist={() => triggerWaitlist()} />

      {/* 1. HERO (MONUMENTAL ARCHES HERO) */}
      <SolarHero onOpenWaitlist={() => triggerWaitlist()} />

      <div className={styles.sectionDivider} />

      {/* ABOUT STRATA (IMAGE TEMPLATE 1:1) */}
      <AboutStrataSection />

      {/* EXECUTIVE ENQUIRY FORM (DIRECT LINE TO CTO / PRINCIPAL ARCHITECTS) */}
      <ExecutiveEnquirySection />

      <div className={styles.sectionDivider} />

      {/* 2. THE PROBLEM & WHY CHOOSE US (Combined 3-Metric Cards Template Design) */}
      <ProblemAndWhySection />

      {/* 3. GTM SERVICE PILLARS (1:1 Deck Card Template Design) */}
      <ServicePillarsSection />

      <div className={styles.sectionDivider} />

      {/* 5. THE ENGINE — Infrastructure Layer */}
      <PipelineSection />

      <div className={styles.sectionDivider} />

      {/* 6. ENGAGEMENT MODELS */}
      <section id="pricing" className={`${styles.section} ${styles.engagementSectionWrap}`} ref={pricingRef}>
        {/* Background Watermark */}
        <div className={styles.engagementWatermark}>MODELS</div>

        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp}>

            <h2 className={`display-xl ${styles.displayTitle}`}>Engagement Architecture Tailored to Any Team.</h2>
            <p className={styles.sectionSubtext}>
              Every engagement begins with a GTM Diagnostic. We then embed, advise, or execute based on your team&rsquo;s internal bandwidth and speed-to-market targets.
            </p>
          </motion.div>

          <motion.div className={styles.engagementGrid} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>
            
            {/* Card 1: Project-Based GTM */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18" />
                      <path d="M9 21V9" />
                    </svg>
                  </div>
                  <div className={styles.engagementModelLabel}>Fixed Scope / 8&ndash;13 Wks</div>
                </div>

                <h3 className={styles.engagementCardTitle}>Project-Based GTM</h3>
                <p className={styles.engagementCardDesc}>
                  Diagnostic audit + architecture build for 3 core pillars. Delivered with complete technical artifacts, CRM playbooks, and team handoff.
                </p>

                <Link href="/services/gtm-engineering/diagnostic" className={styles.engagementPillBtnWhite}>
                  Book a Diagnostic &rarr;
                </Link>
              </div>

              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Features</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Forensic commercial baseline audit',
                    'Quantitative ICP priority & scoring matrix',
                    'Defensible category positioning playbook',
                    'RevOps infrastructure & sales playbooks',
                    'Complete technical artifact & team handoff',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={styles.engagementCheckIcon}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card 2: Fractional GTM Practice (Featured Middle Card) */}
            <div className={`${styles.engagementCard} ${styles.engagementCardFeatured}`}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge} style={{ background: 'rgba(212,255,0,0.12)', borderColor: 'rgba(212,255,0,0.3)', color: 'var(--accent)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <div className={styles.engagementModelLabel} style={{ color: 'var(--accent)', fontWeight: 700 }}>Ongoing / Retainer</div>
                </div>

                <h3 className={styles.engagementCardTitle}>Fractional GTM Practice</h3>
                <p className={styles.engagementCardDesc}>
                  Embedded GTM leadership and continuous RevOps execution. We run weekly sprints, optimize pipeline velocity, and maintain your growth stack.
                </p>

                <Link href="/services/gtm-engineering/engagement-models" className={styles.engagementPillBtnLime}>
                  Get Started &rarr;
                </Link>
              </div>

              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Features</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Everything in Project-Based GTM',
                    'Direct execution & weekly sprint ownership',
                    'CRM deal velocity & pipeline optimization',
                    'Outbound & partnership channel systems',
                    'Executive revenue ledger & forecast accuracy',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={`${styles.engagementCheckIcon} ${styles.engagementCheckIconLime}`}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card 3: Embedded Lead & Transfer */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="8.5" cy="7" r="4" />
                      <polyline points="17 11 19 13 23 9" />
                    </svg>
                  </div>
                  <div className={styles.engagementModelLabel}>Embedded / Custom</div>
                </div>

                <h3 className={styles.engagementCardTitle}>Embedded Lead &amp; Transfer</h3>
                <p className={styles.engagementCardDesc}>
                  Full team embedding to rebuild revenue infrastructure, hire key GTM personnel, and transfer complete operational capability to your team.
                </p>

                <Link href="/services/gtm-engineering/engagement-models" className={styles.engagementPillBtnWhite}>
                  Request Scope &rarr;
                </Link>
              </div>

              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Features</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Full-time embedded revenue leadership',
                    'Custom RevOps & CRM infrastructure build',
                    'Hiring & onboarding of internal GTM team',
                    'Multi-segment market & expansion mapping',
                    'Complete operational capability transfer',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={styles.engagementCheckIcon}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 7. TESTIMONIALS */}
      <TestimonialSection />

      <div className={styles.sectionDivider} />

      {/* 8. FAQ */}
      <FaqSection />

      <div className={styles.sectionDivider} />

      {/* 9. FINAL CTA (FLOATING GLOBE TEMPLATE) */}
      <FloatingGlobeCta
        eyebrow="STRATA GTM ENGINEERING"
        title="Your Product Deserves a Revenue System That Works as Hard as It Does."
        description="Start with a forensic GTM Diagnostic. We rank every pipeline gap, map every commercial opportunity, and outline your 90-day roadmap before a single dollar moves."
        primaryText="Book a GTM Diagnostic →"
        primaryHref="/services/gtm-engineering/diagnostic"
        secondaryText="Explore the Engine ↓"
        secondaryHref="#pipeline"
        dataBadge="150+ telemetry nodes active across global markets."
      />

      {/* FOOTER */}
      <SiteFooter onOpenWaitlist={() => triggerWaitlist()} />

      {/* Echelon Modal */}
      <EchelonWaitlistModal 
        isOpen={isWaitlistOpen} 
        onClose={() => setIsWaitlistOpen(false)} 
        prefilledDomain={waitlistPrefillUrl || url}
        prefilledEmail={waitlistPrefillEmail || email}
      />

      {/* ── SEO / AEO Structured Data (JSON-LD) ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_HOME_FAQ) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_HOME_SERVICE) }}
      />

    </main>
  )
}

const LD_HOME_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Strata GTM Engineering?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Strata is a GTM Engineering practice and autonomous revenue software engine that replaces traditional agency retainers with deterministic growth architecture."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between GTM Services and the Software Engine?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Strata GTM Services provide forensic diagnostic audits, positioning playbooks, and RevOps engineering (8-13 week engagements or fractional retainers). The Software Engine provides autonomous market crawling, multi-model fact synthesis, and blockchain verification software access."
      }
    },
    {
      "@type": "Question",
      "name": "We haven't built our product yet — can Strata still help?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Strata Launch Studio is built specifically for idea-stage and pre-product founders. We build your business website, engineer your MVP (web, mobile, fintech, Web3), and map your Africa-first GTM entry as one connected engagement."
      }
    },
    {
      "@type": "Question",
      "name": "How fast can Strata deploy GTM revenue architecture?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Diagnostic findings and commercial baselines are established in Weeks 1-3. Complete RevOps infrastructure and sales playbooks are deployed in Weeks 4-7."
      }
    }
  ]
};

const LD_HOME_SERVICE = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Strata GTM Engineering",
  "url": "https://aeostrata.com",
  "description": "Commercial revenue architecture, diagnostic audits, RevOps infrastructure, and autonomous market intelligence for tech companies.",
  "areaServed": "Global",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "GTM Engineering, Launch Studio & Software Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Strata Launch Studio",
          "url": "https://aeostrata.com/services/launch-studio",
          "description": "Founding-team-as-a-service for pre-product founders: website builds, MVP development, GTM research, and launch execution."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "GTM Diagnostic Audit",
          "url": "https://aeostrata.com/services/gtm-engineering/diagnostic",
          "description": "Forensic analysis of commercial friction, pipeline gaps, and revenue bottlenecks."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Fractional GTM Practice",
          "url": "https://aeostrata.com/services/gtm-engineering",
          "description": "Embedded GTM leadership and continuous RevOps execution."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "SoftwareApplication",
          "name": "Autonomous Authority Engine",
          "url": "https://aeostrata.com/pipeline",
          "description": "Market intelligence crawling, multi-model content generation, and blockchain verification."
        }
      }
    ]
  }
};

export default function LandingPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(212,255,0,0.5)', letterSpacing: '0.15em' }}>LOADING STRATA ENGINE...</div>
      </div>
    }>
      <LandingPageContent />
    </Suspense>
  )
}
