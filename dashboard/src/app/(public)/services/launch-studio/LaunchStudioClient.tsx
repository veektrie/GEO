'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './studio.module.css'
import LaunchStudioIntakeModal from '@/components/LaunchStudioIntakeModal'
import StudioEstimator from '@/components/StudioEstimator'
import StudioArchitectureDiagram from '@/components/StudioArchitectureDiagram'
import FloatingGlobeCta from '@/components/FloatingGlobeCta'

interface LaunchStudioClientProps {
  pillars: Array<{
    num: string
    title: string
    hook: string
    summary: string
    href: string
    tag: string | null
    timeline: string
  }>
  faqs: Array<{
    q: string
    a: string
  }>
}

export default function LaunchStudioClient({ pillars, faqs }: LaunchStudioClientProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalPillars, setModalPillars] = useState<string[]>([])
  const [modalTimeline, setModalTimeline] = useState<string>('')
  const [activeSection, setActiveSection] = useState('problem')

  useEffect(() => {
    const sectionIds = [
      'problem',
      'pillars',
      'process',
      'stack',
      'teardowns',
      'audience',
      'estimator',
      'engagement-models',
      'faqs',
    ]

    const handleScroll = () => {
      const scrollY = window.scrollY + 160
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleOpenModal = (presetPillars: string[] = [], presetTimeline = '') => {
    setModalPillars(presetPillars)
    setModalTimeline(presetTimeline)
    setModalOpen(true)
  }

  return (
    <>
      <LaunchStudioIntakeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedPillars={modalPillars}
        preselectedTimeline={modalTimeline}
      />

      <div className={styles.page}>
        {/* ── ACT I : 1. HERO (TEMPLATE SHOWCASE BENTO) ── */}
        <section className={styles.templateHeroWrapper} id="hero" aria-label="Launch Studio Hero">
          <div className={styles.templateHeroContainer}>
            {/* Header Content */}
            <div className={styles.templateHeader}>
              <h1 className={styles.templateTitle}>
                Your Founding Team To Power<br />Your Next Venture Launch
              </h1>
              <div className={styles.templateSubtitle}>
                <p>
                  A dedicated founding practice that engineers a high-converting web presence, a scoped MVP across web, mobile, fintech, or Web3, and an Africa-first GTM entry engine, as one connected engagement.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0 0', display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'center' }}>
                  <li>&bull; 10&ndash;16 weeks typical for a Full Studio Engagement, with shorter and longer scopes available.</li>
                  <li>&bull; From concept to a live product and a defined launch system, with timelines set by the tier you choose.</li>
                </ul>
              </div>
              <div className={styles.templateCtaRow}>
                <button
                  onClick={() => handleOpenModal(['web-presence', 'mvp-build', 'gtm-research', 'launch-execution'], '60_90_days')}
                  className={styles.templatePillBtn}
                  id="cta-hero-studio"
                  type="button"
                >
                  <span>Book a Studio Call</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Bento Grid */}
            <div className={styles.templateBentoGrid}>
              {/* Card 1: Top-Left (Stack / Integrations) */}
              <div className={styles.bentoCardTopLeft}>
                <div className={styles.bentoIconRow}>
                  {/* Next.js Icon Badge */}
                  <div className={styles.bentoIconBadge} title="Next.js">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" fill="#000000" />
                      <path d="M7.5 16.5V7.5H9.5L15.5 15.5V7.5H17.5V16.5H15.5L9.5 8.5V16.5H7.5Z" fill="#FFFFFF" />
                    </svg>
                  </div>
                  {/* Flutter Icon Badge */}
                  <div className={styles.bentoIconBadge} title="Flutter / Mobile">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#02569B" />
                      <path d="M14.5 4L7 11.5L9.5 14L19.5 4H14.5Z" fill="#54C5F8" />
                      <path d="M9.5 14L14.5 19H19.5L12 11.5L9.5 14Z" fill="#01579B" />
                      <path d="M12 11.5L9.5 14L12 16.5L14.5 14L12 11.5Z" fill="#29B6F6" />
                    </svg>
                  </div>
                  {/* Payments / Fintech Icon Badge */}
                  <div className={styles.bentoIconBadge} title="Fintech & Payments">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#00C3F7" />
                      <path d="M6 8H18M6 12H18M6 16H13" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <h3 className={styles.bentoCardTitle}>Full-Stack Build</h3>
                <p className={styles.bentoCardDesc}>
                  Web, mobile, fintech rails, and Web3 engineered in parallel.
                </p>
              </div>

              {/* Card 2: Bottom-Left (90 Days Metric) */}
              <div className={styles.bentoCardBottomLeft}>
                <div className={styles.bentoBigNum}>90 Days</div>
                <p className={styles.bentoCardDesc}>
                  From technical concept to live product with verified buyer demand.
                </p>
              </div>

              {/* Card 3: Center Column (Tall Portrait Card with "Execution" tag) */}
              <div className={styles.bentoCenterTall}>
                <Image
                  src="/studio-founder-tall.jpg"
                  alt="Strata Launch Studio Founder Execution"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  priority
                  className={styles.bentoImgCover}
                />
                <div className={styles.bentoCenterOverlay}>
                  <span className={styles.bentoPortraitTag}>Execution</span>
                </div>
              </div>

              {/* Card 4: Top Middle-Right (83% Lime Stat Card) */}
              <div className={styles.bentoCardLime}>
                <div className={styles.bentoLimeStat}>83%</div>
                <p className={styles.bentoLimeDesc}>
                  Up to 83% of startups fail before reaching market validation. We fix it Day 1.
                </p>
              </div>

              {/* Card 5: Top Far-Right (Creative with Headphones Portrait) */}
              <div className={styles.bentoCardHeadphones}>
                <Image
                  src="/studio-creator-headphones.jpg"
                  alt="Modern Tech Builder in Launch Studio"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className={styles.bentoImgCover}
                />
              </div>

              {/* Card 6: Bottom Right (Wide Card with Radar Orbit Avatars) */}
              <div className={styles.bentoWideCard}>
                <div className={styles.bentoWideText}>
                  <h3 className={styles.bentoWideTitle}>
                    Africa-First<br />Launch Execution<br />Engine
                  </h3>
                </div>
                {/* Radar Orbit Visual with 3 floating avatars */}
                <div className={styles.bentoRadarWrapper} aria-hidden="true">
                  <svg className={styles.bentoRadarArcs} viewBox="0 0 240 180" fill="none">
                    <circle cx="230" cy="170" r="60" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.3" />
                    <circle cx="230" cy="170" r="110" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.25" />
                    <circle cx="230" cy="170" r="160" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.2" />
                    <circle cx="230" cy="170" r="210" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.15" />
                  </svg>
                  {/* Floating Avatar 1 (top-right orbit) */}
                  <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos1}`}>
                    <Image src="/studio-avatar-3.jpg" alt="Engineer" width={36} height={36} className={styles.bentoAvatarImg} />
                  </div>
                  {/* Floating Avatar 2 (middle orbit) */}
                  <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos2}`}>
                    <Image src="/studio-avatar-1.jpg" alt="Builder" width={36} height={36} className={styles.bentoAvatarImg} />
                  </div>
                  {/* Floating Avatar 3 (lower-left orbit) */}
                  <div className={`${styles.bentoOrbitAvatar} ${styles.orbitPos3}`}>
                    <Image src="/studio-avatar-2.jpg" alt="Founder" width={36} height={36} className={styles.bentoAvatarImg} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── DOCUSAURUS-STYLE LAYOUT (LEFT SIDEBAR + MAIN CONTENT) ── */}
        <div className={styles.docLayout}>
          {/* ── LEFT DOCUSAURUS SIDEBAR ── */}
          <aside className={styles.docSidebar} aria-label="Launch Studio Navigation">
            <div className={styles.sidebarInner}>
              <div className={styles.sidebarCategory}>
                <span className={styles.sidebarCategoryTitle}>ACT I · FOUNDATIONS</span>
                <nav className={styles.sidebarNav}>
                  <a
                    href="#problem"
                    className={`${styles.sidebarLink} ${activeSection === 'problem' ? styles.sidebarLinkActive : ''}`}
                  >
                    Problem &amp; Stats
                  </a>
                  <a
                    href="#pillars"
                    className={`${styles.sidebarLink} ${activeSection === 'pillars' ? styles.sidebarLinkActive : ''}`}
                  >
                    What We Build
                  </a>
                </nav>
              </div>

              <div className={styles.sidebarCategory}>
                <span className={styles.sidebarCategoryTitle}>ACT II · BLUEPRINT</span>
                <nav className={styles.sidebarNav}>
                  <a
                    href="#process"
                    className={`${styles.sidebarLink} ${activeSection === 'process' ? styles.sidebarLinkActive : ''}`}
                  >
                    Process &amp; Timeline
                  </a>
                  <a
                    href="#stack"
                    className={`${styles.sidebarLink} ${activeSection === 'stack' ? styles.sidebarLinkActive : ''}`}
                  >
                    Tech Stack
                  </a>
                  <a
                    href="#teardowns"
                    className={`${styles.sidebarLink} ${activeSection === 'teardowns' ? styles.sidebarLinkActive : ''}`}
                  >
                    Case Studies
                  </a>
                </nav>
              </div>

              <div className={styles.sidebarCategory}>
                <span className={styles.sidebarCategoryTitle}>ACT III · EVALUATION</span>
                <nav className={styles.sidebarNav}>
                  <a
                    href="#audience"
                    className={`${styles.sidebarLink} ${activeSection === 'audience' ? styles.sidebarLinkActive : ''}`}
                  >
                    Who It&rsquo;s For
                  </a>
                  <a
                    href="#estimator"
                    className={`${styles.sidebarLink} ${activeSection === 'estimator' ? styles.sidebarLinkActive : ''}`}
                  >
                    Scope Estimator
                  </a>
                </nav>
              </div>

              <div className={styles.sidebarCategory}>
                <span className={styles.sidebarCategoryTitle}>ACT IV · COMMERCIALS</span>
                <nav className={styles.sidebarNav}>
                  <a
                    href="#engagement-models"
                    className={`${styles.sidebarLink} ${activeSection === 'engagement-models' ? styles.sidebarLinkActive : ''}`}
                  >
                    Engagement Tiers
                  </a>
                  <a
                    href="#faqs"
                    className={`${styles.sidebarLink} ${activeSection === 'faqs' ? styles.sidebarLinkActive : ''}`}
                  >
                    FAQs
                  </a>
                </nav>
              </div>

              <div className={styles.sidebarActionBox}>
                <button
                  type="button"
                  onClick={() => handleOpenModal(['web-presence', 'mvp-build', 'gtm-research', 'launch-execution'], '60_90_days')}
                  className={styles.sidebarActionBtn}
                >
                  Book Studio Call →
                </button>
              </div>
            </div>
          </aside>

          {/* ── MAIN CONTENT AREA ── */}
          <main className={styles.docMain}>
            {/* ── ACT I : 2. THE PROBLEM & STAT STRIP ── */}
            <div className={styles.sectionHead} id="problem">
            <h2 className={styles.sectionTitle}>Most Founders Don&rsquo;t Fail Because the Idea Is Bad</h2>
            <div className={styles.prose}>
              <p>
                They fail because the product never reached the right market, in the right form, at the right time. Building alone takes 18 months and a technical co-founder you do not have. Hiring an agency gives you a website but no commercial strategy. Doing your own GTM research produces a document nobody acts on.
              </p>
              <div className={styles.pullQuote}>
                <p>The founders who win are the ones who build and launch simultaneously with teams who have executed in their target market.</p>
              </div>
              <p>
                Launch Studio is Strata&rsquo;s answer to the pre-product gap. We sit with you from idea to first customer: engineering the product, researching the market, and running the launch as a single, connected engagement with Africa-first operational intelligence built in.
              </p>
            </div>

            {/* Stat Strip */}
            <div className={styles.statStrip} style={{ marginTop: 40 }}>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>80%</div>
                <div className={styles.statStripLabel}>of African startups cite poor GTM as primary failure reason</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>6–18mo</div>
                <div className={styles.statStripLabel}>average time-to-market without a dedicated build team</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>3x</div>
                <div className={styles.statStripLabel}>faster market entry with embedded product + GTM execution</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>Day 1</div>
                <div className={styles.statStripLabel}>AEO &amp; SEO baked into every deliverable from the start</div>
              </div>
            </div>
          </div>

          {/* ── ACT I : 3. SERVICE PILLARS ── */}
          <div className={styles.sectionHead} id="pillars">
            <h2 className={styles.sectionTitle}>What We Build With You</h2>
            <p className={styles.sectionDesc}>
              Four service pillars. Each addresses a distinct stage of the founder journey. Engage one or all four: they are designed to connect.
            </p>
            <div className={styles.pillarList}>
              {pillars.map((pillar) => (
                <Link
                  key={pillar.num}
                  href={pillar.href}
                  className={styles.pillarItem}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className={styles.pillarNum}>{pillar.num}</div>
                  <div className={styles.pillarBody}>
                    <div className={styles.pillarTitle}>
                      {pillar.title}
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: 'var(--text-muted)',
                        marginLeft: 'auto',
                        fontWeight: 400,
                        letterSpacing: '0.05em',
                      }}>
                        {pillar.timeline}
                      </span>
                    </div>
                    <p className={styles.pillarHook}>{pillar.hook}</p>
                    <div className={styles.pillarDesc}>{pillar.summary}</div>
                    <span className={styles.pillarArrow}>Full methodology →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ── ACT II : 4. PROCESS TIMELINE & BLUEPRINT DIAGRAM ── */}
          <div className={styles.sectionHead} id="process">
            <h2 className={styles.sectionTitle}>From Idea to First Customer</h2>
            <p className={styles.sectionDesc}>
              A structured 10–16 week engagement that runs product engineering and GTM research in parallel: launch with a product and verified customer demand simultaneously.
            </p>

            {/* Bespoke Parallel-Track Blueprint Diagram */}
            <StudioArchitectureDiagram />

            <div className={styles.phasedTimelineGrid}>
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>01</span>
                  <span className={styles.phasedBadge}>WEEK 1</span>
                </div>
                <h4>Discovery & Scope</h4>
                <p>We map your idea, define the core value loop, align on the target market, and scope the exact build and research deliverables before a single line of code is written.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Idea Brief</span>
                  <span className={styles.deliverablePill}>Scope Document</span>
                  <span className={styles.deliverablePill}>Stack Decision</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Full alignment before build starts</div>
              </div>

              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>02</span>
                  <span className={styles.phasedBadge}>WEEKS 2–8</span>
                </div>
                <h4>Build Phase</h4>
                <p>Website and MVP developed in parallel. Weekly check-ins keep you in the loop at every stage. GTM research runs simultaneously so market insights inform product decisions in real time.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Live Website</span>
                  <span className={styles.deliverablePill}>MVP Build</span>
                  <span className={styles.deliverablePill}>GTM Research</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Working product + market dossier</div>
              </div>

              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>03</span>
                  <span className={styles.phasedBadge}>WEEKS 9–16</span>
                </div>
                <h4>Launch Execution</h4>
                <p>Waitlist, outbound sequences, founder brand content, and partnership entry executed systematically. We track your first 100 customers from first outreach to signed or activated user.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Acquisition System</span>
                  <span className={styles.deliverablePill}>First 100 Users</span>
                  <span className={styles.deliverablePill}>Channel Validation</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Live product with validated acquisition channel</div>
              </div>

              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>04</span>
                  <span className={styles.phasedBadge}>ONGOING</span>
                </div>
                <h4>Handoff & Continuum</h4>
                <p>Full IP transfer with documentation. Founders with early pipeline data transition into the GTM Engineering practice. The same team continues building your commercial revenue system.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Full IP Transfer</span>
                  <span className={styles.deliverablePill}>Documentation</span>
                  <span className={styles.deliverablePill}>GTM Continuum</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Total ownership + optional scale path</div>
              </div>
            </div>
          </div>

          {/* ── ACT II : 5. TECH STACK ── */}
          <div className={styles.sectionHead} id="stack">
            <h2 className={styles.sectionTitle}>The Stack We Build On</h2>
            <p className={styles.sectionDesc}>
              A production engineering stack covering web apps, native mobile, fintech integrations, and onchain infrastructure.
            </p>
            <div className={styles.techGrid}>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Web Applications</div>
                <div className={styles.techItems}>
                  {['Next.js', 'React', 'Webflow', 'TypeScript', 'Node.js'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Mobile (iOS &amp; Android)</div>
                <div className={styles.techItems}>
                  {['Flutter', 'React Native', 'Swift', 'Kotlin', 'Expo'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Backend & Data</div>
                <div className={styles.techItems}>
                  {['Supabase', 'Firebase', 'PostgreSQL', 'Redis', 'Prisma'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Fintech & Payments</div>
                <div className={styles.techItems}>
                  {['Paystack', 'Flutterwave', 'Stripe', 'Open Banking APIs', 'NIBSS'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>Web3 & On-Chain</div>
                <div className={styles.techItems}>
                  {['Solidity', 'ethers.js', 'Hardhat', 'Base L2', 'IPFS'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.techCell}>
                <div className={styles.techCellLabel}>AI & Intelligence</div>
                <div className={styles.techItems}>
                  {['OpenAI API', 'Gemini API', 'LangChain', 'Pinecone', 'RAG Pipelines'].map(t => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── ACT II : 6. ARCHITECTURAL TEARDOWNS & REFERENCE BUILDS (PROMOTED BEFORE COMMERCIALS) ── */}
          <div className={styles.sectionHead} id="teardowns">
            <h2 className={styles.sectionTitle}>Architectural Teardowns &amp; Reference Builds</h2>
            <p className={styles.sectionDesc}>
              Explore technical reference blueprints for fintech rails, enterprise AI systems, and Base L2 protocols. Timelines for these archetypes are scoped per brief and are often longer than a standard web MVP.
            </p>

            <div className={styles.teardownGrid}>
              <Link href="/services/launch-studio/archetypes/fintech-cross-border" className={styles.teardownCard}>
                <div>
                  <div className={styles.teardownTag}>FINTECH · RAILS &amp; LEDGER</div>
                  <div className={styles.teardownCardTitle}>African Settlement &amp; Double-Entry Ledger Engine</div>
                  <div className={styles.teardownCardDesc}>
                    NIBSS virtual accounts, Tier-3 automated KYC, double-entry ledger with zero balance variance, and $2.4M initial transaction flow.
                  </div>
                </div>
                <div>
                  <div className={styles.teardownMetrics}>
                    <span className={styles.teardownMetricLabel}>Delivery Window</span>
                    <span className={styles.teardownMetricVal}>90 Days</span>
                  </div>
                  <div className={styles.teardownLinkText}>Read Technical Blueprint →</div>
                </div>
              </Link>

              <Link href="/services/launch-studio/archetypes/enterprise-ai-rag" className={styles.teardownCard}>
                <div>
                  <div className={styles.teardownTag}>AI SYSTEMS · PGVECTOR RAG</div>
                  <div className={styles.teardownCardTitle}>Zero-Hallucination Enterprise Knowledge RAG Engine</div>
                  <div className={styles.teardownCardDesc}>
                    Hierarchical AST document parser, pgvector hybrid search, adversarial verification loop, and 14 signed enterprise legal pilots.
                  </div>
                </div>
                <div>
                  <div className={styles.teardownMetrics}>
                    <span className={styles.teardownMetricLabel}>Delivery Window</span>
                    <span className={styles.teardownMetricVal}>90 Days</span>
                  </div>
                  <div className={styles.teardownLinkText}>Read Technical Blueprint →</div>
                </div>
              </Link>

              <Link href="/services/launch-studio/archetypes/rwa-tokenization" className={styles.teardownCard}>
                <div>
                  <div className={styles.teardownTag}>WEB3 · BASE L2 PROTOCOL</div>
                  <div className={styles.teardownCardTitle}>Institutional RWA Tokenization Protocol on Base L2</div>
                  <div className={styles.teardownCardDesc}>
                    ERC-3643 permissioned smart contracts, Chainlink Proof-of-Reserve oracles, ERC-4337 investor portal, and $5.8M syndication close.
                  </div>
                </div>
                <div>
                  <div className={styles.teardownMetrics}>
                    <span className={styles.teardownMetricLabel}>Delivery Window</span>
                    <span className={styles.teardownMetricVal}>90 Days</span>
                  </div>
                  <div className={styles.teardownLinkText}>Read Technical Blueprint →</div>
                </div>
              </Link>
            </div>
          </div>

          {/* ── ACT III : 7. WHO THIS IS FOR (QUALIFICATION BEFORE SCOPING) ── */}
          <div className={styles.sectionHead} id="audience">
            <h2 className={styles.sectionTitle}>Who Launch Studio Is Built For</h2>
            <p className={styles.sectionDesc}>
              We build for founders ready to execute with clinical discipline.
            </p>
            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>WE BUILD FOR</div>
                <ul>
                  <li>Non-technical founders with a validated idea who need the product built without hiring a team</li>
                  <li>Serial entrepreneurs who need a defined build sprint and a full handoff, without a long-term retainer</li>
                  <li>Corporate founders leaving a job who want to de-risk launch before going full time</li>
                  <li>Deep-tech or research founders who need their IP wrapped in a commercial product</li>
                  <li>International founders entering the African market needing local GTM intelligence</li>
                  <li>Funded startups that lost a technical co-founder and need MVP rescue + relaunch</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>NOT FOR</div>
                <ul>
                  <li>Teams in the pre-ideation stage with no concept or domain defined yet</li>
                  <li>Companies looking only for ongoing social media management or campaign execution</li>
                  <li>Founders unwilling to be involved in weekly check-ins and decision-making during the build</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ── ACT III : 8. INTERACTIVE BUILD & SPRINT ESTIMATOR (DIRECTLY ABOVE TIERS) ── */}
          <div id="estimator">
            <p className={styles.sectionDesc} style={{ maxWidth: 840, margin: '0 auto 24px', textAlign: 'center' }}>
              The calculator below estimates calendar time from the architecture you select. A Full Studio Engagement is typically 10 to 16 weeks. Multi-rail fintech, enterprise AI, and hybrid builds can extend to 18 to 21 weeks or more. The estimate is not a guaranteed delivery date.
            </p>
            <StudioEstimator />
          </div>

          {/* ── ACT IV : 9. ENGAGEMENT MODELS & TIERS ── */}
          <div className={styles.sectionHead} id="engagement-models">
            <h2 className={styles.sectionTitle}>Engagement Models</h2>
            <p className={styles.sectionDesc}>
              Four tiers designed around your current stage. All pricing is scoped per project: submit your brief to receive a tailored proposal.
            </p>

            <div className={styles.qualificationBlock}>
              <div className={styles.qualificationGrid}>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Pricing Model</div>
                  <div className={styles.qualValue}>Contact for pricing (scoped per engagement)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Target Stage</div>
                  <div className={styles.qualValue}>Idea-stage to pre-launch founders</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Geography</div>
                  <div className={styles.qualValue}>Africa-first · Global capability</div>
                </div>
              </div>
            </div>

            <div className={styles.engagementGrid}>
              {/* Tier 1 */}
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 1</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>2–4 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Web Presence Sprint</div>
                <div className={styles.engagementCardDesc}>
                  Business website only. Built for credibility and conversion while you finish building the product. AEO-structured and SEO-ready from day one.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders who need to look market-ready immediately while the product is still in development.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Production Website</span>
                  <span className={styles.deliverablePill}>Conversion Copy</span>
                  <span className={styles.deliverablePill}>SEO + AEO Foundation</span>
                </div>
                <button
                  onClick={() => handleOpenModal(['web-presence'], '30_days')}
                  className={styles.phasedLink}
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
                >
                  Contact us about Tier 1 →
                </button>
              </div>

              {/* Tier 2 */}
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 2</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>4–6 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Launch Package</div>
                <div className={styles.engagementCardDesc}>
                  Website plus a complete GTM Research Dossier and 90-day Africa-first acquisition roadmap. The full intelligence layer without the build.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders with a near-ready product who want to launch intelligently with a market strategy in hand.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Website</span>
                  <span className={styles.deliverablePill}>ICP Definition</span>
                  <span className={styles.deliverablePill}>GTM Dossier</span>
                  <span className={styles.deliverablePill}>90-Day Roadmap</span>
                </div>
                <button
                  onClick={() => handleOpenModal(['web-presence', 'gtm-research'], '60_90_days')}
                  className={styles.phasedLink}
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
                >
                  Contact us about Tier 2 →
                </button>
              </div>

              {/* Tier 3: Featured */}
              <div className={`${styles.engagementCard} ${styles.engagementCardFeatured}`}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 3 : COMPLETE STUDIO</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>10–16 WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>Full Studio Engagement</div>
                <div className={styles.engagementCardDesc}>
                  The complete founding-team model. Website, MVP (web, mobile, fintech, or Web3), GTM research, and first-100-customers launch execution in one connected engagement. We build it, launch it, and hand it off.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Idea-stage or early-build founders who want Strata as their founding team: one engagement from concept to first paying customer.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Website</span>
                  <span className={styles.deliverablePill}>Full MVP</span>
                  <span className={styles.deliverablePill}>GTM Research</span>
                  <span className={styles.deliverablePill}>Launch Execution</span>
                  <span className={styles.deliverablePill}>IP Transfer</span>
                  <span className={styles.deliverablePill}>Full Documentation</span>
                </div>
                <button
                  onClick={() => handleOpenModal(['web-presence', 'mvp-build', 'gtm-research', 'launch-execution'], '60_90_days')}
                  className={styles.phasedLink}
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
                >
                  Contact us about Full Studio →
                </button>
              </div>

              {/* Tier 4 */}
              <div className={styles.engagementCard}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>TIER 4</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>ONGOING</span>
                </div>
                <div className={styles.engagementCardTitle}>Studio → GTM Continuum</div>
                <div className={styles.engagementCardDesc}>
                  Graduates from Full Studio with early pipeline data transition into Strata&rsquo;s GTM Engineering practice at priority access: the same team continues building your commercial revenue system.
                </div>
                <div className={styles.bestForBox}>
                  <strong>Best for:</strong> Founders who complete Launch Studio and want Strata to continue scaling their validated acquisition system.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>GTM Engineering Access</span>
                  <span className={styles.deliverablePill}>Revenue Architecture</span>
                  <span className={styles.deliverablePill}>RevOps Build</span>
                </div>
                <button
                  onClick={() => handleOpenModal(['gtm-research', 'launch-execution'], '90_120_plus')}
                  className={styles.phasedLink}
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
                >
                  Contact us about the Continuum →
                </button>
              </div>
            </div>
          </div>

          {/* ── ACT IV : 10. FAQ ── */}
          <div className={styles.sectionHead} id="faqs">
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqAccordion}>
              {faqs.map((faq, index) => (
                <details key={index} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    {faq.q}
                    <span className={styles.faqIcon}>+</span>
                  </summary>
                  <div className={styles.faqAnswer}>
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <Link href="/faq" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', textDecoration: 'none' }}>
                View All Platform &amp; Practice FAQs in Knowledge Base →
              </Link>
            </div>
          </div>
        </main>
      </div>

        {/* ── ACT IV : 11. FINAL CTA (FLOATING GLOBE TEMPLATE — NO PILLS) ── */}
        <FloatingGlobeCta
          title="Your Idea Is Ready. Your Market Is Waiting."
          description="Send us your technical concept. We map the Africa-first entry path, engineer the MVP, and validate initial buyer demand in a single connected sprint."
          primaryText="Book a Studio Call →"
          onPrimaryClick={() => handleOpenModal(['web-presence', 'mvp-build', 'gtm-research', 'launch-execution'], '60_90_days')}
          secondaryText="Have an Active Product? GTM Engineering →"
          secondaryHref="/services/gtm-engineering"
        />
      </div>
    </>
  )
}
