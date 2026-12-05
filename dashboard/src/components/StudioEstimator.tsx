'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import styles from './studio-estimator.module.css'

interface LaunchTrack {
  id: string
  name: string
  baseWeeks: number
  desc: string
  focusNote: string
}

const LAUNCH_TRACKS: LaunchTrack[] = [
  {
    id: 'b2b_saas',
    name: 'B2B SaaS Launch Package',
    baseWeeks: 4,
    desc: 'Bespoke Next.js website, commercial copywriting, AEO structured data graph, and CMS integration.',
    focusNote: 'Bespoke B2B SaaS positioning, conversion architecture, and technical buyer copywriting',
  },
  {
    id: 'fintech_payments',
    name: 'Fintech & Payments Launch Package',
    baseWeeks: 5,
    desc: 'Bespoke fintech website, trust-focused commercial copywriting, AEO structured data graph, and CMS.',
    focusNote: 'Trust and compliance positioning copywriting tailored to B2B fintech and payment buyers',
  },
  {
    id: 'ai_product',
    name: 'AI Product Launch Package',
    baseWeeks: 5,
    desc: 'Technical AI website, category positioning copywriting, AEO structured data graph, and CMS integration.',
    focusNote: 'Technical capability framing and structured Schema.org graph for answer-engine indexing',
  },
  {
    id: 'africa_crossborder',
    name: 'Africa-First Cross-Border Launch',
    baseWeeks: 5,
    desc: 'Bespoke website, commercial copywriting, AEO graph, CMS, and regional GTM market intelligence.',
    focusNote: 'Regional ICP segmentation and channel mapping across Africa, Europe, the UK, and North America',
  },
]

interface LaunchModule {
  id: string
  label: string
  weekImpact: string
  scopeItem: string
}

const LAUNCH_MODULES: LaunchModule[] = [
  {
    id: 'website_copy',
    label: 'Bespoke Website & Commercial Copywriting',
    weekImpact: 'Included',
    scopeItem: 'Bespoke website with commercial copywriting built for conversion',
  },
  {
    id: 'aeo_cms',
    label: 'AEO Structured Data Graph & CMS Integration',
    weekImpact: 'Included',
    scopeItem: 'AEO structured data graph (JSON-LD) on the website and headless CMS integration',
  },
  {
    id: 'gtm_dossier',
    label: 'Market Intelligence Dossier',
    weekImpact: 'Included',
    scopeItem: 'Market intelligence dossier covering ICP, positioning, and competitor landscape',
  },
  {
    id: 'acquisition_roadmap',
    label: '90-Day Africa-First Acquisition Roadmap & Full Handoff',
    weekImpact: 'Included',
    scopeItem: '90-day Africa-first acquisition roadmap and 100 percent code and domain ownership handoff',
  },
]

const STAGES = [
  { id: 'idea', label: 'Concept & Brief', weekModifier: 1 },
  { id: 'wireframe', label: 'PRD / Messaging Ready', weekModifier: 0 },
  { id: 'brand_ready', label: 'Brand Assets Ready', weekModifier: 0 },
  { id: 'domain_ready', label: 'Domain & Stack Ready', weekModifier: 0 },
]

