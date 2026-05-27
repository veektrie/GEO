'use client'
import React, { useState, useEffect } from 'react'
import styles from '../admin.module.css'

interface Clash {
  id: number
  subject: string
  predicate: string
  object: string
  confidence: number
  source_fragment: string
  alternative: {
    predicate: string
    object: string
    confidence: number
  }
}

export default function TriangulationAuditor() {
  const [clashes, setClashes] = useState<Clash[]>([])
  const [loading, setLoading] = useState(true)
  const [resolvingId, setResolvingId] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  async function loadClashes() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/graph/clashes')
      if (res.ok) {
        const data = await res.json()
        setClashes(data.clashes || [])
      }
    } catch (err) {
      console.error('Failed to load clashing triplets:', err)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadClashes()
  }, [])

  async function handleResolve(relationshipId: number, choice: 'keep' | 'delete' | 'alternative', altObj?: string, altConf?: number) {
    setResolvingId(relationshipId)
    try {
      const res = await fetch('/api/admin/graph/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          relationship_id: relationshipId,
          choice,
          alternative_object: altObj || null,
          alternative_confidence: altConf || 1.0
        })
      })
      if (res.ok) {
        setToast(`Clash resolved successfully: ${choice.toUpperCase()}`)
        setTimeout(() => setToast(null), 3000)
        loadClashes()
      } else {
        alert('Failed to resolve graph clash.')
      }
    } catch {
      alert('Error connecting to backend.')
    }
    setResolvingId(null)
  }

  if (loading) return <div className={styles.emptyState}><div className={styles.emptyMsg}>Loading conflicting triplets...</div></div>

  if (clashes.length === 0) return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>🛡️</div>
      <div className={styles.emptyMsg}>All localized knowledge graph triplets are fully verified. No clashing assertions.</div>
    </div>
  )

  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>
        {clashes.length} ADVERSARIAL CONFLICT{clashes.length !== 1 ? 'S' : ''} PENDING DECISION
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {clashes.map(c => (
          <div key={c.id} className={styles.halluCard} style={{ borderLeft: '3px solid var(--accent)' }}>
            <div className={styles.halluHeader}>
              <div className={styles.halluTriplet}>
                <span className={styles.triSubject}>{c.subject}</span>
                <span style={{ color: 'var(--text-muted)' }}>→</span>
                <span className={styles.triPredicate}>{c.predicate}</span>
                <span style={{ color: 'var(--text-muted)' }}>→</span>
                <span className={styles.triObject}>{c.object}</span>
              </div>
              <span className={`${styles.statusBadge} ${styles.sPending}`}>Confidence: {c.confidence}</span>
            </div>

            <div className={styles.halluBody} style={{ gap: 20 }}>
              <div className={styles.halluSide}>
                <div className={styles.halluSideLabel}>Asserted Model Triplet (Primary)</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-primary)', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 6, padding: '12px 16px' }}>
                  <span>{c.subject} ➔ {c.predicate} ➔ {c.object}</span>
                  <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{c.confidence}</span>
                </div>
              </div>

              <div className={styles.halluSide}>
                <div className={styles.halluSideLabel}>Alternative Extracted Relation (Candidate)</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 6, padding: '12px 16px' }}>
                  <span>{c.subject} ➔ {c.alternative.predicate} ➔ {c.alternative.object}</span>
                  <span style={{ color: 'var(--info)', fontFamily: 'var(--font-mono)' }}>{c.alternative.confidence}</span>
                </div>
              </div>
            </div>

            {c.source_fragment && (
              <div style={{
                marginTop: 16,
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.01)',
                border: '1px dashed var(--border)',
                borderRadius: 6,
                fontSize: 12,
                lineHeight: 1.5,
                color: 'var(--text-muted)'
              }}>
                <span style={{ fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>CRAWLED EVIDENCE CONTEXT:</span>
                "{c.source_fragment}"
              </div>
            )}

            <div className={styles.halluActions} style={{ marginTop: 20 }}>
              <button
                className={styles.approveBtn}
                disabled={resolvingId === c.id}
                onClick={() => handleResolve(c.id, 'keep')}
              >
                ✅ Accept Primary
              </button>
              <button
                className={styles.approveBtn}
                disabled={resolvingId === c.id}
                style={{ borderColor: 'var(--info)', color: 'var(--info)' }}
                onClick={() => handleResolve(c.id, 'alternative', c.alternative.object, c.alternative.confidence)}
              >
                ⚓ Accept Candidate
              </button>
              <button
                className={styles.deleteBtn}
                disabled={resolvingId === c.id}
                onClick={() => handleResolve(c.id, 'delete')}
              >
                🗑 Purge Triplet
              </button>
              {resolvingId === c.id && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>Anchoring...</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {toast && (
        <div className={styles.toastWrap}>
          <div className={`${styles.toast} ${styles.toastSuccess}`}>{toast}</div>
        </div>
      )}
    </div>
  )
}
