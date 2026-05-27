'use client'
import React, { useState, useEffect, useCallback } from 'react'
import styles from '../admin.module.css'
import TripletExplorer from './TripletExplorer'
import TriangulationAuditor from './TriangulationAuditor'
import HallucinationQueue from './HallucinationQueue'
import OrphanDetector from './OrphanDetector'
import GraphViz from './GraphViz'
import PredicateManager from './PredicateManager'

const TABS = [
  { id: 'triplets',      label: '⬡ Triplet Explorer' },
  { id: 'triangulation', label: '⚔ Triangulation Auditor' },
  { id: 'hallucinations',label: '⚠ Hallucination Queue' },
  { id: 'orphans',       label: '◈ Orphan Nodes' },
  { id: 'graph',         label: '⬢ Graph Network' },
  { id: 'predicates',    label: '≋ Predicate Taxonomy' },
]

export default function GraphAuditorPage() {
  const [activeTab, setActiveTab] = useState('triplets')
  const [projects, setProjects] = useState<{ id: string; name: string }[]>([])
  const [selectedTenant, setSelectedTenant] = useState('')
  const [halluCount, setHalluCount] = useState(0)
  const [orphanCount, setOrphanCount] = useState(0)

  useEffect(() => {
    fetch('/api/admin/tenants')
      .then(r => r.json())
      .then(d => setProjects((d.tenants || []).map((t: any) => ({ id: t.id, name: t.name }))))
      .catch(() => {})
  }, [])

  return (
    <div>
      {/* Header */}
      <div className={styles.sectionHeader} style={{ marginBottom: 20 }}>
        <div>
          <div className={styles.sectionTitle}>Knowledge Graph Auditor</div>
          <div className={styles.sectionSub}>
            SEMANTIC TRUTH MACHINE · {halluCount > 0 && <span style={{ color: 'var(--danger)' }}>{halluCount} FLAGS PENDING · </span>}
            {orphanCount > 0 && <span style={{ color: 'var(--warning)' }}>{orphanCount} ORPHANS · </span>}
            LIVE
          </div>
        </div>
        <select
          className={styles.filterSelect}
          value={selectedTenant}
          onChange={e => setSelectedTenant(e.target.value)}
        >
          <option value="">All Tenants</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* Tabs */}
      <div className={styles.graphPageTabs}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${activeTab === t.id ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Panels */}
      {activeTab === 'triplets' && (
        <TripletExplorer selectedTenant={selectedTenant} />
      )}
      {activeTab === 'triangulation' && (
        <TriangulationAuditor />
      )}
      {activeTab === 'hallucinations' && (
        <HallucinationQueue onCountChange={setHalluCount} />
      )}
      {activeTab === 'orphans' && (
        <OrphanDetector selectedTenant={selectedTenant} onCountChange={setOrphanCount} />
      )}
      {activeTab === 'graph' && (
        <GraphViz selectedTenant={selectedTenant} projects={projects} />
      )}
      {activeTab === 'predicates' && (
        <PredicateManager />
      )}
    </div>
  )
}
