'use client'

import { useState } from 'react'
import styles from './gtm.module.css'

interface FrameworkNodeData {
  id: string
  num: string
  title: string
  label: string
  sublayer: string
  details: string[]
  artifact: string
  kpi: string
}

const FRAMEWORK_NODES: FrameworkNodeData[] = [
  {
    id: 'market',
    num: '01',
    label: 'Market',
    title: 'Market & Opportunity Mapping',
    sublayer: 'Total Addressable Market (TAM) segmentation, regulatory vector mapping, and demand intensity analysis.',
    details: [
      'Forensic TAM / SAM / SOM market sizing and sub-segment prioritization.',
      'Analysis of regulatory requirements and compliance friction points.',
      'Demand-intensity signals and category readiness scoring.',
    ],
    artifact: 'TAM & Market Velocity Matrix (.json / .pdf)',
    kpi: 'Segment Opportunity Index & Addressable Lead Yield',
  },
  {
    id: 'positioning',
    num: '02',
    label: 'Positioning',
    title: 'Defensible Category Positioning',
    sublayer: 'Category ownership claims, narrative architecture, and value proposition alignment across channels.',
    details: [
      'Uniquely defensible category claim matrix built from product capabilities.',
      'Narrative architecture for executive buyers and technical evaluation teams.',
      'Counter-positioning logic that neutralises incumbency advantages.',
    ],
    artifact: 'Category Positioning Playbook & Narrative Blueprint',
    kpi: 'Value Proposition Clarity & Conversion Lift',
  },
  {
    id: 'icp',
    num: '03',
    label: 'ICP',
    title: 'ICP Development & Scoring',
    sublayer: 'Buying trigger identification, switching cost calculation, and quantitative account prioritization.',
    details: [
      'Segment-by-segment analysis of buying triggers and decision-maker personas.',
      'Switching-cost analysis and objection resolution matrix.',
      'Algorithmic account fit scoring based on historical LTV and velocity.',
    ],
    artifact: 'Quantitative ICP Priority Matrix & Scoring Model',
    kpi: 'Sales Cycle Velocity & Win Rate by Segment',
  },
  {
    id: 'acquisition',
    num: '04',
    label: 'Acquisition',
    title: 'Outbound & Partnership Infrastructure',
    sublayer: 'Named target account outbound, intent-data pipelines, and referral distributor network setup.',
    details: [
      'Programmatic outbound infrastructure targeting named account lists.',
      'Intent-data integration to capture active buying signals.',
      'Distributor and channel partner co-selling workflows.',
    ],
    artifact: 'Programmatic Outbound Engine & Partner Protocols',
    kpi: 'Cost Per Qualified Lead (CPQL) & Partner Pipeline %',
  },
  {
    id: 'conversion',
    num: '05',
    label: 'Conversion',
    title: 'Revenue Systems & CRM Architecture',
    sublayer: 'CRM pipeline stage design, lead qualification scoring, and sales engineering playbooks.',
    details: [
      'CRM architecture, stage definitions, and automated qualification rules.',
      'Sales playbooks and deal velocity tracking across buying committees.',
      'Real-time pipeline visibility dashboards for founders and revenue leaders.',
    ],
    artifact: 'RevOps Infrastructure & Sales Enablement Stack',
    kpi: 'Pipeline Stage Velocity & Closed-Won Conversion Rate',
  },
  {
    id: 'activation',
    num: '06',
    label: 'Activation',
    title: 'Lifecycle & Onboarding Acceleration',
    sublayer: 'Post-sale onboarding velocity, automated time-to-value sequencing, and account setup triggers.',
    details: [
      'Structured onboarding workflows that reduce initial time-to-value.',
      'Automated milestone tracking and technical integration checkpoints.',
      'Activation triggers linked to early usage telemetry.',
    ],
    artifact: 'Onboarding Sequence Blueprint & Telemetry Rules',
    kpi: 'Time-to-First-Value (TTFV) & 30-Day Activation Rate',
  },
  {
    id: 'retention',
    num: '07',
    label: 'Retention',
    title: 'Account Expansion & Reference Systems',
    sublayer: 'Health score monitoring, automated upsell/cross-sell triggers, and customer proof flywheel.',
    details: [
      'Account health scoring based on telemetry and engagement indicators.',
      'Expansion and cross-sell trigger protocols for account managers.',
      'Systematic customer reference and case study capture workflow.',
    ],
    artifact: 'Net Retention Framework & Reference Case Study Engine',
    kpi: 'Net Revenue Retention (NRR) & Expansion ARR',
  },
  {
    id: 'revenue',
    num: '08',
    label: 'Revenue',
    title: 'Compounding Revenue Yield',
    sublayer: 'Predictable pipeline compounding, LTV:CAC optimization, and scalable unit economics.',
    details: [
      'Unified revenue ledger connecting top-of-funnel activity to expansion ARR.',
      'LTV:CAC ratio optimization and payback period compression.',
      'Predictable revenue forecasting based on historical system conversion.',
    ],
    artifact: 'Executive Revenue Ledger & Unit Economics Dashboard',
    kpi: 'Compounding ARR Growth & Net Margin Efficiency',
  },
]

