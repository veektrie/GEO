"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./pricing.module.css";

// ─── Plan Data ────────────────────────────────────────────────────────────────

const PLANS = [
  {
    id: "echelon",
    name: "Master Architect",
    tagline: "Total control. Unlimited scale. Full data privacy for large enterprises.",
    price: { monthly: null, annual: null },
    priceLabel: "Custom",
    billingNote: "Enterprise SLA",
    cta: "Request Custom Review",
    ctaStyle: "ghost",
    credits: "Unlimited Compute Volume",
    features: [
      "Unlimited Autonomous Deployments",
      "Private Cloud Inference (AWS Bedrock / Vertex AI)",
      "Predictive Semantic Link Graphing",
      "Global Multi-Domain Competitor Tracking",
      "Dedicated Solutions Architect",
    ],
  },
  {
    id: "authority",
    name: "Growth Architect",
    tagline: "The full AI engine for growth-focused market leaders.",
    price: { monthly: 3800, annual: 3040 },
    priceLabel: null,
    billingNote: null,
    cta: "Start Scaling Now",
    ctaStyle: "primary",
    badge: "Recommended",
    credits: "150,000 Credits / mo",
    features: [
      "50 Autonomous Deployments / mo",
      "Real-Time Blockchain Verification",
      "Autonomous Self-Healing Link Topology",
      "Continuous Competitor Vampire Mode",
      "Auto Credit Top-Up (Card on File)",
      "Priority Live Support",
    ],
  },
  {
    id: "operator",
    name: "Foundation Node",
    tagline: "Core tools for single-domain presence. A starting point.",
    price: { monthly: 1500, annual: 1200 },
    priceLabel: null,
    billingNote: null,
    cta: "Get Basic Access",
    ctaStyle: "ghost",
    credits: "35,000 Credits / mo",
    features: [
      "15 Autonomous Deployments / mo",
      "Monthly Batch Blockchain Verification",
      "Static Link Audit (Manual Review)",
      "Manual Competitor Gap Analysis",
      "Email Support",
    ],
  },
];

// ─── Comparison Table Data ─────────────────────────────────────────────────────

type CellValue = string | boolean;

interface TableRow {
  category: string;
  label: string;
  echelon: CellValue;
  authority: CellValue;
  operator: CellValue;
  highlight?: boolean;
}

