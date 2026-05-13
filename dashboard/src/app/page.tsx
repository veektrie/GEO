'use client'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import styles from './landing.module.css'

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
    desc: 'The engine writes each article using multiple AI models and cross-checks every claim across dozens of sources — so nothing gets published that isn\'t true.',
    code: `write(topic, check_with=["gpt","gemini","mistral"])\n  .verify_facts(accuracy=0.97)`,
  },
  {
    phase: 'Step 03',
    title: 'Publish Directly to Your Site',
    desc: 'Finished articles — complete with the structured data Google and AI tools need — are pushed straight to your Next.js or Webflow site. No copy-pasting.',
    code: `publish(article, schema=jsonld)\n  .to(target="nextjs") # 200 OK`,
  },
]

const CASE_STUDIES = [
  {
    industry: 'Logistics & Freight',
    title: 'Tariff Search Authority',
    metrics: [{ val: '20', label: 'Articles' }, { val: '14', label: 'Days' }],
    report: 'A Lagos logistics firm needed to rank for cross-border tariff queries. We published 20 articles in 14 days and captured the <mark>top Google result</mark> for their most searched terms.',
  },
  {
    industry: 'Bespoke Retail',
    title: 'Executive Tailoring Visibility',
    metrics: [{ val: '100%', label: 'Intent Match' }, { val: 'Auto', label: 'Updates' }],
    report: 'Built location-specific content for an executive tailor. The engine found the right search terms and published articles that <mark>automatically updated</mark> as search trends shifted.',
  },
]

