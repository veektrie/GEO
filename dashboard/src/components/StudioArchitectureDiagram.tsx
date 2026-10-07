'use client'

import { useState } from 'react'
import styles from './studio-architecture.module.css'

interface BlueprintNode {
  id: string
  track: 'eng' | 'gtm' | 'convergence'
  trackName: string
  phaseNumber: string
  title: string
  shortLabel: string
  timeline: string
  x: number
  y: number
  specs: string[]
  primaryArtifact: string
  securityStandard: string
  techStack: string[]
}

const BLUEPRINT_NODES: BlueprintNode[] = [
  // ── Track 1: Engineering Core ──
  {
    id: 'eng_1',
    track: 'eng',
    trackName: 'Engineering & Systems',
    phaseNumber: 'ENG-01',
    shortLabel: 'Scoping & DB Schema',
    title: 'Technical Scoping, Architecture Spikes & Database Modeling',
    timeline: 'Weeks 1–3',
    x: 140,
    y: 90,
    specs: [
      'Relational PostgreSQL schema design with strict foreign keys and index optimization',
      'Architecture spikes validating 3rd party API rate limits and webhook resilience',
      'Entity-Relationship Diagrams (ERD) and OpenAPI 3.1 specification freeze',
    ],
    primaryArtifact: 'Normalized Database DDL + OpenAPI 3.1 Schema (.sql / .json)',
    securityStandard: 'Row-Level Security (RLS) policies & encrypted session storage',
    techStack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma / Drizzle', 'Supabase'],
  },
  {
    id: 'eng_2',
    track: 'eng',
    trackName: 'Engineering & Systems',
    phaseNumber: 'ENG-02',
    shortLabel: 'Core Loop & Payment Rails',
    title: 'Core Product Loop, Mobile App & Payment Settlement Rails',
    timeline: 'Weeks 4–9',
    x: 390,
    y: 90,
    specs: [
      'Core user value loop development with optimistic UI updates and sub-200ms latency',
      'Multi-rail payment orchestration (Paystack, Flutterwave, Stripe) with webhook idempotency',
      'Cross-platform mobile compilation (Flutter / React Native) with biometrics',
    ],
    primaryArtifact: 'Production-ready Web/Mobile Monorepo + Double-Entry Ledger Engine',
    securityStandard: 'PCI-DSS compliant webhook signature verification & double-entry balancing',
    techStack: ['Flutter', 'Tailwind CSS', 'Paystack API', 'Flutterwave', 'Base L2 / Wagmi'],
  },
  {
    id: 'eng_3',
    track: 'eng',
    trackName: 'Engineering & Systems',
    phaseNumber: 'ENG-03',
    shortLabel: 'AEO & Security Hardening',
    title: 'AEO Structured Data, Security Hardening & Automated CI/CD',
    timeline: 'Weeks 10–14',
    x: 640,
    y: 90,
    specs: [
      'Complete Schema.org JSON-LD graph (Organization, Service, FAQ, SoftwareApp) for AI citations',
      'Automated GitHub Actions CI/CD with unit testing, linting, and automated Docker containerization',
      'Observability instrumentation with PostHog event telemetry and Sentry exception tracking',
    ],
    primaryArtifact: 'Complete AEO Schema Graph + Automated Deployment Pipeline',
    securityStandard: 'Automated vulnerability scanning, rate limiting & OWASP Top-10 compliance',
    techStack: ['JSON-LD', 'Vercel / AWS', 'PostHog', 'Sentry', 'GitHub Actions'],
  },

  // ── Track 2: GTM Intelligence & Pipeline ──
  {
    id: 'gtm_1',
    track: 'gtm',
    trackName: 'Market Intelligence & GTM',
    phaseNumber: 'GTM-01',
    shortLabel: 'ICP & African Market Mapping',
    title: 'Granular ICP Definition & Pan-African Market Mapping',
    timeline: 'Weeks 1–3 (Parallel)',
    x: 140,
    y: 250,
    specs: [
      'Total Addressable Market (TAM/SAM/SOM) segmentation across Nigeria, Kenya, SA, Ghana',
      'Quantitative ICP persona profiling with acute pain trigger points and budget authority',
      'Willingness-to-pay validation and competitor pricing elasticity matrix',
    ],
    primaryArtifact: 'Comprehensive GTM Market Dossier (.pdf) + ICP Priority Sheet',
    securityStandard: 'GDPR / NDPR compliant B2B data gathering protocols',
    techStack: ['Apollo.io', 'Clay.com', 'Hunter.io', 'Statista Africa', 'Google Sheets'],
  },
  {
    id: 'gtm_2',
    track: 'gtm',
    trackName: 'Market Intelligence & GTM',
    phaseNumber: 'GTM-02',
    shortLabel: 'Waitlist & Outbound Sequences',
    title: 'Interactive Waitlist Engine & Cold Outbound Sequences',
    timeline: 'Weeks 4–9 (Parallel)',
    x: 390,
    y: 250,
    specs: [
      'Custom viral waitlist with priority access mechanics and automated teaser sequences',
      'Multi-channel cold outbound cadences across verified executive email, LinkedIn, and WhatsApp',
      'Founder authority content distribution strategy establishing early domain expertise',
    ],
    primaryArtifact: 'Live Waitlist Infrastructure + 100+ Qualified Account Lead Lists',
    securityStandard: 'SPF / DKIM / DMARC domain reputation protection & anti-spam warming',
    techStack: ['Instantly.ai', 'SendGrid', 'LinkedIn Sales Nav', 'Web3Forms API', 'WhatsApp B2B'],
  },
  {
    id: 'gtm_3',
    track: 'gtm',
    trackName: 'Market Intelligence & GTM',
    phaseNumber: 'GTM-03',
    shortLabel: 'First 100 Paying Users',
    title: 'Customer Onboarding, First 100 Users & Channel Validation',
    timeline: 'Weeks 10–14 (Parallel)',
    x: 640,
    y: 250,
    specs: [
      'Live customer onboarding discovery calls converting waitlist users into paying customers',
      'Activation telemetry monitoring to track time-to-first-value (TTFV) and reduce churn',
      'Quantitative channel attribution playbook identifying your single highest-ROI acquisition channel',
    ],
    primaryArtifact: 'First 100 Paying/Active Customer Cohort + Validated Playbook',
    securityStandard: 'Customer PII isolation & secure enterprise SLA contract templates',
    techStack: ['HubSpot CRM', 'Cal.com', 'Mixpanel', 'Notion Knowledge Base'],
  },

  // ── Convergence Node ──
  {
    id: 'conv_node',
    track: 'convergence',
    trackName: 'Convergence & Scale',
    phaseNumber: 'CONV-01',
    shortLabel: '100% IP Transfer & Scale',
    title: 'Market-Ready Launch, Clean IP Transfer & GTM Engineering Continuum',
    timeline: 'Day 90+ (Milestone)',
    x: 880,
    y: 170,
    specs: [
      '100% intellectual property, GitHub repository, domain DNS, and cloud accounts transferred to founder',
      'Complete system architecture walkthrough and engineering documentation handoff',
      'Seamless optional continuum into Strata GTM Engineering practice for ongoing revenue scaling',
    ],
    primaryArtifact: 'Clean IP Transfer Agreement + Master Technical Documentation + Live Pipeline',
    securityStandard: 'Zero vendor lock-in. Complete cryptographic key & credential rotation',
    techStack: ['Git Handoff', 'AWS/Vercel Org Transfer', 'Strata GTM Continuum'],
  },
]

