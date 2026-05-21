'use client'
import React, { useState, useEffect, useCallback } from 'react'
import styles from '../admin.module.css'

interface Orphan {
  id: number
  name: string
  type: string
  project_id: string
  created_at: string
  projects: { name: string } | null
}

interface LinkModal { orphan: Orphan; subject: string; predicate: string; object: string }

function relTime(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

export default function OrphanDetector({
  selectedTenant, onCountChange
}: { selectedTenant: string; onCountChange: (n: number) => void }) {
  const [orphans, setOrphans] = useState<Orphan[]>([])
  const [loading, setLoading] = useState(true)
  const [linkModal, setLinkModal] = useState<LinkModal | null>(null)
  const [actionId, setActionId] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const fetchOrphans = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (selectedTenant) params.set('tenant', selectedTenant)
    try {
      const res = await fetch(`/api/admin/orphans?${params}`)
      const data = await res.json()
      const o = data.orphans || []
      setOrphans(o)
      onCountChange(o.length)
    } catch {}
    setLoading(false)
  }, [selectedTenant, onCountChange])

  useEffect(() => { fetchOrphans() }, [fetchOrphans])

  async function doAction(orphan: Orphan, action: string) {
    setActionId(orphan.id)
    await fetch('/api/admin/orphans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entityId: orphan.id, action }),
    })
    setActionId(null)
    setToast(action === 'queue' ? `"${orphan.name}" queued for linker agent` : `"${orphan.name}" deleted`)
    setTimeout(() => setToast(null), 3000)
    fetchOrphans()
  }

  async function submitLink() {
    if (!linkModal) return
    setActionId(linkModal.orphan.id)
    await fetch('/api/admin/orphans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entityId: linkModal.orphan.id,
        action: 'link',
        subject: linkModal.subject,
        predicate: linkModal.predicate,
        object: linkModal.object,
        projectId: linkModal.orphan.project_id,
      }),
    })
    setActionId(null)
    setLinkModal(null)
    setToast(`"${linkModal.orphan.name}" linked successfully`)
    setTimeout(() => setToast(null), 3000)
    fetchOrphans()
  }

  if (loading) return <div className={styles.emptyState}><div className={styles.emptyMsg}>Scanning for orphan nodes...</div></div>

  if (orphans.length === 0) return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>⬡</div>
      <div className={styles.emptyMsg}>No orphan nodes detected. Graph integrity is healthy.</div>
    </div>
  )

  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warning)', marginBottom: 16 }}>
        ⚠ {orphans.length} ORPHAN NODE{orphans.length !== 1 ? 'S' : ''} DETECTED — entities with zero relationships
      </div>

      <div className={styles.orphanGrid}>
        {orphans.map(o => (
          <div
            key={o.id}
            className={styles.orphanCard}
            style={{
              boxShadow: '0 0 16px rgba(239, 68, 68, 0.12), inset 0 0 8px rgba(239, 68, 68, 0.04)',
              borderColor: 'rgba(239, 68, 68, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div className={styles.orphanType}>{o.type || 'ENTITY'}</div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                fontWeight: 600,
                color: '#ff6b6b',
                background: 'rgba(255, 107, 107, 0.08)',
                padding: '2px 6px',
                borderRadius: 2,
                border: '1px solid rgba(255, 107, 107, 0.2)',
                letterSpacing: '0.05em'
              }}>
                0 DEGREE CENTRALITY
              </div>
            </div>
            <div className={styles.orphanName}>{o.name}</div>
            <div className={styles.orphanMeta}>
              {o.projects?.name || '—'} · #{o.id} · {relTime(o.created_at)}
            </div>
            <div className={styles.orphanBtns}>
              <button
                className={`${styles.orphanBtn} ${styles.orphanBtnAccent}`}
                disabled={actionId === o.id}
                onClick={() => setLinkModal({ orphan: o, subject: o.name, predicate: '', object: '' })}
              >⟶ Link</button>
              <button
                className={styles.orphanBtn}
                disabled={actionId === o.id}
                onClick={() => doAction(o, 'queue')}
              >⏎ Queue</button>
              <button
                className={`${styles.orphanBtn} ${styles.orphanBtnDanger}`}
                disabled={actionId === o.id}
                onClick={() => doAction(o, 'delete')}
              >✕ Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Link Modal */}
      {linkModal && (
        <div className={styles.modalOverlay} onClick={() => setLinkModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>⟶ Manually Link Node</div>
            <div className={styles.modalBody}>
              Create a semantic relationship for <strong>{linkModal.orphan.name}</strong>
            </div>
            <label className={styles.linkModalLabel}>Subject</label>
            <input className={styles.linkModalInput} value={linkModal.subject}
              onChange={e => setLinkModal(m => m ? { ...m, subject: e.target.value } : m)} />
            <label className={styles.linkModalLabel}>Predicate (e.g. located_in, serves, competes_with)</label>
            <input className={styles.linkModalInput} placeholder="e.g. serves" value={linkModal.predicate}
              onChange={e => setLinkModal(m => m ? { ...m, predicate: e.target.value } : m)} />
            <label className={styles.linkModalLabel}>Object</label>
            <input className={styles.linkModalInput} placeholder="e.g. Lagos Market" value={linkModal.object}
              onChange={e => setLinkModal(m => m ? { ...m, object: e.target.value } : m)} />
            <div className={styles.modalActions}>
              <button className={styles.modalCancel} onClick={() => setLinkModal(null)}>Cancel</button>
              <button
                className={styles.approveBtn}
                disabled={!linkModal.predicate || !linkModal.object || actionId === linkModal.orphan.id}
                onClick={submitLink}
              >Create Relationship</button>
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
