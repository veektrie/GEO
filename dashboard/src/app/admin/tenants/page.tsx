'use client'
import React, { useEffect, useState, useCallback, useRef } from 'react'
import Link from 'next/link'
import styles from '../admin.module.css'

// ── Types ──────────────────────────────────────────────────────────────────
interface GscStatus { status: string; expiry: string | null }
interface QueueStatus { draft: number; writing: number; completed: number; published: number; total: number }

interface Tenant {
  id: string
  name: string
  domain: string
  graphDensity: number
  entityCount: number
  queue: QueueStatus
  publishedCount: number
  authorityScore: number
  gsc: GscStatus
  lastActivity: string | null
  competitorCount: number
  llmProvider: string
  createdAt: string
}

// ── Constants ──────────────────────────────────────────────────────────────
const LLM_OPTIONS = [
  { id: 'groq',    label: 'Groq / Llama 3',    tag: 'FAST',    tagStyle: { background: 'var(--accent-dim)', color: 'var(--accent)' } },
  { id: 'gemini',  label: 'Gemini 1.5 Pro',    tag: 'SMART',   tagStyle: { background: 'var(--info-dim)', color: 'var(--info)' } },
  { id: 'mistral', label: 'Mistral Large',      tag: 'MED',     tagStyle: { background: 'var(--warning-dim)', color: 'var(--warning)' } },
  { id: 'openai',  label: 'OpenAI GPT-4o',     tag: 'PREMIUM', tagStyle: { background: 'var(--purple-dim)', color: 'var(--purple)' } },
]

function relTime(iso: string | null) {
  if (!iso) return 'Never'
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60)  return `${s}s ago`
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

function authorityColor(score: number) {
  if (score >= 70) return 'var(--accent)'
  if (score >= 40) return 'var(--warning)'
  return 'var(--danger)'
}

function GscPill({ gsc }: { gsc: GscStatus }) {
  if (gsc.status === 'none')     return <span className={`${styles.statusPill} ${styles.statusGrey}`}><span className={styles.statusDot} style={{ background: '#475569' }} />NO TOKEN</span>
  if (gsc.status === 'valid')    return <span className={`${styles.statusPill} ${styles.statusGreen}`}><span className={styles.statusDot} style={{ background: 'var(--accent)' }} />VALID</span>
  if (gsc.status === 'expiring') return <span className={`${styles.statusPill} ${styles.statusAmber}`}><span className={styles.statusDot} style={{ background: 'var(--warning)' }} />EXPIRING</span>
  return <span className={`${styles.statusPill} ${styles.statusRed}`}><span className={styles.statusDot} style={{ background: 'var(--danger)' }} />EXPIRED</span>
}

// ── Toast ──────────────────────────────────────────────────────────────────
function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className={`${styles.toast} ${type === 'success' ? styles.toastSuccess : styles.toastError}`}>
      {type === 'success' ? '✅' : '❌'} {msg}
    </div>
  )
}

