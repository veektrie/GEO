'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import styles from './landing.module.css'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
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
    title: 'Algorithmic Competitor Gap Audit',
    desc: 'The engine continuously crawls peer ecosystems, isolating high-intent buyer queries and semantic voids where your brand is absent from answer engines.',
    code: `scan(domain, competitors)\n  .find_gaps()\n  .rank_by_priority() # 47 gaps found`,
  },
  {
    phase: 'Step 02',
    title: 'Multi-Model Factual Verification',
    desc: 'The compiler drafts authoritative technical guides, cross-verifying citations across frontier foundation models to ensure zero algorithmic hallucination.',
    code: `write(topic, check_with=["gpt","gemini","mistral"])\n  .verify_facts(accuracy=0.97)`,
  },
  {
    phase: 'Step 03',
    title: 'Structured Graph CMS Deployment',
    desc: 'Technical assets compile with valid JSON-LD entity schemas and deploy directly to your production CMS (Next.js, Webflow, or headless API). Frictionless indexation.',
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
    <section id="aeo-engine" className={styles.section} ref={ref}>
      <div id="pipeline" style={{ position: 'relative', top: '-80px', visibility: 'hidden' }} />
      <div className="container">
        <motion.div className={styles.sectionHead} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>

          <h2 className={`display-xl ${styles.displayTitle}`}>Autonomous Inbound Authority: The Strata AEO Engine</h2>
          <p className={styles.sectionSubtext}>
            While I wire your CRM and outbound architecture, the AEO pipeline captures inbound demand automatically. Modern B2B buyers no longer rely solely on search engines: they query ChatGPT, Claude, and Perplexity for technical validation. Strata structures your domain into a machine-readable knowledge graph, positioning your platform across algorithmic search without expanding headcount.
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

        {/* CTA Row to Engine Architecture, Public Teardowns & RevOps Systems */}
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
          <Link href="/teardowns" className={styles.heroCtaSecondaryBtn}>
            Read Distribution Teardowns &rarr;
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

// ── FAQ Data ─────────────────────────────────────────────────────────────────
const HOME_FAQS = [
  {
    q: "How does this relate to Strata's other offerings?",
    a: 'GTM Build bundles Category Positioning, RevOps Automation, and the autonomous AEO pipeline into one system. I build the revenue architecture required to convert search and outbound authority into pipeline.',
  },
  {
    q: "What if my product is not built yet? Can Strata still help?",
    a: "Yes. Through the Launch Package (four to six weeks, fixed fee from $7,500: Recommended price, to be costed before publication), I deliver a bespoke website with commercial copywriting, an AEO structured data graph, CMS integration, and 100 percent code and domain ownership handoff, plus a market intelligence dossier and a ninety-day Africa-first acquisition roadmap at zero percent equity. Once you have a validated MVP, you can enter the GTM path through the 24-Hour GTM Teardown.",
  },
  {
    q: "What's the difference between GTM Engineering and the Launch Package?",
    a: "GTM Engineering is for companies with a validated product and pipeline data: Diagnostic Audit ($3,000, two to three weeks), GTM Build (starting at $15,000, Recommended price, to be costed before publication, eight to thirteen weeks), and Fractional GTM Engineer ($5,000 per month, Recommended price, to be costed before publication, fixed three-month term). The Launch Package is for pre-product founders (from $7,500, Recommended price, to be costed before publication, four to six weeks, zero percent equity).",
  },
  {
    q: 'How is this different from hiring a marketing agency?',
    a: 'Marketing agencies optimize for campaign activity and lead volume. GTM Engineering optimizes for system architecture: I build the CRM workflows, pricing structures, and positioning logic required for revenue to scale efficiently.',
  },
  {
    q: 'Do you work with early-stage or only growth-stage companies?',
    a: 'I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks. The Launch Package is a feeder branch for pre-product founders, not a second primary customer. Every inquiry enters through the 24-Hour GTM Teardown.',
  },
  {
    q: 'What industries and regions do you work with?',
    a: 'I work with Seed to Series B B2B SaaS, fintech and payments, and AI companies with a validated MVP. Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff: the intake form collects it for context, not as a cutoff.',
  },
  {
    q: 'What do I need to have in place before starting GTM Engineering?',
    a: 'You need a validated MVP at Seed to Series B in B2B SaaS, fintech and payments, or AI, a baseline of historical pipeline data (even if messy), and willingness to change processes on the basis of evidence.',
  },
  {
    q: 'How long until results appear?',
    a: 'The Diagnostic Audit completes in two to three weeks. A GTM Build runs eight to thirteen weeks across Category Positioning, RevOps Automation, and Autonomous AEO.',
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
              Revenue growth is not a function of activity: it is a function of architecture. For Seed to Series B B2B SaaS, fintech and payments, and AI companies with a validated MVP, I bridge the gap between a working product and repeatable pipeline. From category positioning to automated CRM and outbound infrastructure,{' '}
              <span className={styles.aboutHeadlineDim}>
                I engineer permanent systems that convert market interest into predictable ARR.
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
          {/* Card 1: Solo Principal Photo */}
          {/* [FLAG FOR VICTORY: Confirm dashboard/public/author.png is Victory Adugbo's real photo or supply replacement] */}
          <div className={styles.aboutImageCard}>
            <img src="/author.png" alt="Victory Adugbo, Founding Partner and GTM Architect" className={styles.aboutCardImg} />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageBadge}>
              <span className={styles.aboutBadgeDot} />
              <span>SOLE PRINCIPAL</span>
            </div>
          </div>

          {/* Card 2: Shield Image Card */}
          <div className={styles.aboutImageCard}>
            <img src="/hero-shield.jpg" alt="Strata Brand Shield" className={styles.aboutCardImg} />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageBadge}>
              <span className={styles.aboutBadgeDot} style={{ background: 'var(--accent)' }} />
              <span>STRATA ENGINEERING AND VENTURES</span>
            </div>
          </div>

          {/* Right Text Block & Callout */}
          <div className={styles.aboutCalloutBlock}>
            <div>
              <h3 className={styles.aboutCalloutTitle}>
                Victory Adugbo, Founding Partner and GTM Architect
              </h3>
              {/* [PENDING VICTORY APPROVAL] (25 words) */}
              <p className={styles.aboutCalloutDesc}>
                Victory Adugbo runs Strata as Founding Partner and GTM Architect under Strata Engineering and Ventures. Before Strata, he led growth at OneDosh, Cohorte, and Orokii.
              </p>
            </div>
            <Link href="/#diagnostic-form" className={styles.aboutPillBtn}>
              Request 24-Hour GTM Teardown &rarr;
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
              title: 'Diagnostic Audit (Weeks 1 to 3)',
              sub: 'Two to three weeks · Commercial Baseline & Friction Ledger',
              desc: 'Review pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage to deliver a prioritised friction ledger.',
            },
            {
              num: 'STEP 02',
              title: 'GTM Build (Weeks 1 to 13)',
              sub: 'Eight to thirteen weeks · Positioning, RevOps & Autonomous AEO',
              desc: 'Deploy Category Positioning, RevOps Automation, and the Autonomous AEO pipeline with handover of full operational ownership and ninety days of managed AEO operation included.',
            },
            {
              num: 'STEP 03',
              title: 'Fractional GTM Engineer (Post-Build)',
              sub: 'Fixed three-month term · Optional Continuity',
              desc: 'Available only after a GTM Build handover. Fixed three-month term, renewable only by a new written agreement, providing terminal continuity for the system Strata built.',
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

        {/* Who this is for & Who this is not for */}
        <div id="who-this-is-for" style={{ marginTop: 48, marginBottom: 20, textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 12px' }}>
            Who this is for
          </h3>
          <p style={{ maxWidth: 820, margin: '0 auto 10px', fontSize: 15, lineHeight: 1.65, color: 'var(--text-secondary)' }}>
            I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks. The Launch Package is a feeder branch for pre-product founders, not a second primary customer.
          </p>
          <p style={{ maxWidth: 820, margin: '0 auto', fontSize: 14, lineHeight: 1.6, color: 'var(--text-muted)' }}>
            Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff: the intake form collects it for context, not as a cutoff.
          </p>
        </div>

        <motion.div
          className={styles.audienceCompareGrid}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={3}
        >
          <div className={styles.audienceCardFor}>
            <div className={styles.audienceCardHeader} style={{ color: '#32D74B' }}>
              <span>✓</span> Who this is for
            </div>
            <ul className={styles.audienceCardList}>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                The product works, and the pipeline leaks.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                The Launch Package is a feeder branch for pre-product founders, not a second primary customer:{' '}
                <Link href="/services/launch-studio" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Launch Package →</Link>
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff: the intake form collects it for context, not as a cutoff.
              </li>
            </ul>
          </div>

          <div className={styles.audienceCardNotFor} id="who-this-is-not-for">
            <div className={styles.audienceCardHeader} style={{ color: '#FF453A' }}>
              <span>✕</span> Who this is not for
            </div>
            <ul className={styles.audienceCardList}>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>1.</span>
                Teams that only want one-off campaign execution.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>2.</span>
                Founders not willing to change processes on the basis of evidence.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>3.</span>
                Pre-product companies from GTM Engineering. Pre-product founders belong in the Launch Package, not in GTM Engineering.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>4.</span>
                Funded enterprises entering new jurisdictions.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>5.</span>
                Buyers who want standalone AEO software.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>6.</span>
                Companies outside Seed to Series B with a validated MVP (pre-seed with an MVP, Series C or later, or enterprise).
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>7.</span>
                B2B companies outside SaaS, fintech and payments, and AI.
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
      title: 'Launch Package',
      desc: 'Four to six weeks, from $7,500 (Recommended price, to be costed before publication). Bespoke website, market intelligence dossier, and 90-day Africa-first acquisition roadmap at 0% equity.',
      href: '/services/launch-studio',
      badge: 'PRE-PRODUCT',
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
              I build bold commercial engines, driving predictable yield forward with diagnostic precision.
            </p>
            <Link href="/#diagnostic-form" className={styles.pillarsHeaderBtn}>
              Book Your 24-Hour GTM Teardown &rarr;
            </Link>
          </div>
        </motion.div>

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
              Legacy agencies deplete capital on disconnected campaigns. Strata replaces speculative spend with engineered commercial infrastructure your team owns outright.
            </p>
            <Link href="/#diagnostic-form" className={styles.metricsHeaderBtn}>
              Book Your 24-Hour GTM Teardown &rarr;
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
              <span className={styles.metricCardVal}>E2E</span>
              <span className={styles.metricCardLabel}>End-to-end attribution</span>
            </div>
            <p className={styles.metricCardDesc}>
              Achieved by replacing fragmented agency retainers with automated outbound pipelines and disciplined deal-stage validation.
            </p>
          </div>

          {/* Card 2: Pure White Card */}
          <div className={`${styles.metricCard} ${styles.metricCardWhite}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>100%</span>
              <span className={styles.metricCardLabel}>100% system ownership</span>
            </div>
            <p className={styles.metricCardDesc}>
              End-to-end attribution from initial intent signal to closed-won revenue: know precisely which acquisition channels drive capital.
            </p>
          </div>

          {/* Card 3: Sleek Dark Card */}
          <div className={`${styles.metricCard} ${styles.metricCardDark}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>Full</span>
              <span className={styles.metricCardLabel}>Operational Handoff</span>
            </div>
            <p className={styles.metricCardDesc}>
              Complete intellectual property transfer. I hand over every playbook, workflow architecture, and CRM automation to your internal operators.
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
              Most B2B companies do not have an acquisition problem: they have an infrastructure problem. Allocating additional capital to campaigns over a leaking funnel produces expensive friction.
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
                    { label: 'Approach', val: 'Rented campaigns & vanity metrics' },
                    { label: 'System Coverage', val: 'Surface activity, zero infrastructure' },
                    { label: 'Time to Results', val: '3 to 6 months' },
                    { label: 'Commercial Model', val: 'High monthly retainer, zero ownership' },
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
                    { label: 'Time to Results', val: 'Paid diagnostic completed in two to three weeks.', accent: true },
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
  const [termIdx, setTermIdx] = useState(0)
  const [shownLines, setShownLines] = useState<typeof TERMINAL_SEQUENCE>([])
  const [pricingAnnual, setPricingAnnual] = useState(false)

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

  const paradigmRef = useRef<HTMLDivElement>(null)
  const paradigmInView = useInView(paradigmRef, { once: true, margin: '-80px' })

  const pillarsRef = useRef<HTMLDivElement>(null)
  const pillarsInView = useInView(pillarsRef, { once: true, margin: '-80px' })

  const pricingRef = useRef<HTMLDivElement>(null)
  const pricingInView = useInView(pricingRef, { once: true, margin: '-80px' })

  return (
    <main className={styles.main}>
      {/* NAV */}
      <SiteNav />

      {/* 1. HERO (MONUMENTAL ARCHES HERO) */}
      <SolarHero />

      <div className={styles.sectionDivider} />

      {/* ABOUT STRATA (IMAGE TEMPLATE 1:1) */}
      <AboutStrataSection />

      <div className={styles.sectionDivider} />

      {/* 2. THE PROBLEM & WHY CHOOSE US (Combined 3-Metric Cards Template Design) */}
      <ProblemAndWhySection />

      {/* 3. GTM SERVICE PILLARS (1:1 Deck Card Template Design) */}
      <ServicePillarsSection />

      <div className={styles.sectionDivider} />

      {/* 5. THE ENGINE: Infrastructure Layer */}
      <PipelineSection />

      <div className={styles.sectionDivider} />

      {/* 6. ENGAGEMENT MODELS */}
      <section id="pricing" className={`${styles.section} ${styles.engagementSectionWrap}`} ref={pricingRef}>
        {/* Background Watermark */}
        <div className={styles.engagementWatermark}>MODELS</div>

        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp}>

            <h2 className={`display-xl ${styles.displayTitle}`}>Defined Engagement Models: Zero Indefinite Retainers.</h2>
            <p className={styles.sectionSubtext}>
              Five canonical engagements in exact progression. Every engagement begins with the 24-Hour GTM Teardown.
            </p>
          </motion.div>

          <motion.div
            className={styles.engagementGrid}
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}
            initial="hidden"
            animate={pricingInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={2}
          >
            {/* 1. 24-Hour GTM Teardown */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>01</div>
                  <div className={styles.engagementModelLabel}>One business day</div>
                </div>
                <h3 className={styles.engagementCardTitle}>24-Hour GTM Teardown</h3>
                <p className={styles.engagementCardDesc}>
                  Written teardown (no price stated). Names the most visible structural leaks across Strata&apos;s eight nodes and states whether a deeper audit is warranted.
                </p>
                <Link href="/#diagnostic-form" className={styles.engagementPillBtnWhite}>
                  Book Your 24-Hour GTM Teardown &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Scope</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Single entry point to Strata',
                    'Written review in one business day',
                    'Scored against 8 structural nodes',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={styles.engagementCheckIcon}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2. Diagnostic Audit */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>02</div>
                  <div className={styles.engagementModelLabel}>$3,000 · Two to three weeks</div>
                </div>
                <h3 className={styles.engagementCardTitle}>Diagnostic Audit ($3,000)</h3>
                <p className={styles.engagementCardDesc}>
                  Paid entry point to all GTM work. Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage. Delivers a prioritised friction ledger.
                </p>
                <Link href="/services/gtm-engineering/diagnostic" className={styles.engagementPillBtnWhite}>
                  Read Diagnostic Scope &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Deliverables</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Pipeline & win/loss forensics',
                    'ICP fit & pricing calibration review',
                    'Prioritised friction ledger',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={styles.engagementCheckIcon}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3. GTM Build */}
            <div className={`${styles.engagementCard} ${styles.engagementCardFeatured}`}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge} style={{ background: 'rgba(212,255,0,0.12)', borderColor: 'rgba(212,255,0,0.3)', color: 'var(--accent)' }}>03</div>
                  <div className={styles.engagementModelLabel} style={{ color: 'var(--accent)', fontWeight: 700 }}>Eight to thirteen weeks</div>
                </div>
                <h3 className={styles.engagementCardTitle}>GTM Build: Starting at $15,000</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', margin: '0 0 10px' }}>
                  Recommended price, to be costed before publication (exact fixed fee quoted in the audit)
                </p>
                <p className={styles.engagementCardDesc}>
                  Three pillars: Category Positioning, RevOps Automation, and Autonomous AEO. Handover of full operational ownership, plus AEO deployment with ninety days of managed operation included.
                </p>
                <Link href="/pricing" className={styles.engagementPillBtnLime}>
                  View Build &amp; Day 91 Terms &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Pillars &amp; Ownership</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Category Positioning & RevOps Automation',
                    'Autonomous AEO (90 days managed)',
                    'Day 91 client ownership, no software fee',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={`${styles.engagementCheckIcon} ${styles.engagementCheckIconLime}`}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4. Fractional GTM Engineer */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>04</div>
                  <div className={styles.engagementModelLabel}>Fixed three-month term</div>
                </div>
                <h3 className={styles.engagementCardTitle}>Fractional GTM Engineer: $5,000 per month</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', margin: '0 0 10px' }}>
                  Recommended price, to be costed before publication
                </p>
                <p className={styles.engagementCardDesc}>
                  Available only after a GTM Build. Fixed three-month term, renewable only by a new written agreement. Terminal continuity for a system Strata built.
                </p>
                <Link href="/services/gtm-engineering/engagement-models" className={styles.engagementPillBtnWhite}>
                  Review Engagement Terms &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Terms</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Only after a GTM Build',
                    'Fixed three-month term',
                    'Renewable only by a new written agreement',
                  ].map(f => (
                    <li key={f} className={styles.engagementFeatureItem}>
                      <span className={styles.engagementCheckIcon}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 5. Launch Package */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>05</div>
                  <div className={styles.engagementModelLabel}>Four to six weeks · 0% equity</div>
                </div>
                <h3 className={styles.engagementCardTitle}>Launch Package: from $7,500</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', margin: '0 0 10px' }}>
                  Recommended price, to be costed before publication
                </p>
                <p className={styles.engagementCardDesc}>
                  For pre-product founders. Bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and ninety-day Africa-first acquisition roadmap at zero percent equity (against accelerators taking seven to fifteen percent at pre-seed).
                </p>
                <Link href="/services/launch-studio" className={styles.engagementPillBtnWhite}>
                  Explore Launch Package &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Deliverables</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Bespoke website & AEO structured data graph',
                    'Market dossier & 90-day Africa-first roadmap',
                    '100% code & domain ownership, 0% equity',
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

          {/* ── 8 NODES, LEAK COUNTING RULE & 4-ENDING DECISION TABLE ── */}
          <div className={styles.engagementCard} style={{ marginTop: '36px' }}>
            <h3 className={styles.engagementCardTitle} style={{ fontSize: '20px', marginBottom: '12px' }}>
              24-Hour GTM Teardown: Eight Nodes &amp; Written Decision Table
            </h3>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '12px' }}>
              <strong>Eight nodes:</strong> Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue. <strong>Counting rule:</strong> one leak is one named gap against one node, counted at most once per node (maximum eight). Example: &ldquo;Positioning node: the homepage doesn&apos;t state who the product is for&rdquo; counts as one leak.
            </p>
            {/* [PENDING VICTORY APPROVAL] */}
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '16px' }}>
              Stage is checked before leak count, producing four written endings under three rules: (a) pre-product with no validated MVP routes to the Launch Package (from $7,500, Recommended price, to be costed before publication, four to six weeks, valid 14 days via [Booking link to be supplied by Victory]), regardless of leak count; (b) validated MVP at Seed to Series B with 3 or more leaks routes to the Diagnostic Audit ($3,000, two to three weeks, valid 7 days via [Booking link to be supplied by Victory]), while fewer than 3 leaks closes with a plain statement that no audit is warranted and no offer; and (c) validated MVP outside Seed to Series B (pre-seed with an MVP, Series C or later, or enterprise) closes with a plain statement that the company is not a fit for the current menu and no offer.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Rule (a) Pre-product:</strong> Launch Package (from $7,500, Recommended price, to be costed before publication, 4 to 6 weeks), 14 days, [Booking link to be supplied by Victory].
              </div>
              <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Rule (b) Seed to Series B (3+ leaks):</strong> Diagnostic Audit ($3,000, 2 to 3 weeks), 7 days, [Booking link to be supplied by Victory].
              </div>
              <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Rule (b) Seed to Series B (&lt;3 leaks):</strong> Plain statement no audit is warranted; close with no offer.
              </div>
              <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Rule (c) Outside Seed to Series B:</strong> Plain statement not a fit for current menu; no offer.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 7. FAQ */}
      <FaqSection />

      <div className={styles.sectionDivider} />

      {/* 24-HOUR GTM TEARDOWN INTAKE FLOW (#diagnostic-form) */}
      <ExecutiveEnquirySection />

      <div className={styles.sectionDivider} />

      {/* 9. FINAL CTA (FLOATING GLOBE TEMPLATE) */}
      <FloatingGlobeCta
        eyebrow="STRATA GTM ENGINEERING"
        title="Commission a 24-Hour GTM Teardown"
        description={
          <>
            <p style={{ margin: '0 0 12px' }}>
              Send me your public website and a short brief. Within one business day, I will return a written teardown that names the most visible structural leaks against eight nodes and states the Decision Table outcome. This is a first-pass review, not the full diagnostic.
            </p>
            <p style={{ margin: 0 }}>
              Every engagement enters here. Depending on your stage and leak count under rules (a), (b), and (c), the teardown closes with the Launch Package, the Diagnostic Audit ($3,000, two to three weeks), or a plain statement closing with no offer.
            </p>
          </>
        }
        bullets={[
          { label: 'One-business-day SLA', text: 'Written teardown from your public site and brief' },
          { label: 'Diagnostic Audit', text: '$3,000 USD, completed in two to three weeks' },
          { label: 'Direct routing', text: 'Victory Adugbo, Founding Partner and GTM Architect' },
          { label: 'Mutual NDA', text: 'For any commercial data shared' },
        ]}
        primaryText="Book Your 24-Hour GTM Teardown →"
        primaryHref="/#diagnostic-form"
        secondaryText="View Decision Table & Pricing →"
        secondaryHref="/pricing"
        dataBadge="Built for Seed to Series B B2B SaaS, fintech and payments, and AI companies across Africa, Europe, the UK, and North America."
      />

      {/* FOOTER */}
      <SiteFooter />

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
      "name": "What is the difference between GTM Services and Autonomous AEO?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "GTM Build (eight to thirteen weeks, starting at $15,000, Recommended price, to be costed before publication) bundles Category Positioning, RevOps Automation, and Autonomous AEO with ninety days of managed operation included, followed by full client ownership at Day 91 with no separate software fee."
      }
    },
    {
      "@type": "Question",
      "name": "What if my product is not built yet? Can Strata still help?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The Launch Package (four to six weeks, from $7,500, Recommended price, to be costed before publication) is built for pre-product founders: bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and a ninety-day Africa-first acquisition roadmap at zero percent equity."
      }
    },
    {
      "@type": "Question",
      "name": "How fast can Strata deploy GTM revenue architecture?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Diagnostic Audit completes in two to three weeks (Weeks 1 to 3). The GTM Build runs eight to thirteen weeks (Weeks 1 to 13) across Category Positioning, RevOps Automation, and Autonomous AEO, followed by an optional Fractional GTM Engineer engagement on a fixed three-month term after Build handover."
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
    "name": "Strata Canonical Offerings",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "24-Hour GTM Teardown",
          "url": "https://aeostrata.com/#diagnostic-form",
          "description": "One business day written teardown naming the most visible structural leaks and stating whether a deeper audit is warranted."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diagnostic Audit",
          "url": "https://aeostrata.com/services/gtm-engineering/diagnostic",
          "description": "$3,000, two to three weeks. Paid entry point to all GTM work, delivering a prioritised friction ledger."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "GTM Build",
          "url": "https://aeostrata.com/services/gtm-engineering",
          "description": "Starting at $15,000 (Recommended price, to be costed before publication; exact fixed fee quoted in the audit), eight to thirteen weeks across Category Positioning, RevOps Automation, and Autonomous AEO with ninety days of managed operation included."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Fractional GTM Engineer",
          "url": "https://aeostrata.com/services/gtm-engineering/engagement-models",
          "description": "$5,000 per month (Recommended price, to be costed before publication), fixed three-month term, renewable only by a new written agreement. Available only after a GTM Build."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Launch Package",
          "url": "https://aeostrata.com/services/launch-studio",
          "description": "From $7,500 (Recommended price, to be costed before publication), four to six weeks for pre-product founders: bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and ninety-day Africa-first acquisition roadmap at zero percent equity."
        }
      }
    ]
  }
};

export default function LandingPage() {
  return <LandingPageContent />
}