export default function FrameworkDiagram() {
  const [activeIdx, setActiveIdx] = useState<number>(0)

  const activeNode = FRAMEWORK_NODES[activeIdx]

  return (
    <div className={styles.diagramWrapper}>
      <div className={styles.diagramHeader}>
        <div className={styles.diagramBadge}>
          <span className={styles.diagramBadgeDot} />
          SYSTEM FRAMEWORK DIAGRAM
        </div>
        <h3 className={styles.diagramTitle}>Connected Revenue System Blueprint</h3>
        <p className={styles.diagramSubtext}>
          Every node represents an interdependent pillar. Hover or select any pillar to inspect its technical sub-layer architecture.
        </p>
      </div>

      {/* HORIZONTAL PIPELINE TRACK & NODES */}
      <div className={styles.flowContainer}>
        <div className={styles.pipelineBar}>
          {/* Continuous Connector Line & Animated Pulse */}
          <div className={styles.lineTrack}>
            <div className={styles.lineBase} />
            <div
              className={styles.lineActive}
              style={{ width: `${(activeIdx / (FRAMEWORK_NODES.length - 1)) * 100}%` }}
            />
            <div className={styles.linePulse} />
          </div>

          {/* Glowing Dots Row aligned 1:1 with columns */}
          <div className={styles.dotsRow}>
            {FRAMEWORK_NODES.map((node, index) => {
              const isActive = index === activeIdx
              return (
                <div key={node.id} className={styles.dotCol}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(index)}
                    onMouseEnter={() => setActiveIdx(index)}
                    onFocus={() => setActiveIdx(index)}
                    className={`${styles.dotButton} ${isActive ? styles.dotButtonActive : ''}`}
                    aria-label={`Select ${node.label}`}
                  >
                    <div className={`${styles.nodeDot} ${isActive ? styles.nodeDotActive : ''}`} />
                    {isActive && <div className={styles.nodeRingPulse} />}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Nodes Grid Cards */}
        <div className={styles.nodesTrack}>
          {FRAMEWORK_NODES.map((node, index) => {
            const isActive = index === activeIdx
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveIdx(index)}
                onMouseEnter={() => setActiveIdx(index)}
                onFocus={() => setActiveIdx(index)}
                className={`${styles.nodeCard} ${isActive ? styles.nodeCardActive : ''}`}
                aria-label={`Inspect ${node.label} sub-layer`}
              >
                <div className={styles.nodeNum}>{node.num}</div>
                <div className={styles.nodeLabel}>{node.label}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* TECHNICAL SUB-LAYER INSPECTOR PANEL */}
      <div className={styles.inspectorPanel}>
        <div className={styles.inspectorTopBar}>
          <div className={styles.inspectorPillarId}>
            PILLAR {activeNode.num} // {activeNode.label.toUpperCase()} SUB-LAYER
          </div>
          <div className={styles.inspectorMeta}>STATUS: ACTIVE SYSTEM SPECIFICATION</div>
        </div>

        <div className={styles.inspectorContent}>
          <div className={styles.inspectorMain}>
            <h4 className={styles.inspectorTitle}>{activeNode.title}</h4>
            <p className={styles.inspectorSublayer}>{activeNode.sublayer}</p>

            <ul className={styles.inspectorDetails}>
              {activeNode.details.map((detail, dIdx) => (
                <li key={dIdx}>
                  <span className={styles.bulletDot} />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.inspectorSidebar}>
            <div className={styles.sidebarBlock}>
              <span className={styles.sidebarLabel}>TECHNICAL ARTIFACT</span>
              <span className={styles.sidebarValue}>{activeNode.artifact}</span>
            </div>
            <div className={styles.sidebarBlock}>
              <span className={styles.sidebarLabel}>SYSTEM KPI TARGET</span>
              <span className={styles.sidebarValueKpi}>{activeNode.kpi}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