const TABLE_ROWS: TableRow[] = [
  // Pricing
  { category: "Pricing", label: "Monthly Access",        echelon: "Custom SLA",        authority: "$3,800 / mo",          operator: "$1,500 / mo",       highlight: false },
  { category: "Pricing", label: "Annual Access",         echelon: "Custom SLA",        authority: "$3,040 / mo",          operator: "$1,200 / mo",       highlight: false },
  { category: "Pricing", label: "Strata Credits / mo",   echelon: "Unlimited",         authority: "150,000 credits",      operator: "35,000 credits",    highlight: true  },
  { category: "Pricing", label: "Credits / Deployment",  echelon: "Metered",           authority: "~2,120 credits",       operator: "~2,120 credits",    highlight: false },
  { category: "Pricing", label: "Displaced Agency Cost", echelon: "$30k–$60k+ / mo",   authority: "$7,500–$15,000 / mo", operator: "$3,500–$5,000 / mo", highlight: false },
  // Deployments
  { category: "Deployments", label: "Autonomous Deployments",    echelon: "Unlimited / Metered",   authority: "50 per month",       operator: "15 per month",     highlight: true },
  { category: "Deployments", label: "Headless CMS Integration",  echelon: "Multi-Repo Sync",       authority: "Single Repo",        operator: "Manual Export",    highlight: false },
  // Competitor Intelligence
  { category: "Intelligence", label: "Competitor Vampire Mode",  echelon: "Active (Multi-Domain)", authority: "Active (Continuous)", operator: "Restricted",       highlight: true },
  { category: "Intelligence", label: "Data Ingestion Volume",    echelon: "Unlimited",             authority: "50,000 extractions",  operator: "5,000 extractions", highlight: false },
  { category: "Intelligence", label: "LLM Analysis Engine",      echelon: "Latest Gemini + Claude + Mistral", authority: "Latest Gemini + Claude + Mistral", operator: "Single Model (Gemini)", highlight: false },
  // Link Topology
  { category: "Link Topology", label: "Graph Topology Engine",   echelon: "Predictive Node Graphing", authority: "Autonomous Self-Healing", operator: "Static Manual Audit", highlight: true },
  { category: "Link Topology", label: "Domain Graph Nodes",      echelon: "Unlimited",             authority: "Up to 10,000 pages", operator: "Up to 500 pages",  highlight: false },
  // Security & Data
  { category: "Security", label: "LLM Data Routing",    echelon: "Private Cloud (AWS Bedrock / Vertex AI)", authority: "Multi-Provider API (Gemini, Mistral, Groq)", operator: "Single Provider API (Gemini)", highlight: true },
  { category: "Security", label: "Blockchain Anchoring", echelon: "Dedicated Enterprise Subnet",  authority: "Real-Time Transactional",         operator: "Batched Monthly (L2 Base)", highlight: false },
  { category: "Security", label: "GDPR Compliance",     echelon: true,                authority: false,                   operator: false,              highlight: false },
  // Support
  { category: "Support", label: "Support Level",        echelon: "Dedicated Architect",  authority: "Priority Live Support", operator: "Email Only",       highlight: false },
  { category: "Support", label: "Onboarding",           echelon: "White-Glove Setup",    authority: "Guided Setup Call",    operator: "Self-Serve Docs",  highlight: false },
];