export default function StudioEstimator() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>('b2b_saas')
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'website_copy',
    'aeo_cms',
    'gtm_dossier',
    'acquisition_roadmap',
  ])
  const [selectedStageId, setSelectedStageId] = useState<string>('idea')

  const selectedTrack = useMemo(
    () => LAUNCH_TRACKS.find((t) => t.id === selectedTrackId) || LAUNCH_TRACKS[0],
    [selectedTrackId]
  )

  const selectedStage = useMemo(
    () => STAGES.find((s) => s.id === selectedStageId) || STAGES[0],
    [selectedStageId]
  )

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Calculate estimated Launch Package sprint duration strictly within 4 to 6 weeks
  const { totalWeeksMin, totalWeeksMax, totalDaysMin, totalDaysMax } = useMemo(() => {
    const rawWeeks = selectedTrack.baseWeeks + selectedStage.weekModifier
    const minW = Math.min(5, Math.max(4, rawWeeks - 1))
    const maxW = Math.min(6, Math.max(minW + 1, rawWeeks))
    const minD = minW * 7
    const maxD = maxW * 7

    return {
      totalWeeksMin: minW,
      totalWeeksMax: maxW,
      totalDaysMin: minD,
      totalDaysMax: maxD,
    }
  }, [selectedTrack, selectedStage])

  const canonicalOffer = 'Launch Package'
  const canonicalPrice = 'from $7,500 (Recommended price, to be costed before publication)'

  return (
    <>
      <div className={styles.estimatorWrapper} id="scope-estimator">
        <div className={styles.header}>
          <div className={styles.badge}>✦ Launch Package Scope Estimator</div>
          <h2 className={styles.title}>Launch Package Timeline &amp; Scope</h2>
          <p className={styles.subtitle}>
            Configure your pre-product Launch Package focus and founder readiness within the canonical four-to-six-week delivery window at zero percent equity.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left: Interactive Controls */}
          <div className={styles.configSection}>
            {/* 1. Target Launch Track */}
            <div>
              <div className={styles.sectionLabel}>
                <span>1. Target Market &amp; Launch Focus</span>
                <span className={styles.sectionHint}>Select your category</span>
              </div>
              <div className={styles.archetypeGrid}>
                {LAUNCH_TRACKS.map((track) => {
                  const isActive = track.id === selectedTrackId
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`${styles.archetypeBtn} ${isActive ? styles.archetypeBtnActive : ''}`}
                    >
                      <div className={styles.archetypeName}>
                        <span>{track.name}</span>
                        <span className={styles.archetypeWeeks}>4 to 6w</span>
                      </div>
                      <div className={styles.archetypeDesc}>{track.desc}</div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Included Launch Package Scope */}
            <div>
              <div className={styles.sectionLabel}>
                <span>2. Included Launch Package Deliverables</span>
                <span className={styles.sectionHint}>All core deliverables included</span>
              </div>
              <div className={styles.addonsList}>
                {LAUNCH_MODULES.map((mod) => {
                  const isChecked = selectedModules.includes(mod.id)
                  return (
                    <div
                      key={mod.id}
                      onClick={() => toggleModule(mod.id)}
                      className={`${styles.addonItem} ${isChecked ? styles.addonItemActive : ''}`}
                    >
                      <div className={styles.addonLeft}>
                        <div className={`${styles.checkbox} ${isChecked ? styles.checkboxChecked : ''}`}>
                          {isChecked && '✓'}
                        </div>
                        <span className={styles.addonLabel}>{mod.label}</span>
                      </div>
                      <span className={styles.addonImpact}>{mod.weekImpact}</span>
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
              <div className={styles.resultTag}>CANONICAL DELIVERY WINDOW</div>
              <div className={styles.resultTimeline}>
                {totalWeeksMin} to {totalWeeksMax} Weeks
              </div>
              <div className={styles.resultDaysNotice}>
                {totalDaysMin} to {totalDaysMax} Calendar Days (Four to six weeks)
              </div>
            </div>

            <div className={styles.metricsRow}>
              <div className={styles.metricBox}>
                <div className={styles.metricKey}>Canonical Offer</div>
                <div className={styles.metricVal}>{canonicalOffer} (0% equity)</div>
              </div>
              <div className={styles.metricBox}>
                <div className={styles.metricKey}>Fixed Fee</div>
                <div className={styles.metricVal}>{canonicalPrice}</div>
              </div>
            </div>

            <div>
              <div className={styles.deliverablesHeading}>Included Launch Package Scope:</div>
              <ul className={styles.scopeList}>
                <li className={styles.scopeItem}>
                  <span className={styles.scopeDot}>•</span>
                  <span>{selectedTrack.focusNote}</span>
                </li>
                {LAUNCH_MODULES.map((mod) => (
                  <li key={mod.id} className={styles.scopeItem}>
                    <span className={styles.scopeDot}>✓</span>
                    <span>{mod.scopeItem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/#diagnostic-form"
              className={styles.actionBtn}
              style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
            >
              Book Your 24-Hour GTM Teardown →
            </Link>
            <div className={styles.disclaimer}>
              Pre-product founders route into the Launch Package (four to six weeks, from $7,500: Recommended price, to be costed before publication, zero percent equity) via the 24-Hour GTM Teardown under Decision Table rule (a).
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
