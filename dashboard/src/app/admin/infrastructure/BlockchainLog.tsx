'use client'
import React from 'react'
import styles from '../admin.module.css'

export default function BlockchainLog({ anchors }: { anchors: any[] }) {
  if (!anchors || anchors.length === 0) {
    return (
      <div className={styles.card} style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
        No blockchain anchors found. Deployments must complete successfully before anchoring.
      </div>
    )
  }

  return (
    <div className={styles.card} style={{ padding: 0, overflowX: 'auto' }}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Article</th>
            <th>Chain</th>
            <th>Content Hash (SHA-256)</th>
            <th>TXID</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Anchored At</th>
          </tr>
        </thead>
        <tbody>
          {anchors.map((a: any) => (
            <tr key={a.id}>
              <td style={{ fontWeight: 500, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {a.published_articles?.title || `Article #${a.article_id}`}
              </td>
              <td><span className={styles.statusBadge}>{a.chain.toUpperCase()}</span></td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                {a.content_hash.substring(0, 16)}...
              </td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)' }}>
                {a.txid ? `${a.txid.substring(0, 10)}...` : 'pending'}
              </td>
              <td>
                <span className={styles.statusBadge} style={{ background: a.status === 'confirmed' ? 'rgba(0,255,148,0.1)' : 'rgba(245,158,11,0.1)', color: a.status === 'confirmed' ? 'var(--accent)' : 'var(--warning)' }}>
                  {a.status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
                </span>
              </td>
              <td style={{ textAlign: 'right', color: 'var(--text-muted)', fontSize: 13 }}>
                {new Date(a.anchored_at).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
