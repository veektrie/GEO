'use client'
import React, { useState, useEffect, useCallback } from 'react'
import styles from '../admin.module.css'

interface Triplet {
  id: number
  subject: string
  predicate: string
  object: string
  weight: number | null
  status: string | null
  project_id: string
  created_at: string
  projects: { name: string } | null
}

const STATUS_OPTIONS = ['', 'verified', 'flagged', 'orphan']

function weightColor(w: number) {
  if (w >= 0.8) return 'var(--accent)'
  if (w >= 0.5) return 'var(--warning)'
  return 'var(--danger)'
}

export default function TripletExplorer({ selectedTenant }: { selectedTenant: string }) {
  const [triplets, setTriplets] = useState<Triplet[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [actionLoading, setActionLoading] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const fetchTriplets = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({ page: String(page), size: '40' })
    if (search) params.set('q', search)
    if (statusFilter) params.set('status', statusFilter)
    if (selectedTenant) params.set('tenant', selectedTenant)
    try {
      const res = await fetch(`/api/admin/triplets?${params}`)
      const data = await res.json()
      setTriplets(data.triplets || [])
      setTotal(data.total || 0)
      setTotalPages(data.pages || 1)
    } catch {}
    setLoading(false)
  }, [page, search, statusFilter, selectedTenant])

  useEffect(() => { setPage(1) }, [search, statusFilter, selectedTenant])
  useEffect(() => { fetchTriplets() }, [fetchTriplets])

  async function updateStatus(id: number, status: string) {
    setActionLoading(id)
    await fetch('/api/admin/triplets', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    setActionLoading(null)
    setToast(`Triplet #${id} → ${status}`)
    setTimeout(() => setToast(null), 3000)
    fetchTriplets()
  }

  async function deleteTriplet(id: number) {
    setActionLoading(id)
    await fetch('/api/admin/triplets', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    setActionLoading(null)
    setToast(`Triplet #${id} deleted`)
    setTimeout(() => setToast(null), 3000)
    fetchTriplets()
  }

  return (
    <div>
      {/* Filters */}
      <div className={styles.filterRow}>
        <input
          className={styles.searchInput}
          placeholder="⌕  Search subject · predicate · object..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 220 }}
        />
        {STATUS_OPTIONS.map(s => (
          <button
            key={s || 'all'}
            className={`${styles.filterChip} ${statusFilter === s ? styles.filterChipActive : ''}`}
            onClick={() => setStatusFilter(s)}
          >
            {s || 'ALL'}
          </button>
        ))}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto', whiteSpace: 'nowrap' }}>
          {total.toLocaleString()} triplets
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className={styles.emptyState}><div className={styles.emptyMsg}>Loading triplets...</div></div>
      ) : triplets.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>⬡</div>
          <div className={styles.emptyMsg}>No triplets found. Run the extraction pipeline to populate the knowledge graph.</div>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>SUBJECT</th>
                <th>PREDICATE</th>
                <th>OBJECT</th>
                <th>WEIGHT</th>
                <th>STATUS</th>
                <th>TENANT</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {triplets.map(t => (
                <tr key={t.id}>
                  <td className={styles.triSubject}>{t.subject}</td>
                  <td className={styles.triPredicate}>{t.predicate}</td>
                  <td className={styles.triObject}>{t.object}</td>
                  <td>
                    <div className={styles.weightBar}>
                      <div className={styles.weightTrack}>
                        <div
                          className={styles.weightFill}
                          style={{ width: `${(t.weight || 0) * 100}%`, background: weightColor(t.weight || 0) }}
                        />
                      </div>
                      <span className={styles.weightNum}>{((t.weight || 0)).toFixed(2)}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${
                      t.status === 'verified' ? styles.sVerified :
                      t.status === 'flagged'  ? styles.sFlagged  :
                      t.status === 'orphan'   ? styles.sOrphan   : styles.sPending
                    }`}>
                      {t.status || 'unset'}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                    {t.projects?.name || '—'}
                  </td>
                  <td>
                    <div className={styles.actionsCell}>
                      {t.status !== 'verified' && (
                        <button
                          className={`${styles.actionBtn} ${styles.drillBtn}`}
                          disabled={actionLoading === t.id}
                          onClick={() => updateStatus(t.id, 'verified')}
                        >✓ Verify</button>
                      )}
                      {t.status !== 'flagged' && (
                        <button
                          className={`${styles.actionBtn} ${styles.vampireBtn}`}
                          disabled={actionLoading === t.id}
                          onClick={() => updateStatus(t.id, 'flagged')}
                        >⚑ Flag</button>
                      )}
                      <button
                        className={styles.actionBtn}
                        disabled={actionLoading === t.id}
                        onClick={() => deleteTriplet(t.id)}
                        style={{ color: 'var(--text-muted)' }}
                      >✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button className={styles.pageBtn} disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button className={styles.pageBtn} disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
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