// ─── FAQ Data ─────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: "Why is Strata better than hiring an SEO agency?",
    a: "Agencies charge you for slow, manual labor: strategy meetings, data aggregation, weekly status calls, and handwritten content briefs. Strata replaces all of that with an autonomous AI engine that runs 24/7. It ingests competitor sites, builds your knowledge graph, writes optimized content, deploys it to your CMS, and verifies it on the blockchain — without a single human bottleneck. A full-service agency retainer for a mid-market brand runs between $7,500 and $15,000 per month. Strata delivers superior output at $3,800.",
  },
  {
    q: "Why is there no free plan?",
    a: "The decision is a deliberate strategic move rooted in unit economics and brand integrity. Every action Strata performs — LLM inference, site extraction, graph mapping — carries a direct compute cost. A permanent free tier would force paying clients to subsidize infrastructure for non-converting users, degrading service quality for everyone. More importantly, a $0 entry point would psychologically undermine the very authority the engine is built to establish. Instead, Strata offers a time-bound or credit-bound trial so you can experience a full deployment before committing — without permanently subsidizing a tier that never converts.",
  },
  {
    q: "What is the difference between Growth Architect and Foundation Node pricing?",
    a: "Growth Architect ($3,800/mo) is the flagship tier: 50 deployments per month, 150,000 compute credits, real-time blockchain verification, continuous Competitor Vampire Mode, and autonomous self-healing link topology — with automated credit top-ups so the engine never stops. Foundation Node ($1,500/mo) is a controlled footprint for single-domain operators: 15 deployments, 35,000 credits, monthly batch verification, and manual audit workflows. Each full autonomous deployment consumes approximately 2,120 credits (deep research + generation + editor review + blockchain anchor). At 15 deployments, Foundation Node is precisely allocated for its use case. Growth Architect’s additional credits cover 50 deployments plus a continuous Vampire Mode crawl budget.",
  },
  {
    q: "What exactly are Compute Credits and how do they work?",
    a: "Every plan includes a monthly credit allocation calibrated exactly to its deployment count. A full autonomous deployment — deep 4-layer research, long-form article generation, adversarial editor revision, and blockchain anchoring — costs approximately 2,120 credits. Foundation Node’s 35,000 credits covers its 15 deployments with a small buffer. Growth Architect’s 150,000 credits covers 50 deployments plus a continuous Competitor Vampire Mode crawl budget. Once your monthly allocation is exhausted, the engine pauses. You can instantly purchase additional credit packs from your dashboard starting at $25 for 2,500 credits — roughly one extra deployment. Growth Architect accounts can also enable automatic top-up: the engine charges your card on file the moment the balance drops below 10% of your plan allocation, ensuring execution never stops.",
  },
  {
    q: "What is the Competitor Vampire Mode?",
    a: "Competitor Vampire Mode is Strata's autonomous competitive intelligence pipeline. The system uses a headless browser to continuously ingest and parse your competitors' entire domain infrastructure. This raw data is routed through the latest large-context models to identify semantic content gaps, structural weaknesses, and ranking opportunities. If a competitor publishes a high-value article, Strata automatically detects it, analyzes the strategic implications, and queues a superior counter-narrative for your approval.",
  },
  {
    q: "What is Blockchain Verification and why does it matter?",
    a: "Every article deployed through Strata is cryptographically hashed and anchored to an Ethereum Layer-2 network (Base). This creates an immutable, timestamped record proving that your content existed at a specific point in time, authored by your entity. For high-stakes verticals like fintech, legal, and healthcare, this provides undeniable data provenance — a critical differentiator when regulators, partners, or search engines audit your content's origin and authenticity.",
  },
  {
    q: "How does Master Architect's private cloud routing work?",
    a: "Standard tiers route LLM inference through public APIs. The Master Architect tier eliminates this by routing all AI inference through your own private, isolated infrastructure using AWS Bedrock or Google Cloud Vertex AI. Your proprietary data — competitor strategies, internal product specs, and financial projections — never touches a public API endpoint and is never used for model training. This is mandatory for GDPR-regulated enterprises, tier-one banking institutions, and any organization with strict data sovereignty requirements.",
  },
  {
    q: "What does 'Growth Architect' mean as a role?",
    a: "The Growth Architect tier is named to identify with what you actually do: you design and execute growth strategy at a systems level. You are not buying a tool — you are deploying an engine that autonomously executes your competitive playbook. The name signals an important distinction from Foundation Node: a Node is a static point in a network. An Architect designs the network itself. At the same price, the Growth Architect tier gives you active, dynamic execution — not passive infrastructure.",
  },
  {
    q: "Can I switch plans or cancel at any time?",
    a: "Yes. Monthly subscribers can upgrade, downgrade, or cancel at the end of any billing cycle. Annual subscribers can upgrade at any time with prorated adjustments. There are no long-term lock-ins for self-serve plans. The Master Architect tier operates on a custom SLA negotiated directly with our solutions team, typically on a 12-month contract with defined service level guarantees.",
  },
];

// ─── Icon Components ───────────────────────────────────────────────────────────

function CheckIcon({ accent = false }: { accent?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
      <path d="M3 8L6.5 11.5L13 4.5" stroke={accent ? "var(--accent)" : "var(--text-muted)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TableCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-label="Included">
      <path d="M3 8L6.5 11.5L13 4.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TableX() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-label="Not included">
      <path d="M3 3L11 11M11 3L3 11" stroke="var(--border-light)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <button onClick={() => setOpen(!open)} className={styles.faqBtn} aria-expanded={open}>
        <span className={styles.faqQ}>{q}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease", flexShrink: 0 }}>
          <path d="M4 6L8 10L12 6" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <p className={styles.faqA}>{a}</p>}
    </div>
  );
}

// ─── ROI Calculator ──────────────────────────────────────────────────────────

