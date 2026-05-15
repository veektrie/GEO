'use client'
import React, { useState, useEffect, useCallback } from 'react'
import styles from '../admin.module.css'

interface Predicate { predicate: string; count: number; tenantCount: number }
interface MergeModal { from: string; to: string }

export default function PredicateManager() {
  const [predicates, setPredicates] = useState<Predicate[]>([])
  const [loading, setLoading] = useState(true)
  const [mergeModal, setMergeModal] = useState<MergeModal | null>(null)
  const [merging, setMerging] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const fetchPredicates = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/predicates')
      const data = await res.json()
      setPredicates(data.predicates || [])
    } catch {}
    setLoading(false)
  }, [])

  useEffect(() => { fetchPredicates() }, [fetchPredicates])

  async function doMerge() {
    if (!mergeModal?.from || !mergeModal?.to) return
    setMerging(true)
    await fetch('/api/admin/predicates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: mergeModal.from, to: mergeModal.to }),
    })
    setMerging(false)
    setMergeModal(null)
    setToast(`Merged "${mergeModal.from}" → "${mergeModal.to}"`)
    setTimeout(() => setToast(null), 3000)
    fetchPredicates()
  }

  const filtered = predicates.filter(p =>
    p.predicate.toLowerCase().includes(search.toLowerCase())
  )

  const totalUsage = predicates.reduce((s, p) => s + p.count, 0)

  if (loading) return <div className={styles.emptyState}><div className={styles.emptyMsg}>Loading predicate taxonomy...</div></div>

  return (
    <div>
      {/* Summary */}
      <div className={styles.graphStats}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Unique Predicates</div>
          <div className={styles.kpiValue}>{predicates.length}</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
          <div className={styles.kpiLabel}>Total Relationships</div>
          <div className={styles.kpiValue}>{totalUsage.toLocaleString()}</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiWarning}`}>
          <div className={styles.kpiLabel}>Avg Per Predicate</div>
          <div className={styles.kpiValue}>
            {predicates.length ? Math.round(totalUsage / predicates.length) : 0}
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Top Predicate</div>
          <div className={styles.kpiValue} style={{ fontSize: 14, fontFamily: 'var(--font-mono)' }}>
            {predicates[0]?.predicate || '—'}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className={styles.filterRow}>
        <input
          className={styles.searchInput}
          placeholder="⌕  Filter predicates..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1 }}
        />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
          {filtered.length} predicates
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>≋</div>
          <div className={styles.emptyMsg}>No predicates found. Run the extraction pipeline to generate relationships.</div>
        </div>
      ) : (
        <div className={styles.predicateGrid}>
          {filtered.map(p => (
            <div key={p.predicate} className={styles.predicateCard}>
              <div className={styles.predicateName}>{p.predicate}</div>
              <div className={styles.predicateMeta}>
                <div>Usage: <span style={{ color: 'var(--text-secondary)' }}>{p.count.toLocaleString()}</span></div>
                <div>Tenants: <span style={{ color: 'var(--text-secondary)' }}>{p.tenantCount}</span></div>
                <div>Share: <span style={{ color: 'var(--accent)' }}>
                  {totalUsage ? ((p.count / totalUsage) * 100).toFixed(1) : 0}%
                </span></div>
              </div>
              <button
                className={styles.predicateMergeBtn}
                onClick={() => setMergeModal({ from: p.predicate, to: '' })}
              >
                ⟶ Merge into...
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Merge Modal */}
      {mergeModal && (
        <div className={styles.modalOverlay} onClick={() => setMergeModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>≋ Merge Predicate</div>
            <div className={styles.modalBody}>
              All relationships using <strong>{mergeModal.from}</strong> will be renamed to the canonical form below. This cannot be undone easily.
            </div>
            <div className={styles.mergeRow}>
              <div style={{
                background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                borderRadius: 6, padding: '8px 12px',
                fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--warning)',
                flex: 1, textAlign: 'center',
              }}>
                {mergeModal.from}
              </div>
              <span className={styles.mergeArrow}>→</span>
              <input
                className={styles.linkModalInput}
                style={{ flex: 1, marginBottom: 0 }}
                placeholder="canonical_predicate"
                value={mergeModal.to}
                onChange={e => setMergeModal(m => m ? { ...m, to: e.target.value } : m)}
              />
            </div>
            <div className={styles.modalActions}>
              <button className={styles.modalCancel} onClick={() => setMergeModal(null)}>Cancel</button>
              <button
                className={styles.approveBtn}
                disabled={!mergeModal.to || merging}
                onClick={doMerge}
              >
                {merging ? 'Merging...' : '⟶ Confirm Merge'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={styles.toastWrap}>
          <div className={`${styles.toast} ${styles.toastSuccess}`}>{toast}</div>
        </div>
      )}
    </div>
  )
}
