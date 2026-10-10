"use client";

import React, { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import styles from "./pricing.module.css";
import landingStyles from "@/app/landing.module.css";
import StudioEstimator from "@/components/StudioEstimator";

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
    a: "Agencies charge you for manual labor: strategy meetings, manual research, and weekly alignment calls. Strata replaces this overhead with an autonomous authority engine operating 24/7. The protocol ingests competitor data, builds your structural knowledge graph, generates factual content, and anchors it directly to the blockchain. No human bottlenecks. An institutional retainer for a mid-market protocol ranges from $7,500 to $15,000 monthly. Strata delivers uncontested machine-readable authority for $3,800.",
  },
  {
    q: "Why is there no free plan?",
    a: "Every autonomous action carries a direct compute expense (deep research, vector generation, and cryptographic anchoring). A free tier would force paying clients to subsidize infrastructure for non-converting users, degrading service performance. More importantly, zero-price entry psychologically devalues the authority the engine is built to establish. Strata offers structured, credit-bound trials to serious operators. We do not subsidize passive footprint.",
  },
  {
    q: "What is the difference between Growth Architect and Foundation Node pricing?",
    a: "Growth Architect ($3,800/mo) is our flagship operational blueprint: 50 active deployments, 150,000 compute credits, real-time blockchain verification, and continuous Competitor Vampire Mode. It is built for aggressive market expansion. Foundation Node ($1,500/mo) is a controlled footprint for single-domain presence: 15 deployments, 35,000 credits, and monthly batch verification. A single deployment consumes approximately 2,120 credits. This covers multi-layer research, content generation, editor review, and onchain anchoring. Foundation Node is precisely calibrated for baseline presence. Growth Architect provides the continuous crawl budget needed to dominate search algorithms.",
  },
  {
    q: "What exactly are Compute Credits and how do they work?",
    a: "Every account receives a monthly allocation calibrated to its deployment volume. A full autonomous run (research, generation, editor critique, and L2 anchoring) consumes roughly 2,120 credits. Once your allocation is exhausted, the engine pauses. You can buy additional credit packs directly from your dashboard starting at $25 for 2,500 credits. Growth Architect accounts can enable automatic top-ups. This charges the card on file when your balance falls below 10%, ensuring your autonomous pipeline remains active.",
  },
  {
    q: "What is the Competitor Vampire Mode?",
    a: "Vampire Mode is Strata's continuous competitive intelligence pipeline. Headless browsers ingest and map your competitors' entire domain architecture. This raw text is analyzed by our model cluster to identify semantic gaps, structural weaknesses, and high-intent opportunities. When a competitor publishes new content, Strata detects it, parses the strategic context, and queues a superior counter-brief for your approval.",
  },
  {
    q: "What is Blockchain Verification and why does it matter?",
    a: "Every deployment is cryptographically hashed and anchored to Base (Ethereum Layer 2). This creates an immutable, timestamped record proving authorship and existence at a specific point in time. For institutional Web3 protocols, RWA issuers, and financial infrastructure layers, this provides definitive data provenance. You establish undisputed authority before regulators, capital allocators, and search models.",
  },
  {
    q: "How does Master Architect's private cloud routing work?",
    a: "Standard tiers route LLM queries through secure public APIs. The Master Architect tier utilizes completely isolated infrastructure via AWS Bedrock or Google Cloud Vertex AI. Your data (competitor strategies, code bases, and financial projections) never touches a public endpoint. This architecture is mandatory for SOC2 compliance, RWA tokenization, and institutional privacy.",
  },
  {
    q: "What does 'Growth Architect' mean as a role?",
    a: "The tier is named after the function: you design growth at an architectural level. You are not subscribing to a tool. You are deploying an autonomous asset. A Node is a static point in a network. An Architect designs the topology of the network itself. This tier provides dynamic, continuous execution.",
  },
  {
    q: "Can I switch plans or cancel at any time?",
    a: "Yes. Monthly access can be upgraded, downgraded, or canceled at the end of your billing cycle. Annual access supports immediate upgrades with prorated calculations. There are no multi-month commitments. The Master Architect tier operates under custom SLA contracts negotiated directly with our infrastructure team.",
  },
];