export default function StudioArchitectureDiagram() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('eng_2')
  const [filterTrack, setFilterTrack] = useState<'all' | 'eng' | 'gtm'>('all')

  const selectedNode = BLUEPRINT_NODES.find((n) => n.id === selectedNodeId) || BLUEPRINT_NODES[0]

  return (
    <div className={styles.diagramWrapper}>
      <div className={styles.header}>
        <div>
          <div className={styles.badge}>✦ Parallel-Track Architecture</div>
          <h2 className={styles.title}>The Twin-Track Studio Engine</h2>
          <p className={styles.subtitle}>
            We engineer the product and build the commercial customer pipeline simultaneously: compressing 12–18 months of sequential founder effort into a synchronized engagement.
          </p>
        </div>

        <div className={styles.viewFilter}>
          <button
            type="button"
            className={`${styles.filterBtn} ${filterTrack === 'all' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterTrack('all')}
          >
            Twin Track (All)
          </button>
          <button
            type="button"
            className={`${styles.filterBtn} ${filterTrack === 'eng' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterTrack('eng')}
          >
            Engineering Track
          </button>
          <button
            type="button"
            className={`${styles.filterBtn} ${filterTrack === 'gtm' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterTrack('gtm')}
          >
            GTM Pipeline
          </button>
        </div>
      </div>

      {/* SVG Blueprint Canvas */}
      <div className={styles.canvasContainer}>
        <svg
          viewBox="0 0 1020 340"
          className={styles.svgBlueprint}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Background Grid Pattern */}
            <pattern id="archGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.035)" strokeWidth="1" />
            </pattern>

            {/* Gradients */}
            <linearGradient id="engGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="gtmGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="convGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.9" />
            </linearGradient>

            {/* Filter Glows */}
            <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Canvas Background Grid */}
          <rect width="1020" height="340" fill="url(#archGrid)" />

          {/* Track Labels on Left */}
          <text x="24" y="95" fill="#00F5FF" fontFamily="var(--font-mono, monospace)" fontSize="10" fontWeight="700" letterSpacing="1">
            TRACK 1: ENGINEERING CORE
          </text>
          <text x="24" y="255" fill="#10B981" fontFamily="var(--font-mono, monospace)" fontSize="10" fontWeight="700" letterSpacing="1">
            TRACK 2: GTM INTELLIGENCE
          </text>

          {/* Horizontal Track Backbone Lines */}
          <path d="M 140 90 L 640 90" stroke="rgba(0, 245, 255, 0.25)" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M 140 250 L 640 250" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="2" strokeDasharray="6 4" />

          {/* Synchronized Vertical Parallel Beams */}
          <g opacity="0.35">
            <line x1="140" y1="90" x2="140" y2="250" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="145" y="174" fill="#64748B" fontFamily="var(--font-mono, monospace)" fontSize="9">SYNC 01: SCOPE FREEZE</text>

            <line x1="390" y1="90" x2="390" y2="250" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="395" y="174" fill="#64748B" fontFamily="var(--font-mono, monospace)" fontSize="9">SYNC 02: MVP + WAITLIST</text>

            <line x1="640" y1="90" x2="640" y2="250" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="645" y="174" fill="#64748B" fontFamily="var(--font-mono, monospace)" fontSize="9">SYNC 03: LIVE PILOTING</text>
          </g>

          {/* Convergence Beams to Final Node */}
          <path d="M 640 90 Q 760 90 880 170" fill="none" stroke="rgba(0, 245, 255, 0.4)" strokeWidth="2" />
          <path d="M 640 250 Q 760 250 880 170" fill="none" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="2" />

          {/* Render Nodes */}
          {BLUEPRINT_NODES.map((node) => {
            const isSelected = node.id === selectedNodeId
            const isEng = node.track === 'eng'
            const isGtm = node.track === 'gtm'
            const isConv = node.track === 'convergence'

            // Track visibility filters
            if (filterTrack === 'eng' && !isEng && !isConv) return null
            if (filterTrack === 'gtm' && !isGtm && !isConv) return null

            let strokeColor = isEng ? '#00F5FF' : isGtm ? '#10B981' : '#F59E0B'
            let boxFill = isEng
              ? isSelected
                ? 'rgba(0, 245, 255, 0.18)'
                : 'rgba(13, 22, 29, 0.95)'
              : isGtm
              ? isSelected
                ? 'rgba(16, 185, 129, 0.18)'
                : 'rgba(13, 26, 22, 0.95)'
              : isSelected
              ? 'rgba(245, 158, 11, 0.25)'
              : 'rgba(28, 20, 10, 0.95)'

            return (
              <g
                key={node.id}
                className={`${styles.nodeGroup} ${isSelected ? styles.nodeSelected : ''}`}
                onClick={() => setSelectedNodeId(node.id)}
                transform={`translate(${node.x - 90}, ${node.y - 36})`}
              >
                {/* Node Box */}
                <rect
                  width="180"
                  height="72"
                  rx="10"
                  fill={boxFill}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? '2.5' : '1.2'}
                />

                {/* Phase Tag */}
                <rect
                  x="10"
                  y="10"
                  width="54"
                  height="16"
                  rx="4"
                  fill={isEng ? 'rgba(0,245,255,0.15)' : isGtm ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.2)'}
                />
                <text
                  x="16"
                  y="22"
                  fill={strokeColor}
                  fontFamily="var(--font-mono, monospace)"
                  fontSize="9"
                  fontWeight="700"
                >
                  {node.phaseNumber}
                </text>

                {/* Timeline badge */}
                <text
                  x="70"
                  y="22"
                  fill="#94A3B8"
                  fontFamily="var(--font-mono, monospace)"
                  fontSize="9"
                >
                  {node.timeline.split(' ')[0]}
                </text>

                {/* Node Main Title */}
                <text
                  x="10"
                  y="46"
                  fill="#FFFFFF"
                  fontFamily="var(--font-display, sans-serif)"
                  fontSize="12"
                  fontWeight="600"
                >
                  {node.shortLabel}
                </text>

                {/* Status indicator pulse dot */}
                <circle
                  cx="165"
                  cy="18"
                  r={isSelected ? 4.5 : 3}
                  fill={strokeColor}
                  filter={isSelected ? 'url(#cyanGlow)' : undefined}
                />
              </g>
            )
          })}
        </svg>
      </div>

      {/* Interactive Inspector Drawer for the Selected Node */}
      <div className={styles.inspectorDrawer}>
        <div className={styles.inspectorTop}>
          <div>
            <div
              className={`${styles.inspectorTrackBadge} ${
                selectedNode.track === 'eng'
                  ? styles.badgeTrackEng
                  : selectedNode.track === 'gtm'
                  ? styles.badgeTrackGTM
                  : styles.badgeTrackConvergence
              }`}
            >
              {selectedNode.phaseNumber} · {selectedNode.trackName}
            </div>
            <h3 className={styles.inspectorTitle}>{selectedNode.title}</h3>
          </div>
          <div className={styles.inspectorWindow}>
            Timeline Window: <strong>{selectedNode.timeline}</strong>
          </div>
        </div>

        <div className={styles.inspectorGrid}>
          {/* Deliverables & Specifications */}
          <div>
            <div className={styles.specSectionTitle}>Engineering &amp; Operational Deliverables:</div>
            <ul className={styles.specList}>
              {selectedNode.specs.map((spec, i) => (
                <li key={i} className={styles.specItem}>
                  <span className={styles.specDot}>✦</span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Meta & Tech Stack Specs */}
          <div className={styles.metaBoxes}>
            <div className={styles.metaBox}>
              <div className={styles.metaLabel}>Primary Technical Artifact</div>
              <div className={styles.metaValue}>{selectedNode.primaryArtifact}</div>
            </div>

            <div className={styles.metaBox}>
              <div className={styles.metaLabel}>Security &amp; Integrity Baseline</div>
              <div className={styles.metaValue}>{selectedNode.securityStandard}</div>
            </div>

            <div className={styles.metaBox}>
              <div className={styles.metaLabel}>Operational Toolstack</div>
              <div className={styles.techPills}>
                {selectedNode.techStack.map((tech) => (
                  <span key={tech} className={styles.techPill}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