const PRICING_LIMITS = [
  { label: 'Competitor scans / mo', val: 'Unlimited' },
  { label: 'Articles written & published', val: '15 / mo' },
  { label: 'Structured data (schema)', val: 'Auto-generated' },
  { label: 'Link checks / mo', val: 'Continuous' },
  { label: 'Supported platforms', val: 'Next.js, Webflow' },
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
    desc: 'If an article isn’t getting clicks, Strata detects it and rewrites the title automatically — no manual intervention needed.',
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
            <p className={styles.sectionSubtext} style={{ margin: 0 }}>Most tools stop after publishing. Strata keeps going — fixing links, improving click rates, and adapting to your visitors automatically.</p>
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

export default function LandingPage() {
  const [url, setUrl] = useState('')
  const [termIdx, setTermIdx] = useState(0)
  const [shownLines, setShownLines] = useState<typeof TERMINAL_SEQUENCE>([])
  const [activeNav, setActiveNav] = useState('paradigm')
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
  const caseRef = useRef<HTMLDivElement>(null)
  const caseInView = useInView(caseRef, { once: true, margin: '-80px' })
  const pricingRef = useRef<HTMLDivElement>(null)
  const pricingInView = useInView(pricingRef, { once: true, margin: '-80px' })
  const finalRef = useRef<HTMLDivElement>(null)
  const finalInView = useInView(finalRef, { once: true, margin: '-80px' })

  return (
    <main className={styles.main}>
      {/* NAV */}
      <div className={styles.glassNavWrapper}>
        <div className={styles.glassNavTop}>
          <div className={styles.glassNavTopLeft}>
            <span className={styles.glassLogo}>STR<span className={styles.logoAccent}>A</span>TA</span>
          </div>
          <div className={styles.glassNavTopRight}>
            <Link href="/login" className={styles.glassCtaLink}>Sign In</Link>
            <Link href="/onboarding" className={styles.glassCtaPrimary}>Initialize Engine</Link>
          </div>
        </div>
        <div className={styles.glassNavBottom}>
          <a href="#paradigm" onClick={() => setActiveNav('paradigm')} className={`${styles.glassNavItem} ${activeNav === 'paradigm' ? styles.glassNavItemActive : ''}`}>Paradigm</a>
          <a href="#pipeline" onClick={() => setActiveNav('pipeline')} className={`${styles.glassNavItem} ${activeNav === 'pipeline' ? styles.glassNavItemActive : ''}`}>Pipeline</a>
          <a href="#proof" onClick={() => setActiveNav('proof')} className={`${styles.glassNavItem} ${activeNav === 'proof' ? styles.glassNavItemActive : ''}`}>Proof</a>
          <a href="#pricing" onClick={() => setActiveNav('pricing')} className={`${styles.glassNavItem} ${activeNav === 'pricing' ? styles.glassNavItemActive : ''}`}>Pricing</a>
        </div>
      </div>

      {/* 1. HERO */}
      <section className={styles.hero} ref={heroRef}>
        <motion.div className="container" style={{ opacity: heroOpacity, y: heroY }}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <motion.div className={styles.heroTag} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: 'linear' }}>
                <div className={styles.heroTagLine} />
                <span className={styles.heroTagText}>Autonomous Authority Engine v2.1</span>
              </motion.div>
              <motion.h1 className={`display-2xl ${styles.heroTitle}`} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
                Engineer<br />Absolute<br /><span className="accent-text">Search Authority.</span>
              </motion.h1>
              <motion.p className={styles.heroSub} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
                Strata scans your website and competitors, then automatically publishes AI-ready content to your domain. No agencies. No manual work. Just content that ranks.
              </motion.p>
              <motion.div className={styles.heroActions} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4, ease: 'linear' }}>
                <div className={styles.heroInputRow}>
                  <input type="url" placeholder="https://yourdomain.com" value={url} onChange={e => setUrl(e.target.value)} />
                  <Link href={`/onboarding${url ? `?url=${encodeURIComponent(url)}` : ''}`} className="btn btn-primary">
                    Scan My Site ↗
                  </Link>
                </div>
                <div className={styles.heroNote}>
                  <span>No credit card required</span>
                  <span style={{ color: 'var(--border-light)' }}>·</span>
                  <span>First extraction free</span>
                  <span style={{ color: 'var(--border-light)' }}>·</span>
                  <span>Deploy in 72 hours</span>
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
                  <span className={styles.terminalTitle}>strata-core — extraction-engine</span>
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

      {/* 5b. TRUST / LOGOS */}

      <section id="proof" className={styles.trustSection}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className={styles.trustLabel}>
            <span>» TRUSTED «</span>
          </div>
          <h2 className={styles.trustHeading}>Trusted by businesses building<br />serious digital authority</h2>
        </div>
        {/* Infinite marquee */}
        <div className={styles.marqueeOuter}>
          <div className={styles.marqueeTrack}>
            {['VEECLOTHING', 'STRATA.AI', 'SEMRUSH', 'WEBFLOW', 'AHREFS', 'NEXTJS', 'OPENAI', 'VERCEL',
              'VEECLOTHING', 'STRATA.AI', 'SEMRUSH', 'WEBFLOW', 'AHREFS', 'NEXTJS', 'OPENAI', 'VERCEL'].map((name, i) => (
              <span key={i} className={styles.marqueeItem}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 5c. TESTIMONIALS */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.testimonialHeader}>
            <span className={styles.testimonialQuoteMark}>““</span>
            <div>
              <div className={styles.trustLabel} style={{ justifyContent: 'center' }}>»  TESTIMONIALS  «</div>
              <h2 className={styles.testimonialTitle}>Don’t take our word for it.<br />Hear it from our clients.</h2>
            </div>
            <span className={styles.testimonialQuoteMark} style={{ color: 'rgba(212,255,0,0.15)', alignSelf: 'flex-end' }}>””</span>
          </div>
          <div className={styles.testimonialGrid}>
            {[
              {
                quote: 'Strata found content gaps we didn’t even know existed. Within 3 weeks we had 12 new articles indexed, and two of them hit page one for high-intent Lagos queries.',
                name: 'Chisom Okafor',
                role: 'Head of Growth at Vee Clothing Co.',
                initials: 'CO',
              },
              {
                quote: 'The competitor scan alone saved us months of manual research. Strata runs the whole thing automatically and our traffic has been climbing every single week since we launched.',
                name: 'Kola Adeyemi',
                role: 'Founder, Abuja Freight Specialists',
                initials: 'KA',
              },
              {
                quote: 'I was skeptical about AI content but the fact-checking layer is genuinely impressive. Nothing gets published that isn’t accurate. The schema markup alone has driven featured snippet captures.',
                name: 'Amara Nwosu',
                role: 'Digital Director, LagosMart',
                initials: 'AN',
              },
            ].map((t) => (
              <div key={t.name} className={styles.testimonialCard}>
                <div className={styles.testimonialCardQuote}>“{t.quote}”</div>
                <div className={styles.testimonialCardAuthor}>
                  <div className={styles.testimonialAvatar}>{t.initials}</div>
                  <div>
                    <div className={styles.testimonialName}>{t.name}</div>
                    <div className={styles.testimonialRole}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.sectionDivider} />

      {/* 6. PRICING */}
      <section id="pricing" className={styles.section} ref={pricingRef}>
        <div className="container">
          <motion.div className={styles.sectionHead} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <div className={styles.sectionLabel}>
              <div className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>Pricing</span>
            </div>
            <h2 className={`display-xl ${styles.displayTitle}`}>Simple Pricing.</h2>
            <p className={styles.sectionSubtext}>One flat price. No agency markups. No surprises.</p>
          </motion.div>
          <motion.div className={styles.pricingGrid} initial="hidden" animate={pricingInView ? 'visible' : 'hidden'} variants={fadeUp} custom={2}>
            <div className={`${styles.pricingCard} ${styles.operator}`}>
              <div className={styles.pricingTier}>Starter Plan</div>
              <div className={styles.pricingAmount}>
                <span className={styles.pricingNum}>$499</span>
                <span className={styles.pricingPeriod}>/ month</span>
              </div>
              <p className={styles.pricingSubtext}>Everything you need to rank and stay ranked. Competitor scanning, article writing, and auto-publishing — every month.</p>
              <div className={styles.pricingDivider} />
              <div className={styles.pricingLimit}>
                {PRICING_LIMITS.map(l => (
                  <div key={l.label} className={styles.pricingLimitRow}>
                    <span>{l.label}</span>
                    <span className={styles.pricingLimitVal}>{l.val}</span>
                  </div>
                ))}
              </div>
              <ul className={styles.pricingList}>
                {['Scan unlimited competitors', '15 verified articles per month', 'Auto-generated schema per article', 'Automatic internal link maintenance', 'Publish to Next.js or Webflow'].map(f => (
                  <li key={f}><span className={styles.pricingCheck}>✓</span>{f}</li>
                ))}
              </ul>
              <Link href="/onboarding" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                Initialize Engine ↗
              </Link>
            </div>
            <div className={styles.pricingCard}>
              <div className={styles.pricingTier}>Enterprise Plan</div>
              <div className={styles.pricingAmount}>
                <span className={styles.pricingNum} style={{ fontSize: 48 }}>Custom</span>
              </div>
              <p className={styles.pricingSubtext}>For teams managing multiple sites, custom integrations, and high-volume publishing needs.</p>
              <div className={styles.pricingDivider} />
              <ul className={styles.pricingList}>
                {['Manage multiple websites', 'Connect any CMS platform', 'Dedicated publishing pipeline', 'White-label reports', 'Priority support + Slack channel', 'Custom article volume'].map(f => (
                  <li key={f}><span className={styles.pricingCheck}>✓</span>{f}</li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-ghost btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}>
                Contact Infrastructure Team
              </Link>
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
              Strata runs your entire content operation automatically — scanning competitors,<br />
              writing verified articles, and publishing directly to your site every month.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/onboarding" className={styles.ctaPrimaryBtn}>
                Get Started ↗
              </Link>
              <Link href="/login" className={styles.ctaSecondaryBtn}>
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
                { c: '#32D74B', t: '✓ LIVE — 200 OK' },
              ].map((l, i) => (
                <div key={i} style={{ color: l.c, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 2 }}>{l.t}</div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className={styles.newFooter}>
        <div className={`container ${styles.newFooterInner}`}>
          {/* Col 1 — Brand */}
          <div className={styles.newFooterBrand}>
            <span className={styles.footerLogo}>STR<span className={styles.logoAccent}>A</span>TA</span>
            <p className={styles.newFooterTagline}>
              Autonomous content authority for businesses that want to own their search rankings — not rent them.
            </p>
            <div className={styles.newFooterSocials}>
              {['𝕏', 'in', '◎', '▶'].map(s => (
                <span key={s} className={styles.newFooterSocialIcon}>{s}</span>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div className={styles.newFooterCol}>
            <div className={styles.newFooterColTitle}>Quick Links</div>
            <a href="#paradigm" className={styles.newFooterLink}>Paradigm</a>
            <a href="#pipeline" className={styles.newFooterLink}>Pipeline</a>
            <a href="#pricing" className={styles.newFooterLink}>Pricing</a>
            <Link href="/onboarding" className={styles.newFooterLink}>Get Started</Link>
          </div>

          {/* Col 3 — Support */}
          <div className={styles.newFooterCol}>
            <div className={styles.newFooterColTitle}>Support</div>
            <a href="#" className={styles.newFooterLink}>Documentation</a>
            <a href="#" className={styles.newFooterLink}>Terms of Service</a>
            <a href="#" className={styles.newFooterLink}>Privacy Policy</a>
            <Link href="/login" className={styles.newFooterLink}>Sign In</Link>
          </div>

          {/* Col 4 — Contact */}
          <div className={styles.newFooterCol}>
            <div className={styles.newFooterColTitle}>Contact Us</div>
            <div className={styles.newFooterContact}>
              <span>◎</span>
              <span>Lagos, Nigeria &amp; Remote</span>
            </div>
            <div className={styles.newFooterContact}>
              <span>✉</span>
              <span>hello@strata.ai</span>
            </div>
            <div className={styles.newFooterContact}>
              <span>⚡</span>
              <span>Engine: Always Active</span>
            </div>
          </div>
        </div>

        <div className={styles.newFooterBottom}>
          <div className="container">
            <span>© 2026 Strata. AI-powered SEO, automated.</span>
            <span>Built for businesses that move fast.</span>
          </div>
        </div>
      </footer>

    </main>
  )
}
