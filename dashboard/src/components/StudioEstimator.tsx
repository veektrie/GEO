'use client'

import { useState, useMemo } from 'react'
import styles from './studio-estimator.module.css'
import LaunchStudioIntakeModal from './LaunchStudioIntakeModal'

interface Archetype {
  id: string
  name: string
  baseWeeks: number
  platformId: string
  pillarId: string
  desc: string
  complexity: 'Low (Level 1)' | 'Moderate (Level 2)' | 'High (Level 3)' | 'Mission-Critical (Level 4)'
  deliverables: string[]
  isExtended?: boolean
}

const ARCHETYPES: Archetype[] = [
  {
    id: 'web_flagship',
    name: 'Marketing & Conversion Flagship',
    baseWeeks: 3,
    platformId: 'web-nextjs',
    pillarId: 'web-presence',
    desc: 'Next.js App Router, AEO structured schemas, high-converting copywriting, and CMS.',
    complexity: 'Low (Level 1)',
    deliverables: [
      'Custom Next.js web application with sub-second TTFB',
      'Full Schema.org JSON-LD graph for Perplexity/ChatGPT discovery',
      'Headless CMS integration & conversion tracking instrumentation',
    ],
  },
  {
    id: 'saas_mvp',
    name: 'Standard Web & Mobile SaaS MVP',
    baseWeeks: 8,
    platformId: 'web-nextjs',
    pillarId: 'mvp-build',
    desc: 'Web app or mobile app, PostgreSQL, Auth/RBAC, Stripe/Paystack checkout, and transactional emails.',
    complexity: 'Moderate (Level 2)',
    deliverables: [
      'Core user authentication, onboarding flows, and workspace logic',
      'Relational schema design with optimized indexing and RLS security',
      'Billing, subscription management, and webhook handling',
    ],
  },
  {
    id: 'fintech_rails',
    name: 'Fintech Settlement & Ledger Engine',
    baseWeeks: 14,
    platformId: 'fintech-rails',
    pillarId: 'mvp-build',
    desc: 'Paystack, Flutterwave, NIBSS, Tier-3 KYC verification, double-entry ledger, and webhooks.',
    complexity: 'Mission-Critical (Level 4)',
    isExtended: true,
    deliverables: [
      'Double-entry immutable ledger with audit trail & reconciliation',
      'Multi-rail payment orchestration (Paystack, Flutterwave, NIBSS)',
      'Automated Tier-1 to Tier-3 KYC verification & webhook idempotency',
      'Bank-grade secret management and PCI/NDPR compliance architecture',
    ],
  },
  {
    id: 'ai_rag_engine',
    name: 'Enterprise AI & Knowledge RAG',
    baseWeeks: 13,
    platformId: 'ai-rag',
    pillarId: 'mvp-build',
    desc: 'Vector embeddings (pgvector/Pinecone), multi-document chunking, citations, and agent pipelines.',
    complexity: 'High (Level 3)',
    isExtended: true,
    deliverables: [
      'High-precision document parser & semantic chunking pipeline',
      'Vector indexing (pgvector / Pinecone) with hybrid search reranking',
      'Citation verification engine to eliminate hallucinations',
      'Low-latency streaming responses with custom system guardrails',
    ],
  },
  {
    id: 'web3_protocol',
    name: 'Web3 Protocol & Smart Contracts',
    baseWeeks: 11,
    platformId: 'web3-solidity',
    pillarId: 'mvp-build',
    desc: 'Solidity contracts, Base/EVM rollups, Hardhat unit testing, escrow/staking, and Wagmi.',
    complexity: 'High (Level 3)',
    isExtended: true,
    deliverables: [
      'Gas-optimized Solidity smart contracts with automated invariant tests',
      'Escrow, tokenization, or staking protocol on Base / Arbitrum',
      'Front-end wallet connect (RainbowKit/Wagmi) & event indexing',
    ],
  },
  {
    id: 'fintech_ai_hybrid',
    name: 'Deeptech Hybrid (Fintech + AI Engine)',
    baseWeeks: 17,
    platformId: 'fintech-rails',
    pillarId: 'mvp-build',
    desc: 'Complex architecture combining automated financial rails with AI underwriting/intelligence.',
    complexity: 'Mission-Critical (Level 4)',
    isExtended: true,
    deliverables: [
      'Integrated payment rails, virtual accounts & double-entry ledger',
      'Custom LLM/RAG decision engine with continuous evaluation suite',
      'Enterprise multi-tenant security architecture & automated failover',
      'Complete end-to-end load testing and penetration test readiness',
    ],
  },
]

interface Addon {
  id: string
  label: string
  weekDelta: number
  platformId?: string
  pillarId?: string
  scopeItem: string
}