const LD_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map((faq) => ({
    "@type": "Question",
    "name": faq.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.a,
    },
  })),
};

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

function GtmServicesPricingSection() {
  return (
    <section className={landingStyles.engagementSectionWrap} style={{ position: 'relative', overflow: 'hidden', padding: '60px 0 80px', marginBottom: '80px' }}>
      {/* Background Watermark */}
      <div className={landingStyles.engagementWatermark}>MODELS</div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className={landingStyles.sectionLabel} style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <div className={landingStyles.sectionLabelLine} />
            <span className={landingStyles.sectionLabelText}>GTM Services &amp; Engagements</span>
          </div>
          <h2 className="display-xl" style={{ marginBottom: '16px' }}>
            Engagement Architecture Tailored to Any Team.
          </h2>
          <p className={landingStyles.heroSub} style={{ maxWidth: '640px', margin: '0 auto' }}>
            Every engagement begins with a GTM Diagnostic. We then embed, advise, or execute based on your team&rsquo;s internal bandwidth and speed-to-market targets.
          </p>
        </div>

        <div className={landingStyles.engagementGrid}>
          {/* Card 1: Project-Based GTM */}
          <div className={landingStyles.engagementCard}>
            <div>
              <div className={landingStyles.engagementCardTop}>
                <div className={landingStyles.engagementIconBadge}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                </div>
                <div className={landingStyles.engagementModelLabel}>Fixed Scope / 8&ndash;13 Wks</div>
              </div>

              <h3 className={landingStyles.engagementCardTitle}>Project-Based GTM</h3>
              <p className={landingStyles.engagementCardDesc}>
                Diagnostic audit + architecture build for 3 core pillars. Delivered with complete technical artifacts, CRM playbooks, and team handoff.
              </p>

              <Link href="/services/gtm-engineering" className={landingStyles.engagementPillBtnWhite}>
                Book a Diagnostic &rarr;
              </Link>
            </div>

            <div className={landingStyles.engagementFeaturesWrap}>
              <div className={landingStyles.engagementFeaturesTitle}>Features</div>
              <ul className={landingStyles.engagementFeatureList}>
                {[
                  'Forensic commercial baseline audit',
                  'Quantitative ICP priority & scoring matrix',
                  'Defensible category positioning playbook',
                  'RevOps infrastructure & sales playbooks',
                  'Complete technical artifact & team handoff',
                ].map(f => (
                  <li key={f} className={landingStyles.engagementFeatureItem}>
                    <span className={landingStyles.engagementCheckIcon}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Fractional GTM Practice (Featured Middle Card) */}
          <div className={`${landingStyles.engagementCard} ${landingStyles.engagementCardFeatured}`}>
            <div>
              <div className={landingStyles.engagementCardTop}>
                <div className={landingStyles.engagementIconBadge} style={{ background: 'rgba(212,255,0,0.12)', borderColor: 'rgba(212,255,0,0.3)', color: 'var(--accent)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className={landingStyles.engagementModelLabel} style={{ color: 'var(--accent)', fontWeight: 700 }}>Ongoing / Retainer</div>
              </div>

              <h3 className={landingStyles.engagementCardTitle}>Fractional GTM Practice</h3>
              <p className={landingStyles.engagementCardDesc}>
                Embedded GTM leadership and continuous RevOps execution. We run weekly sprints, optimize pipeline velocity, and maintain your growth stack.
              </p>

              <Link href="/services/gtm-engineering" className={landingStyles.engagementPillBtnLime}>
                Get Started &rarr;
              </Link>
            </div>

            <div className={landingStyles.engagementFeaturesWrap}>
              <div className={landingStyles.engagementFeaturesTitle}>Features</div>
              <ul className={landingStyles.engagementFeatureList}>
                {[
                  'Everything in Project-Based GTM',
                  'Direct execution & weekly sprint ownership',
                  'CRM deal velocity & pipeline optimization',
                  'Outbound & partnership channel systems',
                  'Executive revenue ledger & forecast accuracy',
                ].map(f => (
                  <li key={f} className={landingStyles.engagementFeatureItem}>
                    <span className={`${landingStyles.engagementCheckIcon} ${landingStyles.engagementCheckIconLime}`}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Embedded Lead & Transfer */}
          <div className={landingStyles.engagementCard}>
            <div>
              <div className={landingStyles.engagementCardTop}>
                <div className={landingStyles.engagementIconBadge}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <polyline points="17 11 19 13 23 9" />
                  </svg>
                </div>
                <div className={landingStyles.engagementModelLabel}>Hybrid / Custom SLA</div>
              </div>

              <h3 className={landingStyles.engagementCardTitle}>Embedded Lead &amp; Transfer</h3>
              <p className={landingStyles.engagementCardDesc}>
                We build, operate, and recruit your permanent internal RevOps &amp; GTM team. Complete capability transfer upon target revenue milestones.
              </p>

              <Link href="/services/gtm-engineering/engagement-models" className={landingStyles.engagementPillBtnWhite}>
                Explore Models &rarr;
              </Link>
            </div>

            <div className={landingStyles.engagementFeaturesWrap}>
              <div className={landingStyles.engagementFeaturesTitle}>Features</div>
              <ul className={landingStyles.engagementFeatureList}>
                {[
                  'Everything in Fractional GTM Practice',
                  'Dedicated RevOps & GTM Systems Engineer',
                  'Custom telemetry integrations & API routing',
                  'Daily async standups & dedicated Slack channel',
                  'Enterprise SLA & guaranteed response time',
                ].map(f => (
                  <li key={f} className={landingStyles.engagementFeatureItem}>
                    <span className={landingStyles.engagementCheckIcon}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LaunchStudioPricingSection() {
  return (
    <section className={landingStyles.engagementSectionWrap} style={{ position: 'relative', overflow: 'hidden', padding: '60px 0 80px', marginBottom: '80px', borderBottom: '1px solid var(--border)' }}>
      {/* Background Watermark */}
      <div className={landingStyles.engagementWatermark}>STUDIO</div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className={landingStyles.sectionLabel} style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <div className={landingStyles.sectionLabelLine} />
            <span className={landingStyles.sectionLabelText} style={{ color: 'var(--accent)' }}>Launch Studio · Idea-Stage &amp; MVP Engagements</span>
          </div>
          <h2 className="display-xl" style={{ marginBottom: '16px' }}>
            Your Founding Team for the First 90 Days.
          </h2>
          <p className={landingStyles.heroSub} style={{ maxWidth: '640px', margin: '0 auto' }}>
            For pre-product and non-technical founders. We build your web presence, engineer your MVP across web, mobile, fintech &amp; Web3, and execute your Africa-first launch.
          </p>
        </div>

        <div className={landingStyles.engagementGrid}>
          {/* Studio Tier 1: Web Presence Sprint */}
          <div className={landingStyles.engagementCard}>
            <div>
              <div className={landingStyles.engagementCardTop}>
                <div className={landingStyles.engagementIconBadge}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <div className={landingStyles.engagementModelLabel}>2&ndash;4 Weeks / Scoped</div>
              </div>

              <h3 className={landingStyles.engagementCardTitle}>Web Presence Sprint</h3>
              <p className={landingStyles.engagementCardDesc}>
                Bespoke Next.js or Webflow business website. Complete commercial copywriting, AEO structured data graph, and CMS integration.
              </p>

              <a href="mailto:adugbovictory@aeostrata.com?subject=Pricing Enquiry : Web Presence Sprint" className={landingStyles.engagementPillBtnWhite}>
                Book a Sprint &rarr;
              </a>
            </div>

            <div className={landingStyles.engagementFeaturesWrap}>
              <div className={landingStyles.engagementFeaturesTitle}>Deliverables</div>
              <ul className={landingStyles.engagementFeatureList}>
                {[
                  'Production Next.js or Webflow deployment',
                  'Commercial positioning & conversion copy',
                  'Schema.org AEO & technical SEO graph',
                  'Headless CMS for non-technical team updates',
                  '100% code & domain ownership handoff',
                ].map(f => (
                  <li key={f} className={landingStyles.engagementFeatureItem}>
                    <span className={landingStyles.engagementCheckIcon}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Studio Tier 2: Full Studio Engagement (Featured) */}
          <div className={`${landingStyles.engagementCard} ${landingStyles.engagementCardFeatured}`}>
            <div>
              <div className={landingStyles.engagementCardTop}>
                <div className={landingStyles.engagementIconBadge} style={{ background: 'rgba(0, 245, 255, 0.12)', borderColor: 'rgba(0, 245, 255, 0.3)', color: 'var(--accent)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className={landingStyles.engagementModelLabel} style={{ color: 'var(--accent)', fontWeight: 700 }}>10&ndash;16 Weeks / Full Model</div>
              </div>

              <h3 className={landingStyles.engagementCardTitle}>Full Studio Engagement</h3>
              <p className={landingStyles.engagementCardDesc}>
                The complete founding-team model. Website, MVP (web/mobile/fintech/Web3), GTM research dossier, and first-100-customers launch execution.
              </p>

              <a href="mailto:adugbovictory@aeostrata.com?subject=Pricing Enquiry : Full Studio Engagement" className={landingStyles.engagementPillBtnLime} style={{ background: 'var(--accent)', color: '#0a0a0a' }}>
                Start Studio Engagement &rarr;
              </a>
            </div>

            <div className={landingStyles.engagementFeaturesWrap}>
              <div className={landingStyles.engagementFeaturesTitle}>Deliverables</div>
              <ul className={landingStyles.engagementFeatureList}>
                {[
                  'Everything in Web Presence Sprint',
                  'Full MVP Build (Web, Mobile, Fintech or Web3)',
                  'Africa-first GTM Research Dossier & ICP map',
                  'First 100 customers outbound execution',
                  'Priority bridge to Strata GTM Engineering',
                ].map(f => (
                  <li key={f} className={landingStyles.engagementFeatureItem}>
                    <span className={`${landingStyles.engagementCheckIcon}`} style={{ color: 'var(--accent)' }}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Studio Tier 3: Launch Package */}
          <div className={landingStyles.engagementCard}>
            <div>
              <div className={landingStyles.engagementCardTop}>
                <div className={landingStyles.engagementIconBadge}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <div className={landingStyles.engagementModelLabel}>4&ndash;6 Weeks / Scoped</div>
              </div>

              <h3 className={landingStyles.engagementCardTitle}>Launch &amp; GTM Package</h3>
              <p className={landingStyles.engagementCardDesc}>
                Business website plus a complete market intelligence dossier and 90-day Africa-first acquisition roadmap for near-ready products.
              </p>

              <a href="mailto:adugbovictory@aeostrata.com?subject=Pricing Enquiry : Launch Package" className={landingStyles.engagementPillBtnWhite}>
                Request Proposal &rarr;
              </a>
            </div>

            <div className={landingStyles.engagementFeaturesWrap}>
              <div className={landingStyles.engagementFeaturesTitle}>Deliverables</div>
              <ul className={landingStyles.engagementFeatureList}>
                {[
                  'Production business website deployment',
                  'Granular ICP definition & buyer persona maps',
                  'Competitor positioning matrix & pricing model',
                  '90-day multi-channel acquisition roadmap',
                  'Full strategic handoff & founder briefing',
                ].map(f => (
                  <li key={f} className={landingStyles.engagementFeatureItem}>
                    <span className={landingStyles.engagementCheckIcon}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  // Group table rows by category
  const categories = Array.from(new Set(TABLE_ROWS.map((r) => r.category)));

  return (
    <main className={styles.main}>
      <div className="container">

        {/* ── 1. LAUNCH STUDIO ENGAGEMENTS (FOR EARLY-STAGE / PRE-PRODUCT) ── */}
        <LaunchStudioPricingSection />

        {/* ── 2. GTM SERVICES ENGAGEMENT MODELS (FOR SCALING REVENUE) ── */}
        <GtmServicesPricingSection />

        {/* ── 3. AUTONOMOUS ENGINE SOFTWARE SUBSCRIPTIONS ── */}
        <div className={styles.sectionLabel} style={{ justifyContent: 'center', marginBottom: '20px' }}>
          <span className={styles.sectionLabelLine} />
          <span className={styles.sectionLabelText}>Autonomous Software Engine Access</span>
        </div>
        <h2 className={`display-lg`} style={{ textAlign: 'center', marginBottom: '12px' }}>
          Software Engine Plans &amp; Compute Credits
        </h2>
        <p className={styles.heroSub} style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px' }}>
          Autonomous market crawling, multi-model fact synthesis, and onchain verification software tiers.
        </p>

        {/* Billing toggle */}
        <div className={styles.toggle} style={{ marginBottom: '48px' }}>
          <span className={annual ? styles.toggleLabelOff : styles.toggleLabelOn}>Monthly</span>
          <button role="switch" aria-checked={annual} onClick={() => setAnnual(!annual)} className={styles.toggleBtn}>
            <span className={`${styles.toggleThumb} ${annual ? styles.toggleThumbOn : ""}`} />
          </button>
          <span className={annual ? styles.toggleLabelOn : styles.toggleLabelOff}>Annually</span>
          <span className={styles.saveBadge}>Save 20%</span>
        </div>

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

                {/* CTA above features (matching landing page order) */}
                {plan.id === "echelon" ? (
                  <a href="mailto:sales@aeostrata.com" className={`${styles.cta} ${styles.ctaGhost}`}>
                    {plan.cta}
                  </a>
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
                    <a href="mailto:sales@aeostrata.com" className={`${styles.cta} ${styles.ctaGhost} ${styles.ctaSm}`}>
                      Request Review
                    </a>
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
            Every access tier includes a monthly compute baseline. Strata routes inference through private foundation models: always utilizing the most mathematically capable model for the specific task.
            If you require deep competitor extraction or aggressive content scaling, you can add credits directly. The engine dynamically provisions resources to match your operational velocity.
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
                detail: "Adversarial critique loop (factual density check, brand alignment score, and structural rewrite).",
              },
              {
                label: "Competitor Vampire Crawl",
                cost: "3,000 credits",
                detail: "Full domain headless extraction via Firecrawl: content gap mapping, intent cluster analysis, and counter-narrative queuing.",
              },
              {
                label: "Blockchain Anchor",
                cost: "20 credits",
                detail: "SHA-256 content hash anchored to Base L2 (immutable timestamp proof of authorship and originality).",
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

        {/* ── Launch Studio Scope Estimator ── */}
        <section style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <div className={`${styles.sectionLabel} ${styles.centered}`}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Early Stage &amp; Pre-Launch</span>
          </div>
          <h2 className={`display-lg ${styles.centeredText}`} style={{ marginBottom: 12 }}>
            Building an MVP or Business Website First?
          </h2>
          <p className={`${styles.faqIntro} ${styles.centeredText} ${styles.centeredBlock}`} style={{ marginBottom: 32 }}>
            For idea-stage founders, explore our full-stack Launch Studio practice. Use our scope calculator to configure your architecture and sprint timeline.
          </p>
          <StudioEstimator />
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
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <Link href="/faq" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', textDecoration: 'none' }}>
              View All Platform &amp; Practice FAQs in Knowledge Base →
            </Link>
          </div>
        </section>

        {/* FAQ JSON-LD Schema */}
        <Script
          id="pricing-faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_FAQ) }}
        />

      </div>
    </main>
  );
}