function RoiCalculator() {
  const [agencySpend, setAgencySpend] = useState(7500);

  const strataYearly = 3800 * 12;
  const agencyYearly = agencySpend * 12;
  const yearlySavings = agencyYearly - strataYearly;

  return (
    <section className={styles.roiSection}>
      <div className={`${styles.sectionLabel} ${styles.centered}`}>
        <span className={styles.sectionLabelLine} />
        <span className={styles.sectionLabelText}>Value Extraction</span>
      </div>
      <h2 className={`display-lg ${styles.centeredText}`}>Reclaim your capital.</h2>
      <p className={`${styles.roiBody} ${styles.centeredText} ${styles.centeredBlock}`}>
        Legacy agencies rely on billable human hours. Strata runs an autonomous engine 24/7.
        Slide to match your current monthly agency retainer to see what you reclaim with Strata.
      </p>

      <div className={styles.roiCard}>
        <div className={styles.roiControl}>
          <div className={styles.roiSliderHeader}>
            <span className={styles.roiSliderLabel}>Monthly Agency Retainer</span>
            <span className={styles.roiSliderVal}>${agencySpend.toLocaleString()} / mo</span>
          </div>
          <input
            type="range"
            min="2500"
            max="25000"
            step="500"
            value={agencySpend}
            onChange={(e) => setAgencySpend(Number(e.target.value))}
            className={styles.roiSlider}
          />
          <div className={styles.roiSliderTicks}>
            <span>$2.5k</span>
            <span>$7.5k</span>
            <span>$12.5k</span>
            <span>$17.5k</span>
            <span>$25k</span>
          </div>
        </div>

        <div className={styles.roiStats}>
          <div className={styles.roiStat}>
            <span className={styles.roiStatLabel}>Legacy Annual Spend</span>
            <span className={styles.roiStatVal}>${agencyYearly.toLocaleString()} / yr</span>
          </div>
          <div className={`${styles.roiStat} ${styles.roiStatHighlight}`}>
            <span className={styles.roiStatLabelHighlight}>Reclaimed Capital</span>
            <span className={styles.roiStatValHighlight}>
              {yearlySavings > 0 ? `$${yearlySavings.toLocaleString()}` : "$0"}
            </span>
            <span className={styles.roiStatSub}>saved every year with The Authority tier</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Engine Architecture ──────────────────────────────────────────────────────

function EngineArchitectureSection() {
  return (
    <section className={styles.archSection}>
      <div className={`${styles.sectionLabel} ${styles.centered}`}>
        <span className={styles.sectionLabelLine} />
        <span className={styles.sectionLabelText}>The Strata Protocol</span>
      </div>
      <h2 className={`display-lg ${styles.centeredText}`}>Autonomous workflow architecture.</h2>
      <p className={`${styles.archBody} ${styles.centeredText} ${styles.centeredBlock}`}>
        Traditional agencies rely on fragmented human communication and unpredictable timelines. 
        Strata utilizes a deterministic, multi-agent pipeline to generate and deploy verified authority at scale.
      </p>
      
      <div className={styles.archGrid}>
        {[
          { step: "01", title: "Vampire Intake", desc: "Automated extraction of competitor intent gaps and high-yield semantic clusters." },
          { step: "02", title: "Multi-Agent Synthesis", desc: "Drafting loop with adversarial critique ensuring factual density and brand alignment." },
          { step: "03", title: "Verification", desc: "Cryptographic proof of originality and algorithmic structure validation." },
          { step: "04", title: "Headless Deployment", desc: "Direct API injection into your existing Webflow, WordPress, or custom CMS." }
        ].map((item, idx) => (
          <div key={item.step} className={styles.archCard}>
            <div className={styles.archStep}>{item.step}</div>
            <h3 className={styles.archTitle}>{item.title}</h3>
            <p className={styles.archDesc}>{item.desc}</p>
            {idx < 3 && <div className={styles.archConnector} />}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Data Sovereignty ────────────────────────────────────────────────────────

function DataSovereigntySection() {
  return (
    <section className={styles.sovereigntySection}>
      <div className={`${styles.sectionLabel} ${styles.centered}`}>
        <span className={styles.sectionLabelLine} />
        <span className={styles.sectionLabelText}>Venture-Grade Infrastructure</span>
      </div>
      <h2 className={`display-lg ${styles.centeredText}`}>Absolute data sovereignty.</h2>
      <p className={`${styles.sovereigntyBody} ${styles.centeredText} ${styles.centeredBlock}`}>
        Your proprietary brand voice, competitive intelligence, and structural data are your most valuable assets. 
        Strata is engineered from the ground up for strict enterprise isolation.
      </p>

      <div className={styles.sovGrid}>
        <div className={styles.sovCard}>
          <div className={styles.sovIcon}>🛡️</div>
          <h4 className={styles.sovTitle}>Zero-Retention LLM Routing</h4>
          <p className={styles.sovDesc}>All requests routed through our private foundation model endpoints. Zero data is retained or used for model training.</p>
        </div>
        <div className={styles.sovCard}>
          <div className={styles.sovIcon}>🔒</div>
          <h4 className={styles.sovTitle}>SOC2 Type II Compliance</h4>
          <p className={styles.sovDesc}>Enterprise-grade access controls, end-to-end encryption in transit (TLS 1.3) and at rest (AES-256).</p>
        </div>
        <div className={styles.sovCard}>
          <div className={styles.sovIcon}>🏛️</div>
          <h4 className={styles.sovTitle}>Dedicated Tenant Architecture</h4>
          <p className={styles.sovDesc}>The Echelon tier provides complete database and vector store isolation, ensuring zero cross-contamination.</p>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  // Group table rows by category
  const categories = Array.from(new Set(TABLE_ROWS.map((r) => r.category)));

  return (
    <main className={styles.main}>
      <div className="container">

        {/* ── Header ── */}
        <header className={styles.header}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Protocol Access</span>
          </div>
          <h1 className={`display-xl ${styles.heroTitle}`}>
            Replace your agency.<br />Run an engine.
          </h1>
          <p className={styles.heroSub}>
            Strata autonomously maps your knowledge graph, builds your authority,
            and deploys content. Continuously. While you sleep.
          </p>

          {/* Billing toggle */}
          <div className={styles.toggle}>
            <span className={annual ? styles.toggleLabelOff : styles.toggleLabelOn}>Monthly</span>
            <button role="switch" aria-checked={annual} onClick={() => setAnnual(!annual)} className={styles.toggleBtn}>
              <span className={`${styles.toggleThumb} ${annual ? styles.toggleThumbOn : ""}`} />
            </button>
            <span className={annual ? styles.toggleLabelOn : styles.toggleLabelOff}>Annually</span>
            <span className={styles.saveBadge}>Save 20%</span>
          </div>
        </header>

        {/* ── Pricing Cards Grid ── */}
        <section className={styles.grid} aria-label="Pricing plans">
          {PLANS.map((plan) => {
            const isTarget = plan.id === "authority";
            const price = plan.price.monthly !== null
              ? (annual ? plan.price.annual! * 12 : plan.price.monthly)
              : null;

            return (
              <article key={plan.id} className={`${styles.card} ${isTarget ? styles.cardTarget : ""}`}>
                {plan.badge && <div className={styles.badge}>{plan.badge}</div>}
                <h2 className={styles.planName}>{plan.name}</h2>
                <p className={styles.planTagline}>{plan.tagline}</p>
                <div className={styles.priceRow}>
                  {price !== null ? (
                    <>
                      <span className={styles.priceCurrency}>$</span>
                      <span className={styles.priceNum}>{price.toLocaleString()}</span>
                      <span className={styles.pricePer}>{annual ? "/yr" : "/mo"}</span>
                    </>
                  ) : (
                    <span className={styles.priceCustom}>{plan.priceLabel}</span>
                  )}
                </div>
                {plan.billingNote && <p className={styles.billingNote}>{plan.billingNote}</p>}
                {price !== null && (
                  <p className={styles.billingNote}>
                    {annual ? `That's $${plan.price.annual!.toLocaleString()} / month` : "Billed monthly"}
                  </p>
                )}

                {/* Credit allocation badge */}
                <div className={styles.creditAlloc}>
                  <span className={styles.creditAllocIcon}>⚡</span>
                  <span className={styles.creditAllocText}>{plan.credits}</span>
                </div>

                {/* CTA above features — matching landing page order */}
                {plan.id === "echelon" ? (
                  <Link href="/contact" className={`${styles.cta} ${styles.ctaGhost}`}>
                    {plan.cta}
                  </Link>
                ) : (
                  <Link
                    href={`/onboarding?plan=${plan.id}&billing=${annual ? "annual" : "monthly"}`}
                    className={`${styles.cta} ${plan.ctaStyle === "primary" ? styles.ctaPrimary : styles.ctaGhost}`}
                  >
                    {plan.cta}
                  </Link>
                )}
                {isTarget && <p className={styles.ctaNote}>Cancel anytime. No hidden fees.</p>}

                <div className={styles.cardDivider} />

                <ul className={styles.featureList}>
                  {plan.features.map((f) => (
                    <li key={f} className={styles.featureItem}>
                      <span className={styles.pCheck}>&#10003;</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        <div className={styles.divider} />

        {/* ── Full Comparison Table ── */}
        <section className={styles.tableSection}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Full Comparison</span>
          </div>
          <h2 className="display-lg" style={{ marginBottom: "48px" }}>
            Every capability, side by side.
          </h2>

          <div className={styles.tableWrapper}>
            <table className={styles.table} role="table">
              <thead>
                <tr className={styles.tableHeadRow}>
                  <th className={styles.tableHeadFeature}>Capability</th>
                  <th className={styles.tableHeadPlan}>Master Architect</th>
                  <th className={`${styles.tableHeadPlan} ${styles.tableHeadTarget}`}>
                    Growth Architect
                    <span className={styles.tableHeadBadge}>Recommended</span>
                  </th>
                  <th className={styles.tableHeadPlan}>Foundation Node</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => {
                  const rows = TABLE_ROWS.filter((r) => r.category === cat);
                  return (
                    <React.Fragment key={cat}>
                      <tr className={styles.tableCatRow}>
                        <td colSpan={4} className={styles.tableCatLabel}>{cat}</td>
                      </tr>
                      {rows.map((row) => (
                        <tr key={row.label} className={`${styles.tableRow} ${row.highlight ? styles.tableRowHighlight : ""}`}>
                          <td className={styles.tableCellLabel}>{row.label}</td>
                          <td className={styles.tableCell}>
                            {typeof row.echelon === "boolean"
                              ? row.echelon ? <TableCheck /> : <TableX />
                              : <span className={styles.tableCellText}>{row.echelon}</span>}
                          </td>
                          <td className={`${styles.tableCell} ${styles.tableCellTarget}`}>
                            {typeof row.authority === "boolean"
                              ? row.authority ? <TableCheck /> : <TableX />
                              : <span className={styles.tableCellText}>{row.authority}</span>}
                          </td>
                          <td className={styles.tableCell}>
                            {typeof row.operator === "boolean"
                              ? row.operator ? <TableCheck /> : <TableX />
                              : <span className={styles.tableCellText}>{row.operator}</span>}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
                {/* CTA row */}
                <tr className={styles.tableCtaRow}>
                  <td className={styles.tableCellLabel} />
                  <td className={styles.tableCell}>
                    <Link href="/contact" className={`${styles.cta} ${styles.ctaGhost} ${styles.ctaSm}`}>
                      Request Review
                    </Link>
                  </td>
                  <td className={`${styles.tableCell} ${styles.tableCellTarget}`}>
                    <Link href={`/onboarding?plan=authority&billing=${annual ? "annual" : "monthly"}`} className={`${styles.cta} ${styles.ctaPrimary} ${styles.ctaSm}`}>
                      Start Scaling Now
                    </Link>
                  </td>
                  <td className={styles.tableCell}>
                    <Link href={`/onboarding?plan=operator&billing=${annual ? "annual" : "monthly"}`} className={`${styles.cta} ${styles.ctaGhost} ${styles.ctaSm}`}>
                      Get Basic Access
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className={styles.divider} />

        {/* ── ROI Calculator ── */}
        <RoiCalculator />

        <div className={styles.divider} />

        {/* ── Engine Architecture ── */}
        <EngineArchitectureSection />

        <div className={styles.divider} />

        {/* ── Compute Credits ── */}
        <section className={styles.creditsSection}>
          <div className={`${styles.sectionLabel} ${styles.centered}`}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Compute Credits</span>
          </div>
          <h2 className={`display-lg ${styles.centeredText}`}>You control the engine.</h2>
          <p className={`${styles.creditsBody} ${styles.centeredText}`}>
            Every plan includes a monthly baseline of compute resources. Strata routes inference through the latest foundation models from Google, Anthropic, Mistral, and Groq — always using the most capable model available for each task. 
            Need to run a deep competitor analysis or scale up content velocity? 
            Add Strata Credits instantly. The engine dynamically provisions auto-scaling instances so you never hit a bottleneck.
          </p>
          <div className={styles.creditCards}>
            {[
              {
                label: "Deep Research Pipeline",
                cost: "1,500 credits",
                detail: "4-layer crawl: site extraction, SERP expansion, registry data, founder voice synthesis via Claude + Gemini",
              },
              {
                label: "Article Generation",
                cost: "400 credits",
                detail: "Long-form ~2,000 token output with brand tone enforcement and semantic structure validation",
              },
              {
                label: "Editor Revision Pass",
                cost: "200 credits",
                detail: "Adversarial critique loop — factual density check, brand alignment score, and structural rewrite if needed",
              },
              {
                label: "Competitor Vampire Crawl",
                cost: "3,000 credits",
                detail: "Full domain headless extraction via Firecrawl — content gap mapping, intent cluster analysis, counter-narrative queue",
              },
              {
                label: "Blockchain Anchor",
                cost: "20 credits",
                detail: "SHA-256 content hash anchored to Base L2 — immutable timestamp proof of authorship and originality",
              },
              {
                label: "Full Deployment",
                cost: "~2,120 credits",
                detail: "End-to-end: research + generation + editor revision + blockchain anchor. Foundation Node covers 15∕mo. Growth Architect covers 50∕mo.",
              },
            ].map((c) => (
              <div key={c.label} className={styles.creditCard}>
                <div className={styles.creditLabel}>{c.label}</div>
                <div className={styles.creditCost}>{c.cost}</div>
                <div className={styles.creditDetail}>{c.detail}</div>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.divider} />

        {/* ── Data Sovereignty ── */}
        <DataSovereigntySection />

        <div className={styles.divider} />

        {/* ── Trust Signals ── */}
        <section className={styles.trust}>
          <p className={`label-upper ${styles.trustLabel}`}>Trusted by fast-moving teams</p>
          <div className={styles.logoStrip}>
            {["Acme Corp", "GlobalNet", "Pinnacle", "Synergy", "Apex Flow"].map((name) => (
              <span key={name} className={styles.logo}>{name}</span>
            ))}
          </div>
        </section>

        <div className={styles.divider} />

        {/* ── FAQ ── */}
        <section className={styles.faqSection}>
          <div className={`${styles.sectionLabel} ${styles.centered}`}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Common Questions</span>
          </div>
          <h2 className={`display-lg ${styles.centeredText}`} style={{ marginBottom: "8px" }}>Got questions?</h2>
          <p className={`${styles.faqIntro} ${styles.centeredText} ${styles.centeredBlock}`}>
            Everything you need to know before replacing your agency retainer.
          </p>
          <div className={styles.faqList}>
            {FAQS.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
