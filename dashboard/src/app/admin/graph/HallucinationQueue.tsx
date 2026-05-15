'use client'
import React, { useState, useEffect, useCallback } from 'react'
import styles from '../admin.module.css'

interface Flag {
  id: number
  model_a_claim: string
  model_b_claim: string
  model_a_provider: string
  model_b_provider: string
  status: string
  created_at: string
  relationship_id: number | null
  relationships: {
    subject: string
    predicate: string
    object: string
    project_id: string
    projects: { name: string } | null
  } | null
}

export default function HallucinationQueue({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [flags, setFlags] = useState<Flag[]>([])
  const [loading, setLoading] = useState(true)
  const [resolving, setResolving] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const fetch_ = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/hallucinations')
      const data = await res.json()
      const f = data.flags || []
      setFlags(f)
      onCountChange(f.length)
    } catch {}
    setLoading(false)
  }, [onCountChange])

  useEffect(() => { fetch_() }, [fetch_])

  async function resolve(id: number, action: string, relId: number | null) {
    setResolving(id)
    await fetch('/api/admin/hallucinations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action, relId }),
    })
    setResolving(null)
    const msg = action === 'delete_both' ? 'Both versions deleted' : `Approved ${action === 'approve_a' ? 'Model A' : 'Model B'}`
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
    fetch_()
  }

  if (loading) return <div className={styles.emptyState}><div className={styles.emptyMsg}>Loading flags...</div></div>

  if (flags.length === 0) return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>✅</div>
      <div className={styles.emptyMsg}>No hallucination flags pending. The knowledge graph is clean.</div>
    </div>
  )

  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>
        {flags.length} CONFLICT{flags.length !== 1 ? 'S' : ''} PENDING REVIEW
      </div>

      {flags.map(flag => {
        const rel = flag.relationships
        return (
          <div key={flag.id} className={styles.halluCard}>
            <div className={styles.halluHeader}>
              <div className={styles.halluTriplet}>
                {rel ? (
                  <>
                    <span className={styles.triSubject}>{rel.subject}</span>
                    <span style={{ color: 'var(--text-muted)' }}>→</span>
                    <span className={styles.triPredicate}>{rel.predicate}</span>
                    <span style={{ color: 'var(--text-muted)' }}>→</span>
                    <span className={styles.triObject}>{rel.object}</span>
                  </>
                ) : <span style={{ color: 'var(--text-muted)' }}>Triplet #{flag.relationship_id}</span>}
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {rel?.projects?.name && (
                  <span className={`${styles.statusBadge} ${styles.sPending}`}>{rel.projects.name}</span>
                )}
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                  #{flag.id}
                </span>
              </div>
            </div>

            <div className={styles.halluBody}>
              <div className={styles.halluSide}>
                <div className={styles.halluSideLabel}>
                  Model A · {flag.model_a_provider || 'Unknown'}
                </div>
                <div className={styles.halluClaim}>{flag.model_a_claim || '—'}</div>
              </div>
              <div className={styles.halluSide}>
                <div className={styles.halluSideLabel}>
                  Model B · {flag.model_b_provider || 'Unknown'}
                </div>
                <div className={styles.halluClaim}>{flag.model_b_claim || '—'}</div>
              </div>
            </div>

            <div className={styles.halluActions}>
              <button
                className={styles.approveBtn}
                disabled={resolving === flag.id}
                onClick={() => resolve(flag.id, 'approve_a', flag.relationship_id)}
              >
                ✅ Keep Model A
              </button>
              <button
                className={styles.approveBtn}
                disabled={resolving === flag.id}
                onClick={() => resolve(flag.id, 'approve_b', flag.relationship_id)}
              >
                ✅ Keep Model B
              </button>
              <button
                className={styles.deleteBtn}
                disabled={resolving === flag.id}
                onClick={() => resolve(flag.id, 'delete_both', flag.relationship_id)}
              >
                🗑 Delete Both
              </button>
              {resolving === flag.id && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>Resolving...</span>
              )}
            </div>
          </div>
        )
      })}

      {toast && (
        <div className={styles.toastWrap}>
          <div className={`${styles.toast} ${styles.toastSuccess}`}>{toast}</div>
        </div>
      )}
    </div>
  )
}
