'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import styles from './landing.module.css'
import SiteNav from '@/components/SiteNav'
import SolarHero from '@/components/SolarHero'
import LeakSystemSection from '@/components/LeakSystemSection'
import ProofSection from '@/components/ProofSection'
import EngagementSection from '@/components/EngagementSection'
import FitSection from '@/components/FitSection'
import SiteFooter from '@/components/SiteFooter'
import ExecutiveEnquirySection from '@/components/ExecutiveEnquirySection'
import FloatingGlobeCta from '@/components/FloatingGlobeCta'
import TeardownDecisionBlock from '@/components/TeardownDecisionBlock'


const TERMINAL_SEQUENCE = [
  { text: '$ strata outbound --run teardown', type: 'cmd' },
  { text: '> Loading pipeline data...', type: 'prompt' },
  { text: 'ICP and TAM mapped. Accounts tiered by signal.', type: 'ok' },
  { text: '> Checking enrichment and verification...', type: 'prompt' },
  { text: 'Unverified records held. Fail closed, no guesses sent.', type: 'ok' },
  { text: '> Checking sending infrastructure and HubSpot wiring...', type: 'prompt' },
  { text: 'Leaks named. Next step stated plainly.', type: 'ok' },
  { text: '> Signal-based outbound, engineered to pipeline.', type: 'accent' },
  { text: '> Measured on qualified pipeline, not activity.', type: 'accent' },
]

