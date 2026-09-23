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
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [active, setActive] = useState(-1)

  useEffect(() => {
    if (!inView) return
    PIPELINE.forEach((_, i) => {
      setTimeout(() => setActive(i), i * 400)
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
            While our GTM practice builds your revenue architecture, the engine runs the continuous intelligence layer — scanning market signals, verifying claims, and automating deployment.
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
    quote: 'Our organic pipeline was completely flat until we deployed Strata. By automating competitor gap analysis and instantly shipping fact-verified semantic hubs, our organic traffic increased by 147% in one quarter.',
    name: 'Sarah Jenkins',
    role: 'VP of Growth, Orokii',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Orokii',
  },
  {
    quote: 'I was highly skeptical of automated content, but Strata\'s multi-model fact-checking is incredibly precise. The location-based content adaptation has dramatically improved our conversion rates across West Africa.',
    name: 'Victory Adugbo',
    role: 'Head of Growth, Vee Clothing Co.',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Vee',
  },
  {
    quote: 'Most AI content tools are a serious brand liability. Strata\'s multi-model triangulation consensus engine ensures every single claim is fully backed by credible sources, protecting our dev reputation.',
    name: 'Marcus Thorne',
    role: 'Director of SEO, Sovereign Frieghts',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=SovereignFrieghts',
  },
  {
    quote: 'The competitor scan alone saved us months of manual research. Strata runs the entire loop autonomously, and we now rank #1 for high-intent logistics search terms in Abuja and Lagos.',
    name: 'Kola Adeyemi',
    role: 'Founder, Abuja Freight Specialists',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Abuja',
  },
  {
    quote: 'In fintech, precision and compliance are non-negotiable. Strata replaced our high-end agency retainer and delivered 10x the velocity. The cryptographic blockchain anchoring provides absolute proof of originality.',
    name: 'Elena Rostova',
    role: 'Head of Marketing, Food box',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Foodbox',
  },
]

function TestimonialSection() {
  const [activeIdx, setActiveIdx] = useState(0)

  const next = () => setActiveIdx(i => (i + 1) % TESTIMONIALS.length)
  const prev = () => setActiveIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  // Map 5 testimonials into a 3x3 grid (9 slots). We'll leave some slots empty for aesthetic layout.
  // Slot layout: [ 0: T0, 1: Empty, 2: T1, 3: Empty, 4: T2, 5: Empty, 6: T3, 7: Empty, 8: T4 ]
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

function WhyChooseUsSection() {
  return (
    <section className={styles.section} style={{ paddingBottom: '20px' }}>
      <div className="container">
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>
            <div className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Why Choose Us</span>
          </div>
          <h2 className={`display-xl ${styles.displayTitle}`}>Architecture That Earns Authority.</h2>
          <p className={styles.sectionSubtext}>
            We combine high-density AI modeling, strategic gap analysis, and autonomous publishing to build search authority that scales compounded growth.
          </p>
        </div>
        
        <div className={styles.whyGrid}>
          <div>
            <div className={styles.featureBentoTitle}>Semantic Authority</div>
            <p className={styles.featureBentoDesc}>We engineer content for topical depth and search prominence. Every output is calibrated to fortify your brand’s semantic footprint.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>End-to-End Governance</div>
            <p className={styles.featureBentoDesc}>From initial intelligence gathering to final deployment, we provide a unified operational stream that ensures consistent, high-fidelity publication.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Velocity of Deployment</div>
            <p className={styles.featureBentoDesc}>In modern search landscapes, speed is a requirement. Our pipeline ensures quality, verified content is deployed instantly without accuracy drift.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Fact-Verified Precision</div>
            <p className={styles.featureBentoDesc}>Our triangulation engine invalidates hallucinated data, ensuring that your content delivers objective, verifiable value to your audience.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Growth-Centric Architecture</div>
            <p className={styles.featureBentoDesc}>Our systems are configured for result-driven performance, from schema markups to internal cross-linking strategies that capture intent.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Integration Excellence</div>
            <p className={styles.featureBentoDesc}>Our protocols interface directly with your existing infrastructure, respecting your staging requirements while automating your publishing lifecycle.</p>
          </div>
        </div>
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
              <Link href="/services/gtm-engineering" className={styles.heroPillBadge}>
                <span className={styles.heroPillNew}>New</span>
                <span className={styles.heroPillText}>
                  GTM Engineering · Strata &rarr;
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
              Your Revenue System Is the <span className="accent-text">Missing Product.</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p
              className={styles.heroSubCentered}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              GTM Engineering for founders who are done running more marketing activity and ready to build the system that turns product demand into repeatable, compounding revenue.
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
                Get a GTM Diagnostic &rarr;
              </Link>
              <a
                href="#pipeline"
                className={styles.heroCtaSecondaryBtn}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
                See the Engine &darr;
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
              <div 
                className={`${styles.heroShowcaseCard} ${styles.cardTeam}`}
                style={{ backgroundImage: 'url(/hero-team.jpg)' }}
              >
                <div className={styles.cardTeamOverlay} />
                <div className={styles.cardTeamBadge}>
                  <span className={styles.cardTeamDot} />
                  <span>Marketing Team</span>
                </div>
              </div>

              {/* Card 2: White Stat Card */}
              <div className={`${styles.heroShowcaseCard} ${styles.cardWhiteStat}`}>
                <div className={styles.cardWhiteStatNumber}>100+</div>
                <div className={styles.cardWhiteStatLabel}>Our Esteemed Clients and Partners</div>
              </div>

              {/* Card 3: Dark Shield Card */}
              <div className={`${styles.heroShowcaseCard} ${styles.cardDarkShield}`}>
                <div className={styles.cardDarkShieldTitle}>
                  Trusted &amp;<br />Transparent<br />Growth
                </div>
                <div 
                  className={styles.cardDarkShieldVisual}
                  style={{ backgroundImage: 'url(/hero-shield.jpg)' }}
                />
              </div>

              {/* Card 4: Dark Bar Chart Card */}
              <div className={`${styles.heroShowcaseCard} ${styles.cardDarkChart}`}>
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
              </div>

              {/* Card 5: White Globe Card */}
              <div className={`${styles.heroShowcaseCard} ${styles.cardWhiteGlobe}`}>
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
              </div>
            </motion.div>

          </div>
        </motion.div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 2. THE PROBLEM */}
      <section id="paradigm" className={styles.section} ref={paradigmRef}>
        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={paradigmInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>The Problem</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>More Activity Isn&rsquo;t the Answer.</h2>
            <p className={styles.sectionSubtext}>
              Most companies don&rsquo;t have a marketing problem. They have a systems problem: no clear positioning, no repeatable acquisition engine, no pricing that converts, no CRM that tells them what&rsquo;s working, and no path from a closed deal to an expanded one. Running more activity on top of a broken system produces more expensive noise.
            </p>
          </motion.div>
          <motion.div initial="hidden" animate={paradigmInView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>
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
          </motion.div>
        </div>
      </section>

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

      {/* 4. PIPELINE — Infrastructure Layer */}
      <PipelineSection />

      <div className={styles.sectionDivider} />

      {/* 4. GTM SERVICE PILLARS TEASER (4-card compact grid) */}
      <section id="pillars" className={styles.section} ref={pillarsRef}>
        <div className="container">
          <motion.div
            className={styles.sectionHead}
            initial="hidden"
            animate={pillarsInView ? 'visible' : 'hidden'}
            variants={fadeUp}
          >
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>Service Pillars</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>Seven Pillars. One Coherent System.</h2>
            <p className={styles.sectionSubtext}>
              Each pillar is an independent discipline and an interdependent node. They are sequenced deliberately — each one creates the conditions for the next to compound.
            </p>
          </motion.div>

          <div className={styles.pillarsGrid}>
            {[
              {
                num: '01',
                title: 'GTM Diagnostic Audit',
                hook: 'A forensic baseline. Every gap, every lever, every priority ranked before a single dollar moves.',
                kpi: 'Clarity in weeks 1–2',
                href: '/services/gtm-engineering/diagnostic',
              },
              {
                num: '02',
                title: 'ICP Development & Segmentation',
                hook: 'Quantitative account scoring built from LTV history, buying triggers, and switching-cost analysis.',
                kpi: 'Win Rate by Segment',
                href: '/services/gtm-engineering/icp-segmentation',
              },
              {
                num: '03',
                title: 'Positioning & Messaging',
                hook: 'A defensible category claim, not a tagline. Narrative architecture that closes deals without discounting.',
                kpi: 'Conversion Lift',
                href: '/services/gtm-engineering/positioning-messaging',
              },
              {
                num: '04',
                title: 'Revenue Systems & RevOps',
                hook: 'CRM architecture, deal-stage logic, and reporting infrastructure built for a company that intends to scale.',
                kpi: 'Pipeline Visibility',
                href: '/services/gtm-engineering/revenue-systems',
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.num}
                className={styles.pillarCard}
                initial={{ opacity: 0, y: 20 }}
                animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.05 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div>
                  <div className={styles.pillarCardNum}>{pillar.num}</div>
                  <div className={styles.pillarCardTitle}>{pillar.title}</div>
                  <p className={styles.pillarCardHook}>{pillar.hook}</p>
                </div>
                <div className={styles.pillarCardFooter}>
                  <span className={styles.pillarCardKpi}>{pillar.kpi}</span>
                  <Link href={pillar.href} className={styles.pillarCardLink}>
                    Explore pillar &rarr;
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className={styles.pillarsCta}
            initial={{ opacity: 0, y: 12 }}
            animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/services/gtm-engineering" className={styles.heroCtaPrimaryBtn}>
              See all 7 service pillars &rarr;
            </Link>
            <span className={styles.pillarsCtaNote}>Diagnostic-first &middot; 8&ndash;13 week engagements &middot; Fintech, Payments, B2B AI</span>
          </motion.div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 5. THE ENGINE — Infrastructure Layer */}
      <PipelineSection />

      <div className={styles.sectionDivider} />

      {/* 6. ENGAGEMENT MODELS */}
      <section id="pricing" className={styles.section} ref={pricingRef}>
        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>Engagement Models</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>Flexible Engagement Architecture.</h2>
            <p className={styles.sectionSubtext}>
              Every engagement begins with a GTM Diagnostic. We then embed, advise, or execute based on your team&rsquo;s internal bandwidth and speed-to-market targets.
            </p>
          </motion.div>

          <motion.div className={styles.engagementGrid} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>
            {/* Card 1: Project-Based */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementTag}>SYSTEM BUILD</div>
                <h3 className={styles.engagementTitle}>Project-Based GTM</h3>
                <div className={styles.engagementSub}>8&ndash;13 week Sprint</div>
                <p className={styles.engagementDesc}>
                  Diagnostic audit + architecture build for 3 key pillars. Delivered with complete technical artifacts, CRM playbooks, and team handoff.
                </p>
              </div>
              <div>
                <div className={styles.engagementFit}>
                  <div className={styles.engagementFitLabel}>Best Fit</div>
                  <div className={styles.engagementFitText}>Founders needing clear category positioning &amp; revenue architecture before scaling.</div>
                </div>
                <Link href="/services/gtm-engineering" className={styles.engagementBtn}>
                  Book a Diagnostic &rarr;
                </Link>
              </div>
            </div>

            {/* Card 2: Fractional GTM (Featured) */}
            <div className={`${styles.engagementCard} ${styles.engagementCardFeatured}`}>
              <div className={styles.engagementBadge}>✦ RECOMMENDED</div>
              <div>
                <div className={styles.engagementTag}>MOST POPULAR</div>
                <h3 className={styles.engagementTitle}>Fractional GTM Practice</h3>
                <div className={styles.engagementSub}>Ongoing Retainer</div>
                <p className={styles.engagementDesc}>
                  Embedded GTM leadership and continuous RevOps execution. We run weekly sprints, optimize pipeline velocity, and maintain your growth stack.
                </p>
              </div>
              <div>
                <div className={styles.engagementFit}>
                  <div className={styles.engagementFitLabel}>Best Fit</div>
                  <div className={styles.engagementFitText}>Growth-stage companies requiring strategic oversight without full C-suite OpEx.</div>
                </div>
                <Link href="/services/gtm-engineering" className={`${styles.engagementBtn} ${styles.engagementBtnPrimary}`}>
                  Get Started &rarr;
                </Link>
              </div>
            </div>

            {/* Card 3: Embedded GTM Lead */}
            <div className={styles.engagementCard}>
              <div>
                <div className={styles.engagementTag}>ENTERPRISE TRANSFORMATION</div>
                <h3 className={styles.engagementTitle}>Embedded Lead &amp; Transfer</h3>
                <div className={styles.engagementSub}>6&ndash;12 Month Immersion</div>
                <p className={styles.engagementDesc}>
                  Full team embedding to rebuild revenue infrastructure, hire key GTM personnel, and transfer complete operational capability to your team.
                </p>
              </div>
              <div>
                <div className={styles.engagementFit}>
                  <div className={styles.engagementFitLabel}>Best Fit</div>
                  <div className={styles.engagementFitText}>Enterprise teams scaling past \$10M ARR undergoing product or market transitions.</div>
                </div>
                <Link href="/services/gtm-engineering" className={styles.engagementBtn}>
                  Request Scope &rarr;
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 7. WHY CHOOSE US & TESTIMONIALS */}
      <WhyChooseUsSection />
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

    </main>
  )
}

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
