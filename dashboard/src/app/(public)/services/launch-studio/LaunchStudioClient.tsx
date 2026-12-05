'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './studio.module.css'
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

  return (
    <>
      <div className={styles.page}>
        {/* ── ACT I : 1. HERO (TEMPLATE SHOWCASE BENTO) ── */}
        <section className={styles.templateHeroWrapper} id="hero" aria-label="Launch Studio Hero">
          <div className={styles.templateHeroContainer}>
            {/* Header Content */}
            <div className={styles.templateHeader}>
              <h1 className={styles.templateTitle}>
                Launch Package for<br />Pre-Product Founders
              </h1>
              <div className={styles.templateSubtitle}>
                <p>
                  Bespoke website, market intelligence dossier, and a ninety-day Africa-first acquisition roadmap in four to six weeks, for a fixed fee from $7,500 (Recommended price, to be costed before publication) at zero percent equity.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0 0', display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'center' }}>
                  <li>&bull; Four to six weeks delivery: bespoke website, commercial copywriting, AEO structured data graph, CMS integration, and 100 percent code and domain ownership handoff.</li>
                  <li>&bull; Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed.</li>
                </ul>
              </div>
              <div className={styles.templateCtaRow}>
                <Link
                  href="/#diagnostic-form"
                  className={styles.templatePillBtn}
                  id="cta-hero-studio"
                >
                  <span>Book Your 24-Hour GTM Teardown</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>

            {/* Bento Grid */}
            <div className={styles.templateBentoGrid}>
              {/* Card 1: Top-Left (Website & AEO Graph) */}
              <div className={styles.bentoCardTopLeft}>
                <div className={styles.bentoIconRow}>
                  {/* Next.js Icon Badge */}
                  <div className={styles.bentoIconBadge} title="Next.js Website">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" fill="#000000" />
                      <path d="M7.5 16.5V7.5H9.5L15.5 15.5V7.5H17.5V16.5H15.5L9.5 8.5V16.5H7.5Z" fill="#FFFFFF" />
                    </svg>
                  </div>
                  {/* AEO Schema Graph Icon Badge */}
                  <div className={styles.bentoIconBadge} title="AEO Structured Data Graph">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#02569B" />
                      <circle cx="8" cy="8" r="2.2" fill="#54C5F8" />
                      <circle cx="16" cy="8" r="2.2" fill="#54C5F8" />
                      <circle cx="12" cy="16.5" r="2.2" fill="#FFFFFF" />
                      <path d="M9.5 9.8L11.2 14.5M14.5 9.8L12.8 14.5" stroke="#54C5F8" strokeWidth="1.6" />
                    </svg>
                  </div>
                  {/* CMS Integration Icon Badge */}
                  <div className={styles.bentoIconBadge} title="CMS Integration & Full Ownership">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect width="24" height="24" rx="6" fill="#00C3F7" />
                      <path d="M6 8H18M6 12H18M6 16H13" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <h3 className={styles.bentoCardTitle}>Bespoke Website &amp; AEO</h3>
                <p className={styles.bentoCardDesc}>
                  Bespoke website, commercial copywriting, AEO structured data graph, CMS integration, and 100% code and domain ownership handoff.
                </p>
              </div>

              {/* Card 2: Bottom-Left (4 to 6 Weeks Metric) */}
              <div className={styles.bentoCardBottomLeft}>
                <div className={styles.bentoBigNum}>4 to 6 Wks</div>
                <p className={styles.bentoCardDesc}>
                  Fixed fee from $7,500 (Recommended price, to be costed before publication) at zero percent equity.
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
                  Up to 83% of startups fail before reaching market validation. Start with structure on Day 1.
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

              {/* Card 6: Bottom Right (Wide Card with Radar Orbit Visual) */}
              <div className={styles.bentoWideCard}>
                <div className={styles.bentoWideText}>
                  <h3 className={styles.bentoWideTitle}>
                    Market Dossier &amp;<br />90-Day Africa-First<br />Roadmap
                  </h3>
                </div>
                {/* Radar Orbit Visual (No multi-person avatars) */}
                <div className={styles.bentoRadarWrapper} aria-hidden="true">
                  <svg className={styles.bentoRadarArcs} viewBox="0 0 240 180" fill="none">
                    <circle cx="230" cy="170" r="60" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.3" />
                    <circle cx="230" cy="170" r="110" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.25" />
                    <circle cx="230" cy="170" r="160" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.2" />
                    <circle cx="230" cy="170" r="210" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.15" />
                  </svg>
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
                    What Is Delivered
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
                    Architectural Teardowns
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
                <span className={styles.sidebarCategoryTitle}>ACT IV · LAUNCH PACKAGE</span>
                <nav className={styles.sidebarNav}>
                  <a
                    href="#engagement-models"
                    className={`${styles.sidebarLink} ${activeSection === 'engagement-models' ? styles.sidebarLinkActive : ''}`}
                  >
                    Launch Package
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
                <Link
                  href="/#diagnostic-form"
                  className={styles.sidebarActionBtn}
                  style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                >
                  24-Hour GTM Teardown →
                </Link>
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
                <p>The founders who win are the ones who build their market presence and launch strategy simultaneously with an operator who has executed in their target market.</p>
              </div>
              <p>
                Launch Studio is Strata&rsquo;s single Launch Package for pre-product founders. I work with you directly: delivering your bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and ninety-day Africa-first acquisition roadmap in four to six weeks for a fixed fee from $7,500 (Recommended price, to be costed before publication) at zero percent equity.
              </p>
            </div>

            {/* Stat Strip */}
            <div className={styles.statStrip} style={{ marginTop: 40 }}>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>80%</div>
                <div className={styles.statStripLabel}>of African startups cite poor GTM as primary failure reason</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>4 to 6 Wks</div>
                <div className={styles.statStripLabel}>fixed delivery window for website, dossier, and 90-day roadmap</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>0%</div>
                <div className={styles.statStripLabel}>equity taken, against accelerators taking 7 to 15 percent at pre-seed</div>
              </div>
              <div className={styles.statStripCell}>
                <div className={styles.statStripNum}>100%</div>
                <div className={styles.statStripLabel}>code and domain ownership handoff with AEO structured data graph</div>
              </div>
            </div>
          </div>

          {/* ── ACT I : 3. SERVICE PILLARS ── */}
          <div className={styles.sectionHead} id="pillars">
            <h2 className={styles.sectionTitle}>What Is Delivered</h2>
            <p className={styles.sectionDesc}>
              One unified Launch Package for pre-product founders: bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and ninety-day Africa-first acquisition roadmap.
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
              The Launch Package runs over four to six weeks, pairing your bespoke website build and AEO structured data graph with a market intelligence dossier and ninety-day Africa-first acquisition roadmap.
            </p>

            {/* Bespoke Parallel-Track Blueprint Diagram */}
            <StudioArchitectureDiagram />

            <div className={styles.phasedTimelineGrid}>
              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>01</span>
                  <span className={styles.phasedBadge}>WEEK 1</span>
                </div>
                <h4>Market Intelligence Dossier &amp; Positioning</h4>
                <p>I map your concept, buyer positioning, and target market before build work begins, grounding the website and commercial copywriting in your Market Intelligence Dossier.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Market Dossier</span>
                  <span className={styles.deliverablePill}>Positioning Brief</span>
                  <span className={styles.deliverablePill}>Site Architecture</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Full alignment before build starts</div>
              </div>

              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>02</span>
                  <span className={styles.phasedBadge}>WEEKS 2 to 3</span>
                </div>
                <h4>Website, Copywriting &amp; AEO Graph</h4>
                <p>Bespoke website, commercial copywriting, and AEO structured data graph built in parallel with weekly check-ins so market intelligence shapes every page.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Bespoke Website</span>
                  <span className={styles.deliverablePill}>Commercial Copy</span>
                  <span className={styles.deliverablePill}>AEO Structured Data Graph</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Bespoke website + AEO structured data graph</div>
              </div>

              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>03</span>
                  <span className={styles.phasedBadge}>WEEKS 4 to 6</span>
                </div>
                <h4>CMS Integration &amp; 90-Day Roadmap</h4>
                <p>Headless CMS integration, launch verification, and your ninety-day Africa-first acquisition roadmap covering outbound, founder distribution, and partner entry.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>CMS Integration</span>
                  <span className={styles.deliverablePill}>90-Day Acquisition Roadmap</span>
                  <span className={styles.deliverablePill}>100% Ownership Handoff</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Live website + 90-day acquisition roadmap</div>
              </div>

              <div className={styles.phasedCard}>
                <div className={styles.phasedCardHeader}>
                  <span className={styles.phasedNumber}>04</span>
                  <span className={styles.phasedBadge}>POST-MVP PATH</span>
                </div>
                <h4>Handoff &amp; GTM Path</h4>
                <p>100 percent code and domain ownership handoff at zero percent equity. The Launch Package includes the AEO structured data graph on the website, not the managed engine; any Launch client wanting the managed AEO engine takes the 24-Hour GTM Teardown again once they have a validated MVP, then the Diagnostic Audit ($3,000), then the GTM Build.</p>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>100% Code &amp; Domain</span>
                  <span className={styles.deliverablePill}>0% Equity</span>
                  <span className={styles.deliverablePill}>GTM Path After MVP</span>
                </div>
                <div className={styles.phasedMeta}>Outcome: Complete ownership + post-MVP scale path</div>
              </div>
            </div>
          </div>

          {/* ── ACT II : 5. TECH STACK ── */}
          <div className={styles.sectionHead} id="stack">
            <h2 className={styles.sectionTitle}>The Stack Supported</h2>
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
                    NIBSS virtual accounts, Tier-3 automated KYC, double-entry ledger with zero balance variance, and auditable settlement architecture.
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
                    Hierarchical AST document parser, pgvector hybrid search, adversarial verification loop, and citation-grounded retrieval workflows.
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
                    ERC-3643 permissioned smart contracts, Chainlink Proof-of-Reserve oracles, ERC-4337 investor portal, and compliance-gated onboarding flows.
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

          {/* ── ACT III : 7. WHO THIS IS FOR (FEEDER BRANCH QUALIFICATION) ── */}
          <div className={styles.sectionHead} id="audience">
            <h2 className={styles.sectionTitle}>Who the Launch Package Is Built For</h2>
            <p className={styles.sectionDesc}>
              The Launch Package is a feeder branch for pre-product founders, not a second primary customer. Strata&rsquo;s primary focus is Seed to Series B B2B SaaS, fintech and payments, or AI companies with a validated MVP; pre-product founders start here before entering GTM Engineering once their MVP is validated. Geography is not a filter: Strata works across Africa, Europe, the UK, and North America.
            </p>
            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>WHO IT IS FOR (PRE-PRODUCT FEEDER)</div>
                <ul>
                  <li>Non-technical pre-product founders with a validated concept in B2B SaaS, fintech and payments, or AI</li>
                  <li>Pre-product founders preparing for launch with a defined four-to-six-week build sprint and 100 percent code and domain handoff at zero percent equity</li>
                  <li>Technical or corporate founders leaving a role to launch a new B2B product before going full time</li>
                  <li>Deep-tech or research founders wrapping validated IP in a bespoke website, AEO structured data graph, and ninety-day acquisition roadmap</li>
                  <li>Pre-product founders across Africa, Europe, the UK, and North America preparing an Africa-first or cross-border launch</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>NOT FOR</div>
                <ul>
                  <li>Companies with a validated MVP at Seed to Series B (route through the 24-Hour GTM Teardown into GTM Engineering instead)</li>
                  <li>Funded enterprises entering new jurisdictions, Series C+ companies, or companies outside B2B SaaS, fintech and payments, and AI</li>
                  <li>Teams looking only for one-off campaign execution or standalone AEO software</li>
                  <li>Founders unwilling to make weekly product and commercial decisions during the sprint</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ── ACT III : 8. INTERACTIVE BUILD & SPRINT ESTIMATOR (DIRECTLY ABOVE LAUNCH PACKAGE) ── */}
          <div id="estimator">
            <p className={styles.sectionDesc} style={{ maxWidth: 840, margin: '0 auto 24px', textAlign: 'center' }}>
              The calculator below models your Launch Package timeline across target market focus, included deliverables, and founder readiness. The canonical Launch Package is delivered in four to six weeks for a fixed fee from $7,500 (Recommended price, to be costed before publication) at zero percent equity.
            </p>
            <StudioEstimator />
          </div>

          {/* ── ACT IV : 9. LAUNCH PACKAGE ── */}
          <div className={styles.sectionHead} id="engagement-models">
            <h2 className={styles.sectionTitle}>Launch Package</h2>
            <p className={styles.sectionDesc}>
              One unified offer for pre-product founders. All website deliverables are merged directly into the Launch Package at zero percent equity.
            </p>

            <div className={styles.qualificationBlock}>
              <div className={styles.qualificationGrid}>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Recommended Fixed Fee</div>
                  <div className={styles.qualValue}>from $7,500 (Recommended price, to be costed before publication)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Duration &amp; Equity</div>
                  <div className={styles.qualValue}>Four to six weeks · 0% equity (vs 7 to 15% accelerators)</div>
                </div>
                <div className={styles.qualItem}>
                  <div className={styles.qualLabel}>Geography</div>
                  <div className={styles.qualValue}>Africa, Europe, the UK &amp; North America</div>
                </div>
              </div>
            </div>

            <div className={styles.engagementGrid} style={{ gridTemplateColumns: '1fr' }}>
              <div className={`${styles.engagementCard} ${styles.engagementCardFeatured}`}>
                <div className={styles.engagementCardHeader}>
                  <span className={styles.engagementBadge}>LAUNCH PACKAGE · PRE-PRODUCT FOUNDERS</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>FOUR TO SIX WEEKS</span>
                </div>
                <div className={styles.engagementCardTitle}>
                  Launch Package: from $7,500 (Recommended price, to be costed before publication)
                </div>
                <div className={styles.engagementCardDesc}>
                  For pre-product founders. Bespoke website plus market intelligence dossier plus a ninety-day Africa-first acquisition roadmap. Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed. Includes bespoke website, commercial copywriting, AEO structured data graph, CMS integration, and 100 percent code and domain ownership handoff.
                </div>
                {/* [PENDING VICTORY APPROVAL] */}
                <div className={styles.bestForBox}>
                  <strong>AEO &amp; GTM Path Note:</strong> The Launch Package includes the AEO structured data graph on the website, not the managed engine. A Launch client who wants the managed engine or ongoing help takes the 24-Hour GTM Teardown again once they have a validated MVP, then the Diagnostic Audit ($3,000), then the GTM Build.
                </div>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverablePill}>Bespoke Website</span>
                  <span className={styles.deliverablePill}>Commercial Copywriting</span>
                  <span className={styles.deliverablePill}>AEO Structured Data Graph</span>
                  <span className={styles.deliverablePill}>CMS Integration</span>
                  <span className={styles.deliverablePill}>100% Code &amp; Domain Ownership</span>
                  <span className={styles.deliverablePill}>Market Intelligence Dossier</span>
                  <span className={styles.deliverablePill}>90-Day Acquisition Roadmap</span>
                </div>
                <Link
                  href="/#diagnostic-form"
                  className={styles.phasedLink}
                >
                  Start with the 24-Hour GTM Teardown →
                </Link>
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

        {/* ── ACT IV : 11. FINAL CTA (FLOATING GLOBE TEMPLATE: NO PILLS) ── */}
        <FloatingGlobeCta
          title="Every Engagement Starts With the 24-Hour GTM Teardown."
          description="Submit your public site and brief. Under Decision Table rule (a), pre-product founders with no validated MVP route directly into the Launch Package (from $7,500: Recommended price, to be costed before publication; four to six weeks; zero percent equity)."
          primaryText="Book Your 24-Hour GTM Teardown →"
          primaryHref="/#diagnostic-form"
          secondaryText="Have a Validated MVP? GTM Engineering →"
          secondaryHref="/services/gtm-engineering"
        />
      </div>
    </>
  )
}