const PIPELINE = [
  {
    phase: 'Step 01',
    title: 'Targeting and buying signals',
    desc: 'ICP definition, TAM mapping and account tiering, with buying signals scored before anyone writes a line of copy.',
    code: `map(icp, tam)\n  .tier_accounts()\n  .score_signals()`,
  },
  {
    phase: 'Step 02',
    title: 'Enrichment and verification',
    desc: 'Clay and Apollo waterfalls find, verify and score decision-makers. Dedupe, suppression and email verification run before any list reaches a sequencer.',
    code: `waterfall(clay, apollo)\n  .verify_email()\n  .hold_unverified()`,
  },
  {
    phase: 'Step 03',
    title: 'Sending infrastructure and HubSpot',
    desc: 'Smartlead and Instantly sending infrastructure with SPF, DKIM and DMARC, personalisation checked against the source row, and HubSpot as the system of record.',
    code: `send(smartlead, instantly)\n  .check_claims()\n  .sync_hubspot()`,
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
    <section id="outbound-system" className={styles.section} ref={ref}>
      <div id="pipeline" style={{ position: 'relative', top: '-80px', visibility: 'hidden' }} />
      <div className="container">
        <motion.div className={styles.sectionHead} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>

          <h2 className={`display-xl ${styles.displayTitle}`}>The outbound system</h2>
          <p className={styles.sectionSubtext}>
            Wrong accounts, unverified data, weak sending infrastructure and replies that never reach the CRM are where pipeline leaks. We build the system that closes those leaks: targeting and signals, enrichment and verification, deliverability, personalisation with a fact check, HubSpot RevOps wiring, and experiments measured on positive reply rate, qualified meetings, cost per qualified account and pipeline created.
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
                    {active >= i ? 'READY' : 'QUEUED'}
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

        {/* Supporting proof: Strata Engine */}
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
                Supporting proof: the Strata Engine.
              </h3>
            </div>
            <div className={styles.synthesisHeaderRight}>
              <p className={styles.synthesisIntro}>
                GEO is the research and content authority system inside the practice: a Python core with a knowledge graph, editorial gate and CMS adapters. It is supporting proof of engineering depth, not the headline offer and not an outbound system.
              </p>
            </div>
          </div>

          {/* 4 Feature Columns matching template design */}
          <div className={styles.synthesisColumnsGrid}>
            {/* Col 1: Research pipeline */}
            <div className={styles.synthesisCol}>
              <div className={`${styles.synthesisColBar} ${styles.barCyan}`} />
              <div className={styles.synthesisColContent}>
                <div className={styles.synthesisStatRow}>
                  <span className={`${styles.synthesisIconBadge} ${styles.iconCyan}`} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </span>
                  <span className={styles.synthesisColStat}>Python</span>
                </div>
                <div className={styles.synthesisColTitle}>Research pipeline</div>
                <p className={styles.synthesisColDesc}>
                  Multi-layer research synthesised into a knowledge graph of entities and relationships.
                </p>
              </div>
            </div>

            {/* Col 2: Editorial gate */}
            <div className={styles.synthesisCol}>
              <div className={`${styles.synthesisColBar} ${styles.barLime}`} />
              <div className={styles.synthesisColContent}>
                <div className={styles.synthesisStatRow}>
                  <span className={`${styles.synthesisIconBadge} ${styles.iconLime}`} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                  </span>
                  <span className={styles.synthesisColStat}>Editorial</span>
                </div>
                <div className={styles.synthesisColTitle}>Editorial gate</div>
                <p className={styles.synthesisColDesc}>
                  Drafts are critiqued before deployment and returned with feedback when they fail.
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
                  Adapters for WordPress, Webflow, Sanity and TinaCMS, with human approval before anything goes live.
                </p>
              </div>
            </div>

            {/* Col 4: Documented and tested */}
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
                  <span className={styles.synthesisColStat}>Tested</span>
                </div>
                <div className={styles.synthesisColTitle}>Documented and tested</div>
                <p className={styles.synthesisColDesc}>
                  Module by module documentation with test coverage, open for inspection on GitHub.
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
            See how the system works &rarr;
          </Link>
          <Link href="/teardowns" className={styles.heroCtaSecondaryBtn}>
            Read GTM teardowns &rarr;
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
    tag: 'Deliverability',
    title: 'Infrastructure stays healthy',
    desc: 'Domains authenticated, inboxes monitored, bounce and complaint thresholds enforced. Volume never runs ahead of infrastructure.',
  },
  {
    num: '02',
    tag: 'Experiments',
    title: 'Weak variants get killed',
    desc: 'Structured tests across segment, signal, offer and angle. Variants that do not pay are stopped, results written down either way.',
  },
  {
    num: '03',
    tag: 'Fact check',
    title: 'Personalisation that survives checking',
    desc: 'First lines are validated against the source row. A draft that invents a signal, a number or a verified email fails before a human sees it.',
  },
  {
    num: '04',
    tag: 'RevOps',
    title: 'Replies land in the CRM',
    desc: 'Lifecycle stages, routing, owner assignment and sequence attribution in HubSpot, so pipeline reporting reflects reality.',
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

            <h2 className={`display-xl ${styles.displayTitle}`} style={{ margin: 0 }}>Built to keep<br />working.</h2>
          </div>
          <div className={styles.dualHeaderRight}>
            <p className={styles.sectionSubtext} style={{ margin: 0 }}>Most outbound decays after launch: data goes stale, domains burn, replies get lost. The system is built with the checks and wiring to keep working after handover.</p>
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
                <span>SYSTEM CHECKS</span>
              </div>
              <div className={styles.featureBentoEngineTitleLabel}>OUTBOUND SYSTEM</div>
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
                  { x: 50, y: 60, tag: "ICP" },
                  { x: 230, y: 60, tag: "CLAY" },
                  { x: 50, y: 220, tag: "SEND" },
                  { x: 230, y: 220, tag: "CRM" }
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
                <span className={styles.feedTitle}>HOW A RECORD MOVES</span>
                <span className={styles.feedBlock}>FAIL CLOSED</span>
              </div>
              <div className={styles.feedLinesContainer}>
                {[
                  { time: '01', color: '#32D74B', text: 'Signal scored against ICP and tier' },
                  { time: '02', color: '#32D74B', text: 'Enrichment waterfall verifies the record' },
                  { time: '03', color: 'var(--accent)', text: 'Unverified fields held, never guessed' },
                  { time: '04', color: '#32D74B', text: 'Draft claims checked against source row' },
                  { time: '05', color: 'var(--accent)', text: 'Reply routed in HubSpot with attribution' },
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

// -- FAQ Data -----------------------------------------------------------------
const HOME_FAQS = [
  {
    q: 'What does Strata build?',
    a: 'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment waterfalls, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
  },
  {
    q: 'How does an engagement start?',
    a: 'Request a GTM teardown. I review your public website and a short brief, name the most visible pipeline leaks, and state plainly whether a deeper diagnostic audit is warranted.',
  },
  {
    q: 'What are the engagement models?',
    a: 'A diagnostic audit over two to three weeks, a GTM build over eight to thirteen weeks, and a fractional GTM engineer engagement on a fixed three-month term after a build. Fees are quoted after the diagnostic, once scope is clear.',
  },
  {
    q: 'How is this different from hiring a marketing agency?',
    a: 'Agencies optimise for campaign activity and lead volume. We build the system underneath: targeting, verified data, deliverability, sequencers and HubSpot wiring, measured on qualified pipeline.',
  },
  {
    q: 'Who is this for?',
    a: 'Technical founders and first GTM hires at Seed to Series B B2B SaaS, fintech, payments and AI companies with a validated product. The product works, and the pipeline leaks.',
  },
  {
    q: 'What do I need in place before starting?',
    a: 'A validated product, some pipeline history even if it is messy, and willingness to change processes on the basis of evidence.',
  },
  {
    q: 'How is success measured?',
    a: 'Positive reply rate, qualified meetings booked, cost per qualified account and pipeline created. No vanity metrics.',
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
                We build outbound systems that turn buying signals into qualified pipeline.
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
            <img src="/author.png" alt="Victory Adugbo, GTM Engineer at Strata" className={styles.aboutCardImg} />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageBadge}>
              <span className={styles.aboutBadgeDot} />
              <span>GTM ENGINEER AT STRATA</span>
            </div>
          </div>

          {/* Card 2: Shield Image Card */}
          <div className={styles.aboutImageCard}>
            <img src="/hero-shield.jpg" alt="Strata Brand Shield" className={styles.aboutCardImg} />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageBadge}>
              <span className={styles.aboutBadgeDot} style={{ background: 'var(--accent)' }} />
              <span>STRATA</span>
            </div>
          </div>

          {/* Right Text Block & Callout */}
          <div className={styles.aboutCalloutBlock}>
            <div>
              <h3 className={styles.aboutCalloutTitle}>
                Victory Adugbo, GTM Engineer at Strata
              </h3>
              {/* [PENDING VICTORY APPROVAL] (25 words) */}
              <p className={styles.aboutCalloutDesc}>
                Victory Adugbo is the GTM Engineer at Strata. He builds signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams, from ICP and enrichment to deliverability, sequencers and HubSpot reporting. Before Strata, he worked across Orokii, Cohorte and OneDosh.
              </p>
            </div>
            <Link href="/#diagnostic-form" className={styles.aboutPillBtn}>
              Request a GTM teardown &rarr;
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
              sub: 'Eight to thirteen weeks · Outbound system build',
              desc: 'Build targeting, enrichment, sending infrastructure, personalisation checks and HubSpot wiring, with full operational ownership handed over to your team.',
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
            We work with Seed to Series B B2B SaaS, fintech and payments teams. The product works, and the pipeline leaks. 
          </p>
          <p style={{ maxWidth: 820, margin: '0 auto', fontSize: 14, lineHeight: 1.6, color: 'var(--text-muted)' }}>
            Strata works with teams selling into global markets.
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
                We work with Seed to Series B B2B SaaS, fintech and payments teams.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                The product works, and the pipeline leaks.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                You want a system your team owns, not rented campaign activity.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#32D74B' }}>•</span>
                Strata works with teams selling into global markets.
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
                Pre-product companies without a validated offer.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>4.</span>
                Funded enterprises entering new jurisdictions.
              </li>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>5.</span>
                Buyers who want standalone software without the operating system around it.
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
      desc: 'Four to six weeks for pre-product founders: website, market intelligence dossier and a ninety-day acquisition roadmap. Fee quoted on request.',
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
              We build bold commercial engines, driving predictable yield forward with diagnostic precision.
            </p>
            <Link href="/#diagnostic-form" className={styles.pillarsHeaderBtn}>
              Request a GTM teardown &rarr;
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
              Measured on<br />pipeline
            </h2>
          </div>
          <div className={styles.metricsHeaderRight}>
            <p className={styles.metricsHeaderDesc}>
              Legacy agencies deplete capital on disconnected campaigns. Strata replaces speculative spend with engineered commercial infrastructure your team owns outright.
            </p>
            <Link href="/#diagnostic-form" className={styles.metricsHeaderBtn}>
              Request a GTM teardown &rarr;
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
              <span className={styles.metricCardVal}>Signal</span>
              <span className={styles.metricCardLabel}>End-to-end attribution</span>
            </div>
            <p className={styles.metricCardDesc}>
              Every account in the system carries a reason to talk now, scored before outreach begins.
            </p>
          </div>

          {/* Card 2: Pure White Card */}
          <div className={`${styles.metricCard} ${styles.metricCardWhite}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>Verified</span>
              <span className={styles.metricCardLabel}>data before sending</span>
            </div>
            <p className={styles.metricCardDesc}>
              Unverified records are held, not guessed. A held lead is cheaper than a wrong-person send.
            </p>
          </div>

          {/* Card 3: Sleek Dark Card */}
          <div className={`${styles.metricCard} ${styles.metricCardDark}`}>
            <div className={styles.metricCardNumberRow}>
              <span className={styles.metricCardVal}>Owned</span>
              <span className={styles.metricCardLabel}>by your team</span>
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
                    { label: 'Time to Results', val: 'Diagnostic audit completed in two to three weeks.', accent: true },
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

      {/* Leak to system diagram, approved mock 2026-12-20 */}
      <LeakSystemSection />

      {/* Proof you can inspect, approved mock 2026-12-20 */}
      <ProofSection />

      {/* How an engagement runs, approved final mock 2026-12-20 */}
      <EngagementSection />

      {/* Fit and not fit, approved combined mock 2026-12-20 */}
      <FitSection />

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
              Defined engagements with clear scope. Fees are quoted after diagnostic or on request. Every engagement begins with a GTM teardown.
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
            {/* 1. GTM Teardown */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementCardTop}>
                  <div className={styles.engagementIconBadge}>01</div>
                  <div className={styles.engagementModelLabel}>Entry point</div>
                </div>
                <h3 className={styles.engagementCardTitle}>GTM Teardown</h3>
                <p className={styles.engagementCardDesc}>
                  A written review that names the most visible pipeline leaks and states whether a deeper diagnostic audit is warranted.
                </p>
                <Link href="/#diagnostic-form" className={styles.engagementPillBtnWhite}>
                  Request a GTM teardown &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Scope</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Single entry point to Strata',
                    'Written review of your public site and brief',
                    'Leaks named with a plain next step',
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
                  <div className={styles.engagementModelLabel}>Two to three weeks</div>
                </div>
                <h3 className={styles.engagementCardTitle}>Diagnostic Audit</h3>
                <p className={styles.engagementCardDesc}>
                  Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage. Delivers a prioritised friction ledger.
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
                <h3 className={styles.engagementCardTitle}>GTM Build</h3>
                <p className={styles.engagementCardDesc}>
                  Targeting and signals, enrichment and verification, sending infrastructure, personalisation checks and HubSpot RevOps wiring, with full operational ownership handed over.
                </p>
                <Link href="/pricing" className={styles.engagementPillBtnLime}>
                  View Build Scope &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Pillars &amp; Ownership</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Category Positioning & RevOps Automation',
                    'Deliverability and sequencer infrastructure',
                    'Full ownership handover to your team',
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
                <h3 className={styles.engagementCardTitle}>Fractional GTM Engineer</h3>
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
                  <div className={styles.engagementModelLabel}>Four to six weeks</div>
                </div>
                <h3 className={styles.engagementCardTitle}>Launch Package</h3>
                <p className={styles.engagementCardDesc}>
                  For pre-product founders. Website, commercial copywriting, CMS integration, full code and domain ownership handoff, market intelligence dossier, and a ninety-day acquisition roadmap.
                </p>
                <Link href="/services/launch-studio" className={styles.engagementPillBtnWhite}>
                  Explore Launch Package &rarr;
                </Link>
              </div>
              <div className={styles.engagementFeaturesWrap}>
                <div className={styles.engagementFeaturesTitle}>Deliverables</div>
                <ul className={styles.engagementFeatureList}>
                  {[
                    'Website and structured data setup',
                    'Market dossier and ninety-day roadmap',
                    'Full code and domain ownership',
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

          {/* Teardown decision summary */}
          <TeardownDecisionBlock showBuildRule />
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 7. FAQ */}
      <FaqSection />

      <div className={styles.sectionDivider} />

      {/* GTM teardown intake */}
      <ExecutiveEnquirySection />

      <div className={styles.sectionDivider} />

      {/* 9. FINAL CTA (FLOATING GLOBE TEMPLATE) */}
      <FloatingGlobeCta
        eyebrow="GTM ENGINEER AT STRATA"
        title="Commission a GTM Teardown"
        description={
          <>
            <p style={{ margin: '0 0 12px' }}>
              Send us your public website and a short brief. We will return a written teardown that names the most visible pipeline leaks and states whether a deeper diagnostic audit is warranted. This is a first-pass review, not the full diagnostic.
            </p>
            <p style={{ margin: 0 }}>
              Every engagement enters here. The teardown closes with a recommended next step, or a plain statement that no further work is warranted.
            </p>
          </>
        }
        bullets={[
          { label: 'Written teardown', text: 'From your public site and brief' },
          { label: 'Diagnostic Audit', text: 'Two to three weeks, fee quoted after teardown' },
          { label: 'Direct routing', text: 'Victory Adugbo, GTM Engineer at Strata' },
          { label: 'Mutual NDA', text: 'For any commercial data shared' },
        ]}
        primaryText="Request a GTM teardown →"
        primaryHref="/#diagnostic-form"
        secondaryText="See engagement models"
        secondaryHref="/#pricing"
        dataBadge="Built for Seed to Series B B2B SaaS, fintech and payments, and AI companies across Africa, Europe, the UK, and North America."
      />

      {/* FOOTER */}
      <SiteFooter />

      {/* -- SEO / AEO Structured Data (JSON-LD) -- */}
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
      "name": "What is GTM engineering?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "GTM engineering is building the systems that turn target accounts into pipeline: ICP and TAM, buying signals, enrichment, sending infrastructure, CRM wiring and experiment measurement. We treat outbound as a commercial system with owners and metrics, not a sequence of one-off campaigns. The output is qualified pipeline at a measured cost per qualified account."
      }
    },
    {
      "@type": "Question",
      "name": "What is signal-based outbound?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Signal-based outbound triggers outreach from observable buying signals instead of static list criteria. Hiring, funding, leadership change, technographic shift and intent activity tell us an account has a reason to talk now. We score signals before copy is written, so personalisation references a real event, not a template swap."
      }
    },
    {
      "@type": "Question",
      "name": "What is a GTM teardown and what does it cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A GTM teardown is a written review of where pipeline leaks: targeting, signals, data quality, sending infrastructure, personalisation, reply handling and HubSpot wiring. We name the leaks in priority order and state the fix for each. Request a teardown through the site or @Strataincbot on Telegram."
      }
    },
    {
      "@type": "Question",
      "name": "What engagement models does Strata offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Engagements run in sequence: GTM teardown, Diagnostic Audit, GTM Build, then Fractional GTM Engineer where ongoing operation is needed. Scope and duration are stated in writing before work starts. Fees are quoted on request or after diagnostic review, because honest pricing needs the leak map first."
      }
    },
    {
      "@type": "Question",
      "name": "Who is Strata for and who is it not for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Strata is for B2B SaaS, fintech and cross-border payments teams with a validated product and a pipeline leak. It is not for pre-product ideas looking for validation, teams wanting guaranteed meetings, or anyone asking for spam volume. If the product works and pipeline leaks, that is the conversation."
      }
    }
  ]
};

const LD_HOME_SERVICE = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Strata",
  "url": "https://aeostrata.com",
  "description": "Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams, built by the Strata GTM engineering team.",
  "areaServed": "Global",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Strata engagement models",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "GTM Teardown",
          "url": "https://aeostrata.com/#diagnostic-form",
          "description": "Written review naming the most visible pipeline leaks and stating whether a deeper diagnostic audit is warranted."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diagnostic Audit",
          "url": "https://aeostrata.com/services/gtm-engineering/diagnostic",
          "description": "Two to three weeks. Reviews pipeline data, ICP fit and leakage, delivering a prioritised friction ledger. Fee quoted after teardown."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "GTM Build",
          "url": "https://aeostrata.com/services/gtm-engineering",
          "description": "Eight to thirteen weeks building targeting, enrichment, sending infrastructure, personalisation checks and HubSpot RevOps wiring, with full ownership handover."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Fractional GTM Engineer",
          "url": "https://aeostrata.com/services/gtm-engineering/engagement-models",
          "description": "Fixed three-month term, available only after a GTM Build, renewable only by a new written agreement."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Launch Package",
          "url": "https://aeostrata.com/services/launch-studio",
          "description": "Four to six weeks for pre-product founders: website, commercial copywriting, CMS integration, full ownership handoff, market dossier and ninety-day acquisition roadmap."
        }
      }
    ]
  }
};

export default function LandingPage() {
  return <LandingPageContent />
}
