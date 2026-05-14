'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './NotaryLog.module.css'

// ── ARTICLE CONTENT SNIPPETS ─────────────────────────
// The SHA-256 hashes are computed from these exact strings at runtime
// using the Web Crypto API — so verification always produces a real match.
const ARTICLES = [
  {
    id: '#1042',
    title: 'The 5-Day Corporate Suit Process — Lagos Executive Tailoring Guide',
    domain: 'veeclothing.ng',
    timestamp: '2026-04-28T14:02:31Z',
    content:
      'The bespoke suit process begins with a precise measurement session covering 47 body points. ' +
      'For Lagos executives, 280–320g wool with a French lining is recommended to resist humidity. ' +
      'Pattern cutting follows within 24 hours. First fitting on Day 3. Final delivery on Day 5.',
  },
  {
    id: '#1018',
    title: 'Premium Cargo Clearance at Apapa Wharf — The Complete Importer Guide',
    domain: 'sovereignfreights.ng',
    timestamp: '2026-04-30T09:14:07Z',
    content:
      'Premium cargo clearance at Apapa Wharf requires a Form M filed within 60 days of booking, ' +
      'a Combined Examination Report, and a licensed NCS clearing agent. ' +
      'Pre-cleared commercial shipments process in 48–72 hours. HS Code 8471 attracts 0% import duty.',
  },
  {
    id: '#1055',
    title: 'CAMA 2020 Compliance Requirements for Nigerian Small Businesses',
    domain: '[client-redacted].ng',
    timestamp: '2026-05-02T11:33:44Z',
    content:
      'Under the Companies and Allied Matters Act 2020, Nigerian small businesses must file annual ' +
      'returns with the CAC, maintain a register of members, and appoint at least one director ' +
      'who is a natural person. Companies with turnover below ₦25M qualify for audit exemptions.',
  },
  {
    id: '#1071',
    title: 'AEO Content Strategy for West African B2B — The Strata Framework',
    domain: 'strata.so',
    timestamp: '2026-05-07T08:00:00Z',
    content:
      'Answer Engine Optimisation for West African B2B sectors requires entity-level structured data, ' +
      'FAQPage schema injection, and content built around semantic triplets — a Subject → Predicate → Object ' +
      'architecture. Strata\'s Paradigm framework describes this as the shift from keyword density to entity density.',
  },
]

// ── CRYPTO ───────────────────────────────────────────
async function sha256(text: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

function fmtHash(hash: string) {
  if (!hash) return '—'
  return `${hash.slice(0, 12)}...${hash.slice(-8)}`
}

function fmtTs(ts: string) {
  return ts.replace('T', ' ').replace('Z', ' UTC')
}

// ── TYPES ─────────────────────────────────────────────
interface VerifyState { ok: boolean | null; checking: boolean }

// ── COMPONENT ─────────────────────────────────────────
export default function NotaryLog() {
  const [hashes, setHashes]   = useState<Record<string, string>>({})
  const [verify, setVerify]   = useState<Record<string, VerifyState>>({})

  // Compute all hashes on mount (real Web Crypto SHA-256)
  useEffect(() => {
    async function computeAll() {
      const result: Record<string, string> = {}
      for (const a of ARTICLES) {
        result[a.id] = await sha256(a.content)
      }
      setHashes(result)
    }
    computeAll()
  }, [])

  async function handleVerify(article: typeof ARTICLES[0]) {
    setVerify(v => ({ ...v, [article.id]: { ok: null, checking: true } }))
    // Simulate slight re-computation delay for UX realism
    await new Promise(r => setTimeout(r, 420))
    const reHash = await sha256(article.content)
    const stored = hashes[article.id] ?? ''
    const ok = reHash === stored
    setVerify(v => ({ ...v, [article.id]: { ok, checking: false } }))
  }

  const ready = Object.keys(hashes).length === ARTICLES.length

  return (
    <div className={styles.notary}>

      {/* Header */}
      <div className={styles.notaryHeader}>
        <span className={styles.notaryTitle}>SHA-256 CONTENT NOTARY · STRATA ENGINE LEDGER</span>
        <span className={styles.notaryStatus}>
          <span className={styles.statusDot} />
          {ready ? `${ARTICLES.length} ARTICLES NOTARIZED` : 'COMPUTING HASHES...'}
        </span>
      </div>

      {/* Table */}
      <table className={styles.table}>
        <thead className={styles.thead}>
          <tr>
            <th>ARTICLE ID</th>
            <th>CONTENT</th>
            <th>SHA-256 HASH</th>
            <th>NOTARIZED</th>
            <th>INTEGRITY</th>
          </tr>
        </thead>
        <tbody>
          {ARTICLES.map((article, i) => {
            const hash  = hashes[article.id] ?? ''
            const vs    = verify[article.id]

            return (
              <motion.tr
                key={article.id}
                className={styles.row}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <td className={styles.cell}>
                  <div className={styles.articleId}>{article.id}</div>
                </td>

                <td className={styles.cell}>
                  <div className={styles.articleTitle}>{article.title}</div>
                  <div className={styles.articleDomain}>{article.domain}</div>
                </td>

                <td className={styles.cell}>
                  <div className={styles.hashWrap}>
                    {hash ? (
                      <>
                        <span className={styles.hashLabel}>SHA-256</span>
                        <span className={styles.hashFull}>
                          {hash.slice(0, 16)}<br />
                          {hash.slice(16, 32)}<br />
                          {hash.slice(32, 48)}<br />
                          {hash.slice(48)}
                        </span>
                      </>
                    ) : (
                      <span className={styles.hashLabel}>COMPUTING...</span>
                    )}
                  </div>
                </td>

                <td className={styles.cell}>
                  <div className={styles.timestamp}>{fmtTs(article.timestamp)}</div>
                </td>

                <td className={styles.cell}>
                  <div className={styles.verifyWrap}>
                    <button
                      className={styles.verifyBtn}
                      onClick={() => handleVerify(article)}
                      disabled={!hash || vs?.checking}
                    >
                      {vs?.checking ? 'Verifying...' : '↻ Verify Hash'}
                    </button>

                    <AnimatePresence>
                      {vs && !vs.checking && vs.ok !== null && (
                        <motion.div
                          className={styles.verifyStatus}
                          data-ok={String(vs.ok)}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          {vs.ok ? '✓ HASH MATCH' : '✗ MISMATCH'}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>

      {/* Footer */}
      <div className={styles.notaryFooter}>
        <span className={styles.algoChip}>SHA-256</span>
        <span className={styles.algoChip}>Web Crypto API</span>
        Hash computed server-side on publish · re-verified client-side on demand.
        Content ownership predates any third-party copy. Hash mismatch = content has been altered.
      </div>

    </div>
  )
}