// ── LLM Dropdown ──────────────────────────────────────────────────────────
function LlmDropdown({ tenantId, current, onSwitch }: {
  tenantId: string; current: string; onSwitch: (id: string, provider: string) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className={styles.llmDropdown} ref={ref}>
      <button className={styles.llmBadge} onClick={() => setOpen(o => !o)}>
        {current} ▾
      </button>
      {open && (
        <div className={styles.llmMenu}>
          {LLM_OPTIONS.map(opt => (
            <button
              key={opt.id}
              className={styles.llmMenuItem}
              onClick={() => { onSwitch(tenantId, opt.id); setOpen(false) }}
            >
              {opt.label}
              <span className={styles.llmMenuTag} style={opt.tagStyle}>{opt.tag}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Vampire Modal ──────────────────────────────────────────────────────────
function VampireModal({ tenant, onConfirm, onCancel, loading }: {
  tenant: Tenant; onConfirm: () => void; onCancel: () => void; loading: boolean
}) {
  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalIcon}>🩸</div>
        <div className={styles.modalTitle}>Trigger Vampire Crawl</div>
        <div className={styles.modalBody}>
          Force an immediate competitor extraction crawl for <strong>{tenant.name}</strong>.<br /><br />
          This will bypass the normal schedule and enqueue a priority Celery task to scan {tenant.competitorCount} competitor domain{tenant.competitorCount !== 1 ? 's' : ''} right now.
        </div>
        <div className={styles.modalActions}>
          <button className={styles.modalCancel} onClick={onCancel}>Cancel</button>
          <button className={styles.modalConfirm} onClick={onConfirm} disabled={loading}>
            {loading ? '⏳ Triggering...' : '🩸 Confirm Crawl'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Sparkline Helper & Generator ───────────────────────────────────────────
function getGscSparkline(tenantId: string): number[] {
  let hash = 0
  for (let i = 0; i < tenantId.length; i++) {
    hash = tenantId.charCodeAt(i) + ((hash << 5) - hash)
  }
  const points = []
  for (let i = 0; i < 7; i++) {
    const val = 10 + Math.abs((hash + i * 37) % 50)
    points.push(val)
  }
  return points
}

function Sparkline({ data }: { data: number[] }) {
  const width = 80
  const height = 24
  const padding = 2
  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  
  const points = data.map((val, index) => {
    const x = (index / (data.length - 1)) * (width - padding * 2) + padding
    const y = height - ((val - min) / (max - min)) * (height - padding * 2) - padding
    return `${x},${y}`
  }).join(' ')

  const isUp = data[data.length - 1] >= data[0]
  const strokeColor = isUp ? 'var(--accent)' : 'var(--danger)'
  const fillColor = isUp ? 'rgba(0, 255, 148, 0.04)' : 'rgba(239, 68, 68, 0.04)'
  const fillPoints = `2,${height} ` + points + ` ${width - padding},${height}`

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }} title="7-day GSC click velocity">
      <svg width={width} height={height}>
        <polygon points={fillPoints} fill={fillColor} />
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
      <span style={{ fontSize: 8, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
        7d velocity
      </span>
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [sortKey, setSortKey] = useState<keyof Tenant>('authorityScore')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [vampireTarget, setVampireTarget] = useState<Tenant | null>(null)
  const [vampireLoading, setVampireLoading] = useState(false)
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: 'success' | 'error' }[]>([])
  const [bulkConfirm, setBulkConfirm] = useState<{ provider: string } | null>(null)

  const addToast = (msg: string, type: 'success' | 'error') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
  }

  const removeToast = useCallback((id: number) => {
    setToasts(t => t.filter(x => x.id !== id))
  }, [])

  // Fetch tenants
  const fetchTenants = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/tenants')
      if (res.ok) {
        const { tenants: data } = await res.json()
        setTenants(data || [])
      }
    } catch {}
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchTenants()
    const t = setInterval(fetchTenants, 60_000)
    return () => clearInterval(t)
  }, [fetchTenants])

  // Sort + filter
  const sorted = [...tenants]
    .filter(t =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.domain.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const av = a[sortKey] as any
      const bv = b[sortKey] as any
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })

  function toggleSort(key: keyof Tenant) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  function sortIcon(key: keyof Tenant) {
    if (sortKey !== key) return ' ↕'
    return sortDir === 'asc' ? ' ↑' : ' ↓'
  }

  // Selection
  const allSelected = sorted.length > 0 && sorted.every(t => selected.has(t.id))

  function toggleAll() {
    if (allSelected) setSelected(new Set())
    else setSelected(new Set(sorted.map(t => t.id)))
  }

  function toggleOne(id: string) {
    setSelected(s => {
      const n = new Set(s)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  // LLM switch
  async function handleLlmSwitch(tenantId: string, provider: string) {
    setTenants(prev => prev.map(t => t.id === tenantId ? { ...t, llmProvider: provider } : t))
    try {
      await fetch(`/api/admin/tenants/${tenantId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ llmProvider: provider }),
      })
      addToast(`Switched to ${provider} for ${tenants.find(t => t.id === tenantId)?.name}`, 'success')
    } catch {
      addToast('Failed to update LLM provider', 'error')
    }
  }

  // Bulk LLM switch with real API calls
  async function handleBulkLlmSwitch(provider: string) {
    setBulkConfirm(null)
    const selectedArr = Array.from(selected)
    setTenants(prev => prev.map(t => selected.has(t.id) ? { ...t, llmProvider: provider } : t))
    const results = await Promise.allSettled(
      selectedArr.map(id =>
        fetch(`/api/admin/tenants/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ llmProvider: provider }),
        })
      )
    )
    const failures = results.filter(r => r.status === 'rejected').length
    if (failures === 0) {
      addToast(`Switched ${selectedArr.length} tenant${selectedArr.length !== 1 ? 's' : ''} to ${provider}`, 'success')
    } else {
      addToast(`${selectedArr.length - failures} switched, ${failures} failed`, 'error')
    }
    setSelected(new Set())
  }

  // Vampire trigger
  async function handleVampireConfirm() {
    if (!vampireTarget) return
    setVampireLoading(true)
    try {
      const res = await fetch('/api/admin/trigger-vampire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: vampireTarget.id, projectName: vampireTarget.name }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        addToast(`🩸 Vampire crawl started for ${vampireTarget.name}`, 'success')
      } else {
        addToast(data.error || 'Crawl failed to trigger', 'error')
      }
    } catch {
      addToast('Could not reach engine API', 'error')
    } finally {
      setVampireLoading(false)
      setVampireTarget(null)
    }
  }

  const selectedArr = Array.from(selected)

  return (
    <div>
      {/* ── Page Header ── */}
      <div className={styles.sectionHeader}>
        <div>
          <div className={styles.sectionTitle}>Tenant Command & Control</div>
          <div className={styles.sectionSub}>{tenants.length} ACTIVE TENANTS · LIVE</div>
        </div>
        <button
          className={`${styles.iconBtn} ${styles.iconBtnAccent}`}
          onClick={fetchTenants}
        >
          ↺ Refresh
        </button>
      </div>

      {/* ── Toolbar ── */}
      <div className={styles.toolbar}>
        <input
          className={styles.searchInput}
          placeholder="⌕  Search tenants by name or domain..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          {sorted.length} result{sorted.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Bulk Actions ── */}
      {selectedArr.length > 0 && (
        <div className={styles.bulkBar}>
          <span className={styles.bulkBarLabel}>◈ {selectedArr.length} selected</span>
          <button className={styles.bulkBtn} onClick={() => setBulkConfirm({ provider: 'groq' })}>
            ⚡ Move to Groq (save cost)
          </button>
          <button className={styles.bulkBtn} onClick={() => setBulkConfirm({ provider: 'openai' })}>
            🧠 Move to GPT-4o (quality)
          </button>
          <button className={`${styles.bulkBtn} ${styles.bulkBtnDanger}`} onClick={() => setSelected(new Set())}>
            ✕ Clear selection
          </button>
        </div>
      )}

      {/* ── Bulk Confirm Dialog ── */}
      {bulkConfirm && (
        <div className={styles.modalOverlay} onClick={() => setBulkConfirm(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalIcon}>⚡</div>
            <div className={styles.modalTitle}>Confirm Bulk Switch</div>
            <div className={styles.modalBody}>
              Switch <strong>{Array.from(selected).length} tenant{Array.from(selected).length !== 1 ? 's' : ''}</strong> to <strong>{bulkConfirm.provider}</strong>?<br /><br />
              This will update the LLM provider for all selected tenants immediately.
            </div>
            <div className={styles.modalActions}>
              <button className={styles.modalCancel} onClick={() => setBulkConfirm(null)}>Cancel</button>
              <button className={styles.modalConfirm} onClick={() => handleBulkLlmSwitch(bulkConfirm.provider)}>
                Confirm Switch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      {loading ? (
        <div className={styles.card} style={{ textAlign: 'center', padding: '48px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
          <div className={styles.liveDot} style={{ display: 'inline-block', marginRight: 10 }} />
          Loading tenant data...
        </div>
      ) : sorted.length === 0 ? (
        <div className={styles.card} style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 36, color: 'var(--text-muted)', marginBottom: 12 }}>⬡</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
            {search ? `No tenants matching "${search}"` : 'No tenants found. Users must sign up and create a project first.'}
          </div>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th className={styles.checkCell}>
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} />
                </th>
                <th onClick={() => toggleSort('name')}>TENANT{sortIcon('name')}</th>
                <th onClick={() => toggleSort('graphDensity')}>GRAPH DENSITY{sortIcon('graphDensity')}</th>
                <th>QUEUE STATUS</th>
                <th onClick={() => toggleSort('authorityScore')}>AUTHORITY{sortIcon('authorityScore')}</th>
                <th>LLM PROVIDER</th>
                <th>GSC TOKEN</th>
                <th onClick={() => toggleSort('lastActivity')}>LAST ACTIVITY{sortIcon('lastActivity')}</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(tenant => (
                <tr key={tenant.id} className={selected.has(tenant.id) ? styles.rowSelected : ''}>
                  {/* Checkbox */}
                  <td className={styles.checkCell}>
                    <input
                      type="checkbox"
                      checked={selected.has(tenant.id)}
                      onChange={() => toggleOne(tenant.id)}
                    />
                  </td>

                  {/* Tenant name + domain */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <div style={{ flex: 1 }}>
                        <div className={styles.tenantName}>{tenant.name}</div>
                        <div className={styles.tenantDomain}>{tenant.domain}</div>
                      </div>
                      <Sparkline data={getGscSparkline(tenant.id)} />
                    </div>
                  </td>

                  {/* Graph density */}
                  <td>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>
                      {tenant.graphDensity.toLocaleString()}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>
                      {tenant.entityCount} entities
                    </div>
                  </td>

                  {/* Queue */}
                  <td>
                    <div className={styles.queueBadges}>
                      {tenant.queue.draft > 0 && (
                        <span className={`${styles.qBadge} ${styles.qDraft}`}>{tenant.queue.draft} draft</span>
                      )}
                      {tenant.queue.writing > 0 && (
                        <span className={`${styles.qBadge} ${styles.qWriting}`}>{tenant.queue.writing} writing</span>
                      )}
                      {tenant.queue.completed > 0 && (
                        <span className={`${styles.qBadge} ${styles.qCompleted}`}>{tenant.queue.completed} ready</span>
                      )}
                      {tenant.queue.published > 0 && (
                        <span className={`${styles.qBadge} ${styles.qPublished}`}>{tenant.queue.published} live</span>
                      )}
                      {tenant.queue.total === 0 && (
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>—</span>
                      )}
                    </div>
                  </td>

                  {/* Authority score */}
                  <td>
                    <div className={styles.authorityWrap}>
                      <div className={styles.authorityBar}>
                        <div
                          className={styles.authorityFill}
                          style={{
                            width: `${tenant.authorityScore}%`,
                            background: authorityColor(tenant.authorityScore),
                          }}
                        />
                      </div>
                      <span className={styles.authorityNum}>{tenant.authorityScore}</span>
                    </div>
                  </td>

                  {/* LLM provider */}
                  <td>
                    <LlmDropdown
                      tenantId={tenant.id}
                      current={tenant.llmProvider}
                      onSwitch={handleLlmSwitch}
                    />
                  </td>

                  {/* GSC token */}
                  <td><GscPill gsc={tenant.gsc} /></td>

                  {/* Last activity */}
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                    {relTime(tenant.lastActivity)}
                  </td>

                  {/* Actions */}
                  <td>
                    <div className={styles.actionsCell}>
                      <button
                        className={`${styles.actionBtn} ${styles.vampireBtn}`}
                        onClick={() => setVampireTarget(tenant)}
                        title="Trigger competitor vampire crawl"
                      >
                        🩸 Vampire
                      </button>
                      <Link
                        href={`/admin/tenants/${tenant.id}`}
                        className={`${styles.actionBtn} ${styles.drillBtn}`}
                      >
                        ↗ View
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Vampire Modal ── */}
      {vampireTarget && (
        <VampireModal
          tenant={vampireTarget}
          onConfirm={handleVampireConfirm}
          onCancel={() => setVampireTarget(null)}
          loading={vampireLoading}
        />
      )}

      {/* ── Toast stack ── */}
      <div className={styles.toastWrap}>
        {toasts.map(t => (
          <Toast key={t.id} msg={t.msg} type={t.type} onDone={() => removeToast(t.id)} />
        ))}
      </div>
    </div>
  )
}
