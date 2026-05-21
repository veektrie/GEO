'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import Link from 'next/link'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import styles from './landing.module.css'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EchelonWaitlistModal from '@/components/EchelonWaitlistModal'

const TERMINAL_SEQUENCE = [
  { text: '$ strata init --target https://example.com', type: 'cmd' },
  { text: '> Connecting to your domain...', type: 'prompt' },
  { text: '✓ Domain connected. Scan started.', type: 'ok' },
  { text: '> Scanning competitors [████████░░] 80%', type: 'prompt' },
  { text: '> Finding content gaps...', type: 'prompt' },
  { text: '✓ 47 content gaps found. 12 high-priority topics.', type: 'ok' },
  { text: '> Building your content plan...', type: 'accent' },
  { text: '✓ Articles ready. Publishing to your site...', type: 'ok' },
  { text: '> STATUS: CONTENT LIVE AND INDEXED.', type: 'accent' },
]

const PIPELINE = [
  {
    phase: 'Step 01',
    title: 'Scan Your Site & Competitors',
    desc: 'Strata crawls your site and your top competitors to find exactly what topics they rank for that you don\'t. The result is a clear list of content you need to write.',
    code: `scan(domain, competitors)\n  .find_gaps()\n  .rank_by_priority() # 47 gaps found`,
  },
  {
    phase: 'Step 02',
    title: 'Write Accurate, Unique Content',
    desc: 'The engine writes each article using multiple AI models and cross-checks every claim across dozens of sources; so nothing gets published that isn\'t true.',
    code: `write(topic, check_with=["gpt","gemini","mistral"])\n  .verify_facts(accuracy=0.97)`,
  },
  {
    phase: 'Step 03',
    title: 'Publish Directly to Your Site',
    desc: 'Finished articles (complete with the structured data Google and AI tools need) are pushed straight to your Next.js or Webflow site. No copy-pasting.',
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
            <span className={styles.sectionLabelText}>How It Works</span>
          </div>
          <h2 className={`display-xl ${styles.displayTitle}`}>Three Steps. Fully Automated.</h2>
          <p className={styles.sectionSubtext}>The engine runs itself. You review and approve. That&apos;s it.</p>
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
              Most AI tools contribute to the noise.
            </h3>
            <p style={{
              fontSize: 13,
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
            }}>
              Strata solves the trust deficit of the modern web by integrating AI generation with Blockchain verification.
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
                text: 'Our engine utilizes high-density LLMs to extract semantic triplets and engineer technical narratives.',
              },
              {
                n: '2',
                label: 'Verification',
                text: 'Every fact is triangulated across independent models to remove hallucination risk.',
              },
              {
                n: '3',
                label: 'Immutability',
                text: 'Upon deployment, a cryptographic hash of the content is anchored to the blockchain, providing an immutable timestamp and proof of originality.',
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
    desc: 'As you publish new articles, Strata automatically connects them to older ones. Your internal links stay healthy without any manual work.',
  },
  {
    num: '02',
    tag: 'Click Rate Optimizer',
    title: 'Rewrites Low-Performing Titles',
    desc: 'If an article isn’t getting clicks, Strata detects it and rewrites the title automatically; no manual intervention needed.',
  },
  {
    num: '03',
    tag: 'Location-Based Content',
    title: 'Shows Each City the Right Version',
    desc: 'A visitor from Lagos sees a Lagos page. A visitor from Abuja sees an Abuja page. One article, adapted by location automatically.',
  },
  {
    num: '04',
    tag: 'Trend Detection',
    title: 'Rewrites Before You Fall Behind',
    desc: 'Strata monitors search trends and queues rewrites when a topic shifts, ensuring your content never goes stale or loses its ranking.',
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
            <h2 className={`display-xl ${styles.displayTitle}`} style={{ margin: 0 }}>It Keeps Working<br />After You Publish</h2>
          </div>
          <div className={styles.dualHeaderRight}>
            <p className={styles.sectionSubtext} style={{ margin: 0 }}>Most tools stop after publishing. Strata keeps going: fixing links, improving click rates, and adapting to your visitors automatically.</p>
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
            <div className={styles.featureBentoVisual}>
              {/* Animated engine visualization */}
              <div className={styles.featureBentoEngineWrap}>
                <div className={styles.featureBentoEngineLabel}>STRATA ENGINE</div>
                <div className={styles.featureBentoEngineCore}>
                  <motion.div
                    className={styles.featureBentoEnginePulse}
                    animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className={styles.featureBentoEngineText}>LIVE</div>
                </div>
                <div className={styles.featureBentoEngineFeed}>
                  {[
                    { color: '#32D74B', text: '+ Lagos article linked' },
                    { color: '#32D74B', text: '+ Title rewritten ↑ CTR 8.4%' },
                    { color: 'var(--accent)', text: '~ Trend detected' },
                    { color: '#32D74B', text: '+ Abuja page localized' },
                    { color: 'var(--accent)', text: '~ Rewrite queued' },
                  ].map((line, i) => (
                    <motion.div
                      key={i}
                      className={styles.featureBentoFeedLine}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.18, duration: 0.4 }}
                    >
                      <span style={{ color: line.color, marginRight: 8 }}>●</span>
                      {line.text}
                    </motion.div>
                  ))}
                </div>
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
    role: 'VP of Growth, Linear',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Linear',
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
    role: 'Director of SEO, Vercel',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Vercel',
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
    role: 'Head of Marketing, Stripe',
    image: 'https://api.dicebear.com/9.x/shapes/svg?seed=Stripe',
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
          <h2 className={`display-xl ${styles.displayTitle}`}>Architecture That Drives Growth.</h2>
          <p className={styles.sectionSubtext}>
            We combine high-density AI modeling, strategic gap analysis, and autonomous publishing to help businesses build unassailable search authority.
          </p>
        </div>
        
        <div className={styles.whyGrid}>
          <div>
            <div className={styles.featureBentoTitle}>Strategic SEO Approach</div>
            <p className={styles.featureBentoDesc}>We go beyond keywords and focus on semantic authority. Every article is engineered to strengthen your brand, improve topical coverage, and support your business goals.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>End-to-End Content Partner</div>
            <p className={styles.featureBentoDesc}>From competitor gap analysis to multi-model generation and direct deployment, we handle everything in one engine. This ensures absolute consistency across all your search touchpoints.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Fast & Reliable Deployment</div>
            <p className={styles.featureBentoDesc}>We understand the pace of modern search landscapes. Our automated pipeline ensures high-quality, verified content is deployed instantly without ever compromising factual accuracy.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Fact-Verified Precision</div>
            <p className={styles.featureBentoDesc}>Our generation engine triangulates claims across multiple LLMs to eliminate hallucinations. The result is content that reads flawlessly, scales effortlessly, and is built to dominate competitive markets.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Architecture That Supports Growth</div>
            <p className={styles.featureBentoDesc}>We deploy with purpose. Every brand asset, internal link, or schema component is crafted to help you capture zero-click answers, attract targeted customers, and scale your pipeline.</p>
          </div>
          <div>
            <div className={styles.featureBentoTitle}>Seamless Integration Partner</div>
            <p className={styles.featureBentoDesc}>We work directly with your existing stack. Whether you use Next.js, Webflow, or WordPress, your existing vision, feedback, and staging rules are always respected during the publishing process.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function LandingPageContent() {
  const searchParams = useSearchParams()
  const [url, setUrl] = useState('')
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
      const email = searchParams.get('email') || ''
      if (domain) setWaitlistPrefillUrl(domain)
      if (email) setWaitlistPrefillEmail(email)
    }
  }, [searchParams])

  const paradigmRef = useRef<HTMLDivElement>(null)
  const paradigmInView = useInView(paradigmRef, { once: true, margin: '-80px' })
  const pricingRef = useRef<HTMLDivElement>(null)
  const pricingInView = useInView(pricingRef, { once: true, margin: '-80px' })
  const finalRef = useRef<HTMLDivElement>(null)
  const finalInView = useInView(finalRef, { once: true, margin: '-80px' })

  const triggerWaitlist = (prefillDomain: string = '') => {
    setWaitlistPrefillUrl(prefillDomain)
    setIsWaitlistOpen(true)
  }

  return (
    <main className={styles.main}>
      {/* NAV */}
      <SiteNav onOpenWaitlist={() => triggerWaitlist()} />

      {/* 1. HERO */}
      <section className={styles.hero} ref={heroRef}>
        <motion.div className="container" style={{ opacity: heroOpacity, y: heroY }}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <motion.h1 className={`display-2xl ${styles.heroTitle}`} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
                Engineer<br />Absolute<br /><span className="accent-text">Search Authority.</span>
              </motion.h1>
              <motion.p className={styles.heroSub} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
                Strata scans your website and competitors, then automatically publishes AI-ready content to your domain. No agencies. No manual work. Just content that ranks.
              </motion.p>
              <motion.div className={styles.heroActions} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4, ease: 'linear' }}>
                <div className={styles.heroInputRow}>
                  <input type="url" placeholder="https://yourdomain.com" value={url} onChange={e => setUrl(e.target.value)} />
                  <button 
                    type="button" 
                    onClick={() => triggerWaitlist(url)} 
                    className="btn btn-primary"
                  >
                    Scan My Site ↗
                  </button>
                </div>
                <div className={styles.heroNote}>
                  <span>Exclusive bandwidth</span>
                  <span style={{ color: 'var(--border-light)' }}>·</span>
                  <span>Interactive terminal audit</span>
                  <span style={{ color: 'var(--border-light)' }}>·</span>
                  <span>Onboarding by selection</span>
                </div>
              </motion.div>
            </div>

            <motion.div className={styles.heroVisual} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
              <div className={styles.terminal}>
                <div className={styles.terminalHeader}>
                  <div className={styles.terminalDots}>
                    <span style={{ background: '#FF3B30' }} />
                    <span style={{ background: '#FF9F0A' }} />
                    <span style={{ background: '#30D158' }} />
                  </div>
                  <span className={styles.terminalTitle}>strata-core : extraction-engine</span>
                  <span className={styles.terminalBadge}>LIVE</span>
                </div>
                <div className={styles.terminalBody}>
                  {shownLines.map((line, i) => (
                    <motion.div key={i} className={`${styles.terminalLine} ${styles[`terminalLine${line.type.charAt(0).toUpperCase() + line.type.slice(1)}`]}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, ease: 'linear' }}>
                      {line.text}
                    </motion.div>
                  ))}
                  {termIdx < TERMINAL_SEQUENCE.length && <span className={styles.terminalCursor} />}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 2. PARADIGM SHIFT */}
      <section id="paradigm" className={styles.section} ref={paradigmRef}>
        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={paradigmInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>The Problem</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>Old-school SEO is dead.</h2>
            <p className={styles.sectionSubtext}>Agencies are slow and expensive. Generic AI tools make up facts. Neither gets you into Google’s AI answers.</p>
          </motion.div>
          <motion.div initial="hidden" animate={paradigmInView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>
            <div className={styles.matrixWrap}>
              <div className={styles.matrixHeader}>
                {[{ label: 'Traditional Agency', active: false }, { label: 'Generic AI', active: false }, { label: 'Strata', active: true }].map(col => (
                  <div key={col.label} className={`${styles.matrixHeaderCell} ${col.active ? styles.active : styles.obsolete}`}>
                    <div className={styles.matrixStatusDot} style={{ background: col.active ? 'var(--accent)' : 'var(--text-muted)' }} />
                    <h3>{col.label}</h3>
                  </div>
                ))}
              </div>
              <div className={styles.matrixBody}>
                {[
                  { rows: [{ label: 'Time to Deploy', val: '3–6 Weeks' }, { label: 'Output Type', val: 'Generalist Content' }, { label: 'Schema Integration', val: 'Manual / None' }, { label: 'Capital Model', val: 'High OpEx Retainer' }] },
                  { rows: [{ label: 'Time to Deploy', val: '3 Seconds' }, { label: 'Output Type', val: 'Hallucinated Facts' }, { label: 'Schema Integration', val: 'Zero Structure' }, { label: 'Capital Model', val: 'Unpredictable Output' }] },
                  { rows: [{ label: 'Time to Deploy', val: '72 Hours', accent: true }, { label: 'Output Type', val: 'Semantic Triangulation', accent: true }, { label: 'Schema Integration', val: 'Dynamic JSON-LD', accent: true }, { label: 'Capital Model', val: 'Predictable Subscription', accent: true }], active: true },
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

      {/* 3. PIPELINE */}
      <PipelineSection />

      <div className={styles.sectionDivider} />

      {/* 4. FEATURE MOAT */}
      <FeatureSection />

      <div className={styles.sectionDivider} />

      {/* 5. WHY CHOOSE US & TESTIMONIALS */}
      <WhyChooseUsSection />
      <TestimonialSection />
      <div className={styles.sectionDivider} />

      {/* 6. PRICING */}
      <section id="pricing" className={styles.section} ref={pricingRef}>
        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>Pricing</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>Simple, Transparent Pricing.</h2>
            <p className={styles.sectionSubtext}>No agency markups. No per-article fees. One flat subscription that runs your entire content operation.</p>
          </motion.div>

          {/* Toggle */}
          <motion.div className={styles.pricingToggleRow} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp} custom={1}>
            <span className={!pricingAnnual ? styles.pricingToggleActive : styles.pricingToggleLabel}>Monthly</span>
            <button
              className={styles.pricingToggleBtn}
              onClick={() => setPricingAnnual(p => !p)}
              aria-label="Toggle annual pricing"
            >
              <span className={`${styles.pricingToggleKnob} ${pricingAnnual ? styles.pricingToggleKnobOn : ''}`} />
            </button>
            <span className={pricingAnnual ? styles.pricingToggleActive : styles.pricingToggleLabel}>Annual</span>
            {pricingAnnual && <span className={styles.pricingSaveBadge}>Save 20%</span>}
          </motion.div>

          <motion.div className={styles.pricingGrid4} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>

            {/* MASTER ARCHITECT — Left anchor */}
            <div className={styles.pricingCard4}>
              <div className={styles.pricingCardName}>MASTER ARCHITECT</div>
              <div className={styles.pricingCardCaption}>Total control. Unlimited scale. Full data privacy for large enterprises.</div>
              <div className={styles.pricingCardPrice}>
                <span className={styles.pricingCardAmount} style={{ fontSize: '28px' }}>Custom</span>
              </div>
              <div className={styles.pricingCardBilling}>Enterprise SLA</div>
              <button 
                type="button" 
                onClick={() => triggerWaitlist()} 
                className={styles.pricingCardBtnGhost}
              >
                Request Custom Review
              </button>
              <div className={styles.pricingCardDivider} />
              <ul className={styles.pricingCardFeatures}>
                {[
                  'Unlimited Autonomous Deployments',
                  'Private Cloud Inference (AWS Bedrock / Vertex AI)',
                  'Predictive Semantic Link Graphing',
                  'Global Multi-Domain Competitor Tracking',
                  'Dedicated Solutions Architect',
                ].map(f => (
                  <li key={f}><span className={styles.pCheck}>✓</span>{f}</li>
                ))}
              </ul>
            </div>

            {/* GROWTH ARCHITECT — Most popular / target */}
            <div className={`${styles.pricingCard4} ${styles.pricingCard4Popular}`}>
              <div className={styles.pricingPopularBadge}>✦ RECOMMENDED</div>
              <div className={styles.pricingCardName}>GROWTH ARCHITECT</div>
              <div className={styles.pricingCardCaption}>The full AI engine for growth-focused market leaders.</div>
              <div className={styles.pricingCardPrice}>
                {pricingAnnual && <span className={styles.pricingCardOldPrice}>$3,800</span>}
                <span className={styles.pricingCardAmount}>${pricingAnnual ? '3,040' : '3,800'}</span>
                <span className={styles.pricingCardPer}>/mo</span>
              </div>
              <div className={styles.pricingCardBilling}>
                {pricingAnnual ? 'Billed $36,480/yr · Save $9,120' : 'Billed monthly'}
              </div>
              <button 
                type="button" 
                onClick={() => triggerWaitlist()} 
                className={styles.pricingCardBtnPopular}
              >
                Start Scaling Now
              </button>
              <div className={styles.pricingCardDivider} />
              <ul className={styles.pricingCardFeatures}>
                {[
                  '50 Autonomous Deployments / mo',
                  'Real-Time Blockchain Verification',
                  'Autonomous Self-Healing Link Topology',
                  'Continuous Competitor Vampire Mode',
                  'Priority Live Support',
                ].map(f => (
                  <li key={f}><span className={styles.pCheck}>✓</span>{f}</li>
                ))}
              </ul>
            </div>

            {/* FOUNDATION NODE — Entry / decoy */}
            <div className={styles.pricingCard4}>
              <div className={styles.pricingCardName}>FOUNDATION NODE</div>
              <div className={styles.pricingCardCaption}>Core tools for single-domain presence. A starting point.</div>
              <div className={styles.pricingCardPrice}>
                {pricingAnnual && <span className={styles.pricingCardOldPrice}>$3,800</span>}
                <span className={styles.pricingCardAmount}>${pricingAnnual ? '3,040' : '3,800'}</span>
                <span className={styles.pricingCardPer}>/mo</span>
              </div>
              <div className={styles.pricingCardBilling}>
                {pricingAnnual ? 'Billed $36,480/yr · Save $9,120' : 'Billed monthly'}
              </div>
              <button 
                type="button" 
                onClick={() => triggerWaitlist()} 
                className={styles.pricingCardBtnGhost}
              >
                Get Basic Access
              </button>
              <div className={styles.pricingCardDivider} />
              <ul className={styles.pricingCardFeatures}>
                {[
                  '15 Autonomous Deployments / mo',
                  'Monthly Batch Blockchain Verification',
                  'Static Link Audit (Manual Review)',
                  'Manual Competitor Gap Analysis',
                  'Email Support',
                ].map(f => (
                  <li key={f}><span className={styles.pCheck}>✓</span>{f}</li>
                ))}
              </ul>
            </div>

          </motion.div>
        </div>
      </section>
      <div className={styles.sectionDivider} />

      {/* 7. FINAL CTA */}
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
            <div className={styles.ctaEyebrow}>↗ DEPLOY YOUR ENGINE</div>
            <h2 className={styles.ctaTitle}>
              Stop Paying Agencies.<br />
              <span className={styles.ctaTitleAccent}>Own Your Search Rankings.</span>
            </h2>
            <p className={styles.ctaSubtext}>
              Strata runs your entire content operation automatically: scanning competitors,<br />
              writing verified articles, and publishing directly to your site every month.
            </p>
            <div className={styles.ctaActions}>
              <button 
                type="button" 
                onClick={() => triggerWaitlist()} 
                className={styles.ctaPrimaryBtn}
              >
                Get Started ↗
              </button>
              <Link 
                href="/login?bypass=true" 
                className={styles.ctaSecondaryBtn}
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Sign In
              </Link>
            </div>
            <div className={styles.ctaTags}>
              {['Next.js', 'Webflow', 'WordPress', 'JSON-LD', 'Schema.org'].map(t => (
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
                { c: 'var(--accent)', t: '$ strata deploy --site veeclothing.co' },
                { c: '#32D74B', t: '✓ 15 articles queued' },
                { c: '#32D74B', t: '✓ Schema.org injected' },
                { c: '#32D74B', t: '✓ Internal links patched' },
                { c: 'rgba(255,255,255,0.3)', t: '> Publishing to Next.js...' },
                { c: '#32D74B', t: '✓ LIVE : 200 OK' },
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
        prefilledDomain={waitlistPrefillUrl}
        prefilledEmail={waitlistPrefillEmail}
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
