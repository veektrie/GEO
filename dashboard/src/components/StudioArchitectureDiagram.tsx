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
  timelineBadge: string
  x: number
  y: number
  specs: string[]
  primaryArtifact: string
  securityStandard: string
  techStack: string[]
}

const BLUEPRINT_NODES: BlueprintNode[] = [
  // Track 1: Website & AEO Build
  {
    id: 'eng_1',
    track: 'eng',
    trackName: 'Website & AEO Build',
    phaseNumber: 'WEB-01',
    shortLabel: 'Positioning & Site Scope',
    title: 'Positioning Brief, Information Architecture & Commercial Copywriting',
    timeline: 'Week 1',
    timelineBadge: 'Week 1',
    x: 140,
    y: 90,
    specs: [
      'Commercial copywriting anchored on buyer pain, category claim, and clear next-step conversion',
      'Next.js page architecture and semantic section structure mapped to high-intent queries',
      'Repository, domain, and hosting ownership structured for 100 percent founder transfer',
    ],
    primaryArtifact: 'Positioning Brief + Website Wireframe & Commercial Copy Deck',
    securityStandard: 'Zero vendor lock-in repository and DNS ownership structure',
    techStack: ['Next.js', 'TypeScript', 'Commercial Copy', 'Site Architecture'],
  },
  {
    id: 'eng_2',
    track: 'eng',
    trackName: 'Website & AEO Build',
    phaseNumber: 'WEB-02',
    shortLabel: 'Bespoke Site & AEO Graph',
    title: 'Bespoke Website Build & AEO Structured Data Graph',
    timeline: 'Weeks 2 to 3',
    timelineBadge: 'Wks 2 to 3',
    x: 390,
    y: 90,
    specs: [
      'Bespoke Next.js website build with responsive layouts, sub-second TTFB, and clean conversion flows',
      'Full Schema.org JSON-LD AEO structured data graph on the website for answer-engine discovery',
      'Technical metadata, canonical tags, and structured entity linking across core pages',
    ],
    primaryArtifact: 'Bespoke Website + AEO Structured Data Graph (JSON-LD)',
    securityStandard: 'Schema.org validation, strict HTTPS headers & clean static/SSR builds',
    techStack: ['Next.js', 'JSON-LD Schema', 'CSS Modules', 'Vercel'],
  },
  {
    id: 'eng_3',
    track: 'eng',
    trackName: 'Website & AEO Build',
    phaseNumber: 'WEB-03',
    shortLabel: 'CMS Integration & QA',
    title: 'Headless CMS Integration & Launch Readiness',
    timeline: 'Weeks 4 to 6',
    timelineBadge: 'Wks 4 to 6',
    x: 640,
    y: 90,
    specs: [
      'Headless CMS integration so your team can publish and update pages without developer bottlenecks',
      'End-to-end intake form routing, analytics verification, and cross-device QA',
      'Production deployment verified on your domain before full ownership transfer',
    ],
    primaryArtifact: 'Integrated Headless CMS + Production Website Deployment',
    securityStandard: 'Role-scoped CMS API tokens & isolated environment credentials',
    techStack: ['Headless CMS', 'Webhooks', 'Analytics', 'Domain DNS'],
  },

  // Track 2: Market Intelligence & Roadmap
  {
    id: 'gtm_1',
    track: 'gtm',
    trackName: 'Market Intelligence & Roadmap',
    phaseNumber: 'GTM-01',
    shortLabel: 'Market Dossier & Positioning',
    title: 'Market Intelligence Dossier & Positioning Calibration',
    timeline: 'Week 1 (Parallel)',
    timelineBadge: 'Week 1',
    x: 140,
    y: 250,
    specs: [
      'Market intelligence dossier covering target buyer segments across Africa-first and cross-border markets',
      'Competitor landscape matrix, positioning whitespace, and pricing model benchmarks',
      'Buyer pain triggers, decision-maker roles, and willingness-to-pay framing',
    ],
    primaryArtifact: 'Market Intelligence Dossier (.pdf) + ICP Priority Sheet',
    securityStandard: 'GDPR / NDPR compliant B2B market research protocols',
    techStack: ['Market Intelligence', 'Competitor Matrix', 'ICP Framing'],
  },
  {
    id: 'gtm_2',
    track: 'gtm',
    trackName: 'Market Intelligence & Roadmap',
    phaseNumber: 'GTM-02',
    shortLabel: 'Copy & Channel Alignment',
    title: 'Commercial Messaging & Channel Prioritization',
    timeline: 'Weeks 2 to 3 (Parallel)',
    timelineBadge: 'Wks 2 to 3',
    x: 390,
    y: 250,
    specs: [
      'Commercial copywriting aligning website messaging directly with findings from the market dossier',
      'Prioritized acquisition channel scoring across outbound, founder distribution, and partner entry',
      'Lead capture and qualification flow wired directly into your website',
    ],
    primaryArtifact: 'Aligned Commercial Messaging + Channel Priority Matrix',
    securityStandard: 'SPF / DKIM / DMARC domain readiness checklist',
    techStack: ['Commercial Copy', 'Channel Matrix', 'Lead Capture'],
  },
  {
    id: 'gtm_3',
    track: 'gtm',
    trackName: 'Market Intelligence & Roadmap',
    phaseNumber: 'GTM-03',
    shortLabel: '90-Day Acquisition Roadmap',
    title: '90-Day Africa-First Acquisition Roadmap',
    timeline: 'Weeks 4 to 6 (Parallel)',
    timelineBadge: 'Wks 4 to 6',
    x: 640,
    y: 250,
    specs: [
      'Week-by-week 90-day Africa-first acquisition roadmap mapped to concrete buyer channels',
      'Outbound targeting criteria, founder distribution cadence, and partnership entry steps',
      'Clear milestone checklist leading toward MVP validation and post-launch GTM readiness',
    ],
    primaryArtifact: '90-Day Africa-First Acquisition Roadmap + Execution Playbook',
    securityStandard: 'Compliant outbound domain hygiene and sender protection',
    techStack: ['90-Day Roadmap', 'Outbound Criteria', 'Partner Entry'],
  },

  // Convergence Node
  {
    id: 'conv_node',
    track: 'convergence',
    trackName: 'Ownership Handoff & GTM Path',
    phaseNumber: 'HANDOFF',
    shortLabel: '100% Ownership Handoff',
    title: '100% Code and Domain Ownership Handoff (0% Equity)',
    timeline: 'Weeks 4 to 6 (Completion)',
    timelineBadge: 'Wks 4 to 6',
    x: 880,
    y: 170,
    specs: [
      '100 percent code, GitHub repository, CMS workspace, and domain ownership transferred to the founder',
      'Complete walkthrough documentation at zero percent equity (against accelerators taking 7 to 15 percent)',
      'Any Launch client wanting the managed AEO engine takes the 24-Hour GTM Teardown again once they have a validated MVP, then the Diagnostic Audit, then the GTM Build',
    ],
    primaryArtifact: '100% Code & Domain Ownership Handoff + Dossier + 90-Day Roadmap',
    securityStandard: 'Zero vendor lock-in. Complete credential and repository rotation',
    techStack: ['GitHub Transfer', 'Domain DNS', '0% Equity', 'GTM Path'],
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
          <div className={styles.badge}>✦ 4 to 6 Week Delivery Architecture</div>
          <h2 className={styles.title}>The Launch Package Pipeline</h2>
          <p className={styles.subtitle}>
            I deliver your bespoke website, commercial copywriting, AEO structured data graph, CMS integration, market intelligence dossier, and ninety-day Africa-first acquisition roadmap in four to six weeks at zero percent equity.
          </p>
        </div>

        <div className={styles.viewFilter}>
          <button
            type="button"
            className={`${styles.filterBtn} ${filterTrack === 'all' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterTrack('all')}
          >
            Both Tracks (All)
          </button>
          <button
            type="button"
            className={`${styles.filterBtn} ${filterTrack === 'eng' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterTrack('eng')}
          >
            Website &amp; AEO
          </button>
          <button
            type="button"
            className={`${styles.filterBtn} ${filterTrack === 'gtm' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterTrack('gtm')}
          >
            Dossier &amp; Roadmap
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
            TRACK 1: WEBSITE &amp; AEO
          </text>
          <text x="24" y="255" fill="#10B981" fontFamily="var(--font-mono, monospace)" fontSize="10" fontWeight="700" letterSpacing="1">
            TRACK 2: DOSSIER &amp; ROADMAP
          </text>

          {/* Horizontal Track Backbone Lines */}
          <path d="M 140 90 L 640 90" stroke="rgba(0, 245, 255, 0.25)" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M 140 250 L 640 250" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="2" strokeDasharray="6 4" />

          {/* Synchronized Vertical Parallel Beams */}
          <g opacity="0.35">
            <line x1="140" y1="90" x2="140" y2="250" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="145" y="174" fill="#64748B" fontFamily="var(--font-mono, monospace)" fontSize="9">WEEK 1: DOSSIER &amp; SCOPE</text>

            <line x1="390" y1="90" x2="390" y2="250" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="395" y="174" fill="#64748B" fontFamily="var(--font-mono, monospace)" fontSize="9">WEEKS 2 TO 3: SITE &amp; AEO</text>

            <line x1="640" y1="90" x2="640" y2="250" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="645" y="174" fill="#64748B" fontFamily="var(--font-mono, monospace)" fontSize="9">WEEKS 4 TO 6: CMS &amp; ROADMAP</text>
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
                  {node.timelineBadge}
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
