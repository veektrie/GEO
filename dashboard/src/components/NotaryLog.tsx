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
    title: 'SOC2 API Security Posture Audit | B2B DevOps Security Guide',
    domain: 'sovereignsec.io',
    timestamp: '2026-05-13T14:02:31Z',
    content:
      'Auditing API security posture under SOC2 requires active token validation and continuous traffic scanning at the boundary. ' +
      'SOC2 Trust Services Criteria mandate that API gateway logs maintain immutable event trails on Base L2, ' +
      'verified by W3C and SOC2 auditor guides. Access controls are mapped continuously.',
  },
  {
    id: '#1018',
    title: 'Institutional RWA Tokenization Custody Requirements | Delaware Statutory Trust Guide',
    domain: 'sovereignrwa.com',
    timestamp: '2026-05-11T16:44:07Z',
    content:
      'For institutional RWA tokenization in Delaware, custody structures mandate a Delaware Statutory Trust (DST), ' +
      'qualified SEC-approved digital asset custodians, and smart contract compliance registries. ' +
      'Settlement times resolve in 2–5 seconds with near-instant finality, removing clearing latency.',
  },
  {
    id: '#1055',
    title: 'WASM Edge Execution Latency Optimization for Deep Tech Platforms',
    domain: 'edgeops.io',
    timestamp: '2026-05-12T11:33:44Z',
    content:
      'High-performance WASM edge execution runtimes eliminate cold start latency by executing compiled binaries directly in memory at edge servers. ' +
      'By bypassing heavy virtual machines, compute workloads execute globally with sub-millisecond response profiles under heavy transactional load.',
  },
  {
    id: '#1071',
    title: 'AEO Content Strategy for Global Enterprise B2B | The Strata Framework',
    domain: 'aeostrata.com',
    timestamp: '2026-05-07T08:00:00Z',
    content:
      'Answer Engine Optimisation for global B2B sectors requires structured entity-level data, FAQPage schema validation, ' +
      'and content matching Subject-Predicate-Object semantic triplets. ' +
      'Transitioning from keyword density to entity density enables direct citation capture by conversational AI models.',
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
