'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import Link from 'next/link'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import styles from './landing.module.css'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EchelonWaitlistModal from '@/components/EchelonWaitlistModal'
import FrameworkDiagram from '@/app/(public)/services/gtm-engineering/FrameworkDiagram'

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
          <div className={styles.sectionLabel}>
            <div className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>The Infrastructure Layer</span>
          </div>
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
          className={styles.synthesisPanel}
        >
          {/* Left: header + intro */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              letterSpacing: '0.2em',
              color: 'var(--accent)',
              marginBottom: 10,
            }}>
              THE SYNTHESIS · CRYPTOGRAPHIC AUTHORITY
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              marginBottom: 12,
              lineHeight: 1.3,
            }}>
              Most AI tools generate noise, not authority.
            </h3>
            <p style={{
              fontSize: 13,
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
            }}>
              Strata resolves the trust deficit of the modern web by combining AI generation with blockchain verification.
            </p>
          </div>

          {/* Divider */}
          <div className={styles.synthesisDivider} />

          {/* Right: numbered steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                n: '1',
                label: 'Intelligence',
                text: 'The engine uses high-density LLMs to extract semantic triplets and engineer technical narratives at scale.',
              },
              {
                n: '2',
                label: 'Verification',
                text: 'Every factual claim is triangulated across independent models to eliminate hallucination risk before publication.',
              },
              {
                n: '3',
                label: 'Immutability',
                text: 'On deployment, a cryptographic hash of each article is anchored to the blockchain: an immutable timestamp and proof of originality.',
              },
            ].map(item => (
              <div key={item.n} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--accent)',
                  background: 'rgba(212,255,0,0.08)',
                  border: '1px solid rgba(212,255,0,0.15)',
                  borderRadius: 4,
                  padding: '2px 7px',
                  flexShrink: 0,
                  marginTop: 2,
                }}>
                  {item.n}
                </div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.1em',
                    color: 'var(--text-primary)',
                    marginBottom: 3,
                  }}>
                    {item.label.toUpperCase()}
                  </div>
                  <p style={{
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    margin: 0,
                  }}>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom trust strip */}
        <motion.div className={styles.howStrip} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={4} variants={fadeUp}>
          {[
            { icon: '⚡', label: 'Real-time competitor scanning' },
            { icon: '✦', label: 'Multi-model fact verification' },
            { icon: '↗', label: 'Direct CMS publishing' },
          ].map(item => (
            <div key={item.label} className={styles.howStripItem}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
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
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>What Makes It Different</span>
            </div>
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
          <div className={styles.sectionLabel}>
            <div className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>How We Work</span>
          </div>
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
              <span>✕</span> Not Designed For
            </div>
            <ul className={styles.audienceCardList}>
              <li className={styles.audienceCardItem}>
                <span style={{ color: '#FF453A' }}>•</span>
                Pre-product startups still validating core product-market fit or baseline technology.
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
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [activeIdx, setActiveIdx] = useState<number>(1) // Default second card active (popped white card)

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
    }
  ]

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

        {/* 4-Card Deck Grid */}
        <motion.div
          className={styles.pillarsDeckGrid}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={2}
        >
          {pillarsData.map((pillar, idx) => {
            const isActive = activeIdx === idx
            return (
              <Link
                key={pillar.id}
                href={pillar.href}
                className={`${styles.pillarDeckCard} ${isActive ? styles.pillarDeckCardActive : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                style={{ textDecoration: 'none' }}
              >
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
                  <span style={{ color: 'var(--accent)' }}>&rarr;</span>
                </div>
              </Link>
            )
          })}
        </motion.div>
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
            <div className={styles.sectionLabel} style={{ marginBottom: 16 }}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>The Problem</span>
            </div>
            <h2 className={styles.metricsHeaderTitle}>
              The Numbers<br />Behind Success
            </h2>
          </div>
          <div className={styles.metricsHeaderRight}>
            <p className={styles.metricsHeaderDesc}>
              Traditional retainers burn capital on unintegrated activity. Strata replaces guesswork with quantitative revenue architecture.
            </p>
            <Link href="/services/gtm-engineering" className={styles.metricsHeaderBtn}>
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

  const frameworkRef = useRef<HTMLDivElement>(null)
  const frameworkInView = useInView(frameworkRef, { once: true, margin: '-100px' })

  const pillarsRef = useRef<HTMLDivElement>(null)
  const pillarsInView = useInView(pillarsRef, { once: true, margin: '-80px' })

  const pricingRef = useRef<HTMLDivElement>(null)
  const pricingInView = useInView(pricingRef, { once: true, margin: '-80px' })
  const finalRef = useRef<HTMLDivElement>(null)
  const finalInView = useInView(finalRef, { once: true, margin: '-80px' })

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

      {/* 1. HERO (SHOWCASE STYLE) */}
      <section className={styles.hero} ref={heroRef}>
        {/* Background Atmosphere: Orbital rings & sparkles */}
        <div className={styles.heroOrbsBackground} aria-hidden="true">
          <div className={styles.heroOrbRing1} />
          <div className={styles.heroOrbRing2} />
        </div>

        {/* Delicate Sparkles */}
        <svg className={styles.heroSparkleLeft} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
        <svg className={styles.heroSparkleRight} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>

        <motion.div className="container" style={{ opacity: heroOpacity, y: heroY }}>
          <div className={styles.heroCentered}>

            {/* Top Pill / Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href="/pricing" className={styles.heroPillBadge}>
                <span className={styles.heroPillNew}>New</span>
                <span className={styles.heroPillText}>
                  No Hidden Pricing &rarr;
                </span>
              </Link>
            </motion.div>

            {/* Title */}
            <motion.h1
              className={styles.heroTitleCentered}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              Fueling the Next<br /><span className="accent-text">Generation of Brands</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p
              className={styles.heroSubCentered}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              Powering bold ideas with strategy, creativity, and revenue architecture.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className={styles.heroCtaRowCentered}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="/services/gtm-engineering"
                className={styles.heroCtaPrimaryBtn}
              >
                Get Started &rarr;
              </Link>
              <a
                href="#pipeline"
                className={styles.heroCtaSecondaryBtn}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
                Watch Demo
              </a>
            </motion.div>

            {/* 5 Showcase Cards Strip */}
            <motion.div
              className={styles.heroCardsStrip}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Card 1: Team Photo Card */}
              <Link 
                href="/services/gtm-engineering"
                className={`${styles.heroShowcaseCard} ${styles.cardTeam}`}
                style={{ backgroundImage: 'url(/hero-team.jpg)', textDecoration: 'none' }}
              >
                <div className={styles.cardTeamOverlay} />
                <div className={styles.cardTeamBadge}>
                  <span className={styles.cardTeamDot} />
                  <span>Marketing Team</span>
                </div>
              </Link>

              {/* Card 2: White Stat Card */}
              <Link 
                href="/proof"
                className={`${styles.heroShowcaseCard} ${styles.cardWhiteStat}`}
                style={{ textDecoration: 'none' }}
              >
                <div className={styles.cardWhiteStatNumber}>100+</div>
                <div className={styles.cardWhiteStatLabel}>Our Esteemed Clients and Partners</div>
              </Link>

              {/* Card 3: Dark Shield Card */}
              <Link 
                href="/services/gtm-engineering"
                className={`${styles.heroShowcaseCard} ${styles.cardDarkShield}`}
                style={{ textDecoration: 'none' }}
              >
                <div className={styles.cardDarkShieldTitle}>
                  Trusted &amp;<br />Transparent<br />Growth
                </div>
                <div 
                  className={styles.cardDarkShieldVisual}
                  style={{ backgroundImage: 'url(/hero-shield.jpg)' }}
                />
              </Link>

              {/* Card 4: Dark Bar Chart Card */}
              <Link 
                href="/services/gtm-engineering/diagnostic"
                className={`${styles.heroShowcaseCard} ${styles.cardDarkChart}`}
                style={{ textDecoration: 'none' }}
              >
                <div className={styles.cardDarkChartHeader}>
                  <div className={styles.cardDarkChartStat}>98.5%</div>
                  <div className={styles.cardDarkChartLabel}>
                    Marketing campaigns have achieved 98% success
                  </div>
                </div>
                <div className={styles.cardDarkBars}>
                  <div className={styles.chartBar} style={{ height: '42%' }} />
                  <div className={styles.chartBar} style={{ height: '62%' }} />
                  <div className={`${styles.chartBar} ${styles.chartBarActive}`} style={{ height: '94%' }} />
                  <div className={styles.chartBar} style={{ height: '52%' }} />
                </div>
              </Link>

              {/* Card 5: White Globe Card */}
              <Link 
                href="/services/gtm-engineering/icp-segmentation"
                className={`${styles.heroShowcaseCard} ${styles.cardWhiteGlobe}`}
                style={{ textDecoration: 'none' }}
              >
                <div className={styles.cardWhiteGlobeHeader}>
                  <div className={styles.cardWhiteGlobeStat}>20+</div>
                  <div className={styles.cardWhiteGlobeLabel}>Global Enterprise drives innovation</div>
                  <div className={styles.cardWhiteGlobePills}>
                    <span className={styles.cardGlobeTag}>Mexico</span>
                    <span className={styles.cardGlobeTag}>Australia</span>
                  </div>
                </div>
                <div 
                  className={styles.cardGlobeVisual}
                  style={{ backgroundImage: 'url(/hero-globe.jpg)' }}
                />
              </Link>
            </motion.div>

          </div>
        </motion.div>
      </section>

      <div className={styles.sectionDivider} />

      {/* ABOUT STRATA (IMAGE TEMPLATE 1:1) */}
      <AboutStrataSection />

      <div className={styles.sectionDivider} />

      {/* 2. THE PROBLEM & WHY CHOOSE US (Combined 3-Metric Cards Template Design) */}
      <ProblemAndWhySection />

      <div className={styles.sectionDivider} />

      {/* 3. THE SYSTEM — Framework Diagram */}
      <section id="framework" className={styles.section} ref={frameworkRef}>
        <div className="container">
          <motion.div
            className={styles.sectionHead}
            initial="hidden"
            animate={frameworkInView ? 'visible' : 'hidden'}
            variants={fadeUp}
          >
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>The System</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>The Framework Behind Every Engagement.</h2>
            <p className={styles.sectionSubtext}>
              Every Strata engagement runs through the same 8-node architecture. Each pillar is a system component, not a standalone deliverable. They are designed to connect.
            </p>
          </motion.div>

          {/* Interactive 8-Node Framework Diagram */}
          <motion.div
            initial="hidden"
            animate={frameworkInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={2}
          >
            <FrameworkDiagram />
          </motion.div>

          {/* CTA row */}
          <motion.div
            className={styles.frameworkCta}
            initial={{ opacity: 0, y: 12 }}
            animate={frameworkInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/services/gtm-engineering" className={styles.frameworkCtaLink}>
              Explore all 7 service pillars &rarr;
            </Link>
            <span className={styles.frameworkCtaDivider}>·</span>
            <span className={styles.frameworkCtaNote}>Diagnostic-first. 8&ndash;13 week engagements.</span>
          </motion.div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 4. GTM SERVICE PILLARS (1:1 Deck Card Template Design) */}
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
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>Engagement Models</span>
            </div>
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

                <Link href="/services/gtm-engineering" className={styles.engagementPillBtnWhite}>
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

                <Link href="/services/gtm-engineering" className={styles.engagementPillBtnLime}>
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

                <Link href="/services/gtm-engineering" className={styles.engagementPillBtnWhite}>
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

      {/* 7. PROCESS TIMELINE & TESTIMONIALS */}
      <ProcessAndAudienceSection />
      <div className={styles.sectionDivider} />
      <TestimonialSection />

      <div className={styles.sectionDivider} />

      {/* 8. FINAL CTA */}
      <section className={styles.ctaSection} ref={finalRef}>
        <motion.div
          className={styles.ctaCard}
          initial="hidden"
          animate={finalInView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          {/* Background glow */}
          <div className={styles.ctaGlow} />

          {/* Content */}
          <div className={styles.ctaContent}>
            <div className={styles.ctaEyebrow}>↗ STRATA GTM ENGINEERING</div>
            <h2 className={styles.ctaTitle}>
              Your Product Deserves a Revenue System<br />
              <span className={styles.ctaTitleAccent}>That Works as Hard as It Does.</span>
            </h2>
            <p className={styles.ctaSubtext}>
              Start with a forensic GTM Diagnostic. We rank every gap, map every opportunity,<br />
              and outline your 90-day roadmap before a single dollar moves.
            </p>
            <div className={styles.ctaActions}>
              <Link 
                href="/services/gtm-engineering" 
                className={styles.ctaPrimaryBtn}
              >
                Book a GTM Diagnostic &rarr;
              </Link>
              <a 
                href="#pipeline" 
                className={styles.ctaSecondaryBtn}
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Explore the Engine &darr;
              </a>
            </div>
            <div className={styles.ctaTags}>
              {['Fintech', 'Payments', 'B2B SaaS', 'AI Infrastructure', 'Developer Tools'].map(t => (
                <div key={t} className={styles.ctaTag}>{t}</div>
              ))}
            </div>
          </div>

          {/* Floating terminal mockup */}
          <div className={styles.ctaMockup}>
            <div className={styles.ctaMockupBar}>
              <span /><span /><span />
            </div>
            <div className={styles.ctaMockupBody}>
              {[
                { c: 'var(--accent)', t: '$ strata gtm --run diagnostic' },
                { c: '#32D74B', t: '✓ Market & ICP mapped' },
                { c: '#32D74B', t: '✓ Positioning matrix deployed' },
                { c: '#32D74B', t: '✓ RevOps & CRM synced' },
                { c: 'rgba(255,255,255,0.3)', t: '> Running continuous engine...' },
                { c: '#32D74B', t: '✓ REVENUE SYSTEM LIVE' },
              ].map((l, i) => (
                <div key={i} style={{ color: l.c, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 2 }}>{l.t}</div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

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
    "name": "GTM Engineering & Software Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "GTM Diagnostic Audit",
          "description": "Forensic analysis of commercial friction, pipeline gaps, and revenue bottlenecks."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Fractional GTM Practice",
          "description": "Embedded GTM leadership and continuous RevOps execution."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "SoftwareApplication",
          "name": "Autonomous Authority Engine",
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