const ADDONS: Addon[] = [
  {
    id: 'mobile_cross',
    label: 'Native iOS & Android Mobile App (Flutter)',
    weekDelta: 3,
    platformId: 'mobile-flutter',
    scopeItem: 'Cross-platform Flutter build published to Apple App Store & Google Play',
  },
  {
    id: 'gtm_dossier',
    label: 'GTM Research Dossier & Competitor Matrix',
    weekDelta: 1,
    pillarId: 'gtm-research',
    scopeItem: 'Africa-first market intelligence, ICP segmentation & 90-day acquisition roadmap',
  },
  {
    id: 'launch_first100',
    label: 'Launch Execution Engine (First 100 Customers)',
    weekDelta: 3,
    pillarId: 'launch-execution',
    scopeItem: 'Custom waitlist engine, cold outbound sequences & founder brand distribution',
  },
  {
    id: 'multi_tenant_rbac',
    label: 'Enterprise Multi-Tenancy & RBAC Permissions',
    weekDelta: 2,
    scopeItem: 'Granular organization roles, audit logs, and team permission gates',
  },
]

const STAGES = [
  { id: 'idea', label: 'Idea Stage', weekModifier: 1 },
  { id: 'wireframe', label: 'Figma / PRD Ready', weekModifier: 0 },
  { id: 'mvp_rebuild', label: 'MVP Rescue / Refactor', weekModifier: 2 },
  { id: 'spinout', label: 'Corporate Spinout', weekModifier: 2 },
]

export default function StudioEstimator() {
  const [selectedArchetypeId, setSelectedArchetypeId] = useState<string>('fintech_rails')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['gtm_dossier', 'launch_first100'])
  const [selectedStageId, setSelectedStageId] = useState<string>('idea')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const selectedArchetype = useMemo(
    () => ARCHETYPES.find((a) => a.id === selectedArchetypeId) || ARCHETYPES[0],
    [selectedArchetypeId]
  )

  const selectedStage = useMemo(
    () => STAGES.find((s) => s.id === selectedStageId) || STAGES[0],
    [selectedStageId]
  )

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Calculate estimated sprint duration
  const { totalWeeksMin, totalWeeksMax, totalDaysMin, totalDaysMax, isExtendedBuild } = useMemo(() => {
    let weeks = selectedArchetype.baseWeeks + selectedStage.weekModifier
    selectedAddons.forEach((addonId) => {
      const found = ADDONS.find((a) => a.id === addonId)
      if (found) weeks += found.weekDelta
    })

    const minW = Math.max(2, weeks - 1)
    const maxW = weeks + 2
    const minD = minW * 7
    const maxD = maxW * 7
    const isExtended = maxD >= 90 || selectedArchetype.isExtended

    return {
      totalWeeksMin: minW,
      totalWeeksMax: maxW,
      totalDaysMin: minD,
      totalDaysMax: maxD,
      isExtendedBuild: isExtended,
    }
  }, [selectedArchetype, selectedStage, selectedAddons])

  // Determine modal prefill values
  const modalPresetPillars = useMemo(() => {
    const list = new Set<string>()
    list.add(selectedArchetype.pillarId)
    selectedAddons.forEach((addonId) => {
      const found = ADDONS.find((a) => a.id === addonId)
      if (found?.pillarId) list.add(found.pillarId)
    })
    return Array.from(list)
  }, [selectedArchetype, selectedAddons])

  const modalPresetPlatforms = useMemo(() => {
    const list = new Set<string>()
    list.add(selectedArchetype.platformId)
    selectedAddons.forEach((addonId) => {
      const found = ADDONS.find((a) => a.id === addonId)
      if (found?.platformId) list.add(found.platformId)
    })
    return Array.from(list)
  }, [selectedArchetype, selectedAddons])

  const modalPresetTimeline = useMemo(() => {
    if (totalDaysMax > 90) return '90_120_plus'
    if (totalDaysMax > 40) return '60_90_days'
    return '30_days'
  }, [totalDaysMax])

  // Recommended Tier
  const recommendedTier = useMemo(() => {
    if (totalWeeksMax <= 4) return 'Tier 1: Web Presence Sprint'
    if (totalWeeksMax <= 8 && modalPresetPillars.length <= 2) return 'Tier 2: Launch Package'
    if (isExtendedBuild || selectedArchetype.id.includes('hybrid')) return 'Tier 3+: Enterprise Studio Build'
    return 'Tier 3: Full Studio Engagement'
  }, [totalWeeksMax, modalPresetPillars, isExtendedBuild, selectedArchetype])

  return (
    <>
      <div className={styles.estimatorWrapper} id="scope-estimator">
        <div className={styles.header}>
          <div className={styles.badge}>✦ Interactive Scope Architecture</div>
          <h2 className={styles.title}>Studio Build &amp; Sprint Estimator</h2>
          <p className={styles.subtitle}>
            Select your target architecture and initial components to calculate an honest, milestone-driven build timeline.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left: Interactive Controls */}
          <div className={styles.configSection}>
            {/* 1. Core Architecture */}
            <div>
              <div className={styles.sectionLabel}>
                <span>1. Target Product Architecture</span>
                <span className={styles.sectionHint}>Select core build type</span>
              </div>
              <div className={styles.archetypeGrid}>
                {ARCHETYPES.map((arch) => {
                  const isActive = arch.id === selectedArchetypeId
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() => setSelectedArchetypeId(arch.id)}
                      className={`${styles.archetypeBtn} ${isActive ? styles.archetypeBtnActive : ''}`}
                    >
                      <div className={styles.archetypeName}>
                        <span>{arch.name}</span>
                        <span className={styles.archetypeWeeks}>~{arch.baseWeeks}w base</span>
                      </div>
                      <div className={styles.archetypeDesc}>{arch.desc}</div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Add-on Capabilities */}
            <div>
              <div className={styles.sectionLabel}>
                <span>2. Capability &amp; GTM Add-Ons</span>
                <span className={styles.sectionHint}>Multi-select parallel modules</span>
              </div>
              <div className={styles.addonsList}>
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id)
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`${styles.addonItem} ${isChecked ? styles.addonItemActive : ''}`}
                    >
                      <div className={styles.addonLeft}>
                        <div className={`${styles.checkbox} ${isChecked ? styles.checkboxChecked : ''}`}>
                          {isChecked && '✓'}
                        </div>
                        <span className={styles.addonLabel}>{addon.label}</span>
                      </div>
                      <span className={styles.addonImpact}>+{addon.weekDelta}w</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 3. Starting Readiness */}
            <div>
              <div className={styles.sectionLabel}>
                <span>3. Current Founder Readiness</span>
                <span className={styles.sectionHint}>Determines kickoff speed</span>
              </div>
              <div className={styles.stageRow}>
                {STAGES.map((stage) => {
                  const isSelected = stage.id === selectedStageId
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`${styles.stageBtn} ${isSelected ? styles.stageBtnActive : ''}`}
                    >
                      {stage.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Real-time Output Card */}
          <div className={styles.resultCard}>
            <div className={styles.resultHeader}>
              <div className={styles.resultTag}>ESTIMATED STUDIO TIMELINE</div>
              <div className={styles.resultTimeline}>
                {totalWeeksMin}–{totalWeeksMax} Weeks
              </div>
              <div className={styles.resultDaysNotice}>
                ~{totalDaysMin} to {totalDaysMax} Calendar Days
              </div>

              {isExtendedBuild && (
                <div className={styles.extendedNotice}>
                  ⚡ <strong>Extended Architecture Notice:</strong> Builds with multi-rail fintech settlements (NIBSS, Paystack, KYC) or AI Knowledge RAG typically require <strong>90–120+ days</strong> to ensure production-grade security gating, ledger reconciliation, and edge-case testing.
                </div>
              )}
            </div>

            <div className={styles.metricsRow}>
              <div className={styles.metricBox}>
                <div className={styles.metricKey}>Recommended Tier</div>
                <div className={styles.metricVal}>{recommendedTier}</div>
              </div>
              <div className={styles.metricBox}>
                <div className={styles.metricKey}>Complexity Rating</div>
                <div className={styles.metricVal}>{selectedArchetype.complexity}</div>
              </div>
            </div>

            <div>
              <div className={styles.deliverablesHeading}>Included Architecture Scope:</div>
              <ul className={styles.scopeList}>
                {selectedArchetype.deliverables.map((item, idx) => (
                  <li key={idx} className={styles.scopeItem}>
                    <span className={styles.scopeDot}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
                {selectedAddons.map((addonId) => {
                  const found = ADDONS.find((a) => a.id === addonId)
                  if (!found) return null
                  return (
                    <li key={addonId} className={styles.scopeItem}>
                      <span className={styles.scopeDot}>+</span>
                      <span>{found.scopeItem}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <button
              type="button"
              className={styles.actionBtn}
              onClick={() => setIsModalOpen(true)}
            >
              Apply Scope to Founder Brief →
            </button>
            <div className={styles.disclaimer}>
              Exact pricing &amp; sprint milestones are confirmed in your custom technical brief.
            </div>
          </div>
        </div>
      </div>

      <LaunchStudioIntakeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preselectedPillars={modalPresetPillars}
        preselectedPlatforms={modalPresetPlatforms}
        preselectedTimeline={modalPresetTimeline}
      />
    </>
  )
}
