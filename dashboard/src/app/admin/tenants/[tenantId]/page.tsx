'use client'
import React, { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import styles from '../../admin.module.css'

// ── Types ──────────────────────────────────────────────────────────────────
interface Brief {
  id: number
  title: string
  status: string
  created_at: string
  updated_at: string
}

interface Entity {
  id: number
  name: string
  type: string
}

interface Competitor {
  id: number
  competitor_url: string
  last_analyzed: string | null
  top_keywords: string[] | null
}

interface Activity {
  id: number
  event_type: string
  message: string
  severity: string
  created_at: string
}

interface Project {
  id: string
  name: string
  target_location: string
  created_at: string
}

interface TenantDetail {
  project: Project | null
  briefs: Brief[]
  entities: Entity[]
  competitors: Competitor[]
  activity: Activity[]
}

// ── Constants ──────────────────────────────────────────────────────────────
const STATUSES = ['draft', 'writing', 'completed', 'published']
const STATUS_COLORS: Record<string, string> = {
  draft:     'var(--text-muted)',
  writing:   'var(--warning)',
  completed: 'var(--info)',
  published: 'var(--accent)',
}

const EVENT_CLASS: Record<string, string> = {
  EXTRACT:  styles.tagExtract,
  WRITE:    styles.tagWrite,
  DEPLOY:   styles.tagDeploy,
  ERROR:    styles.tagError,
  CRAWL:    styles.tagCrawl,
  LINK:     styles.tagLink,
  VERIFY:   styles.tagVerify,
}

const TABS = ['Content Pipeline', 'Competitor Intel', 'Entities', 'Activity Log', 'API Config', 'CMS Sandbox']

function relTime(iso: string | null) {
  if (!iso) return 'Never'
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60)  return `${s}s ago`
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

// ── Kanban board ───────────────────────────────────────────────────────────
function KanbanBoard({ briefs, onPromote }: {
  briefs: Brief[]
  onPromote: (id: number, newStatus: string) => void
}) {
  const byStatus: Record<string, Brief[]> = {}
  STATUSES.forEach(s => { byStatus[s] = briefs.filter(b => b.status === s) })

  const nextStatus: Record<string, string> = {
    draft: 'writing',
    writing: 'completed',
    completed: 'published',
  }

  return (
    <div className={styles.kanban}>
      {STATUSES.map(status => (
        <div key={status} className={styles.kanbanCol}>
          <div className={styles.kanbanHeader}>
            <span className={styles.kanbanTitle} style={{ color: STATUS_COLORS[status] }}>
              {status.toUpperCase()}
            </span>
            <span className={styles.kanbanCount}>{byStatus[status].length}</span>
          </div>
          <div className={styles.kanbanCards}>
            {byStatus[status].length === 0 ? (
              <div className={styles.kanbanEmpty}>Empty</div>
            ) : (
              byStatus[status].map(brief => (
                <div key={brief.id} className={styles.kanbanCard}>
                  <div className={styles.kanbanCardTitle}>{brief.title}</div>
                  <div className={styles.kanbanCardMeta}>
                    <span>#{brief.id} · {relTime(brief.updated_at)}</span>
                    {nextStatus[status] && (
                      <button
                        className={styles.kanbanPromote}
                        onClick={() => onPromote(brief.id, nextStatus[status])}
                        title={`Move to ${nextStatus[status]}`}
                      >
                        → {nextStatus[status]}
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function TenantDeepDive() {
  const { tenantId } = useParams()
  const [data, setData] = useState<TenantDetail>({ project: null, briefs: [], entities: [], competitors: [], activity: [] })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState(0)
  const [vampireLoading, setVampireLoading] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [sandboxResult, setSandboxResult] = useState<any>(null)
  const [sandboxTesting, setSandboxTesting] = useState(false)

  const fetchData = useCallback(async () => {
    if (!tenantId) return
    try {
      const res = await fetch(`/api/admin/tenants/${tenantId}`)
      if (res.ok) {
        const d = await res.json()
        setData({
          project: d.project || null,
          briefs: d.briefs || [],
          entities: d.entities || [],
          competitors: d.competitors || [],
          activity: d.activity || [],
        })
      }
    } catch {}
    setLoading(false)
  }, [tenantId])

  useEffect(() => { fetchData() }, [fetchData])

  // Promote a brief to next status
  async function handlePromote(briefId: number, newStatus: string) {
    setData(prev => ({
      ...prev,
      briefs: prev.briefs.map(b => b.id === briefId ? { ...b, status: newStatus } : b)
    }))
    // This would hit a route to update the DB in production
    setToast(`Brief #${briefId} moved to ${newStatus}`)
    setTimeout(() => setToast(null), 3000)
  }

  // Trigger vampire for this tenant
  async function handleVampire() {
    if (!data.project) return
    setVampireLoading(true)
    try {
      const res = await fetch('/api/admin/trigger-vampire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: data.project.id, projectName: data.project.name }),
      })
      const json = await res.json()
      setToast(json.message || '🩸 Vampire crawl started')
    } catch {
      setToast('Failed to trigger crawl')
    } finally {
      setVampireLoading(false)
      setTimeout(() => setToast(null), 4000)
    }
  }

  // Trigger simulated CMS deployment test
  async function handleCmsTest() {
    if (!tenantId) return
    setSandboxTesting(true)
    try {
      const res = await fetch(`/api/admin/tenants/${tenantId}/cms-test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      if (res.ok) {
        const d = await res.json()
        setSandboxResult(d)
        setToast('CMS Sandbox test executed successfully')
      } else {
        const err = await res.json()
        setToast(`CMS test failed: ${err.message || 'Error'}`)
      }
    } catch (e: any) {
      setToast(`Network error: ${e.message}`)
    } finally {
      setSandboxTesting(false)
      setTimeout(() => setToast(null), 3000)
    }
  }

  // Derived stats
  const totalBriefs    = data.briefs.length
  const publishedCount = data.briefs.filter(b => b.status === 'published').length
  const draftCount     = data.briefs.filter(b => b.status === 'draft').length
  const authorityScore = Math.min(100, publishedCount * 8 + data.entities.length * 0.5)

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
        <div className={styles.liveDot} style={{ display: 'inline-block', marginRight: 10 }} />
        Loading tenant data...
      </div>
    )
  }

  if (!data.project) {
    return (
      <div>
        <Link href="/admin/tenants" className={styles.backBtn}>← Back to Tenants</Link>
        <div className={styles.card} style={{ textAlign: 'center', padding: '60px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--danger)', fontSize: 13 }}>Tenant not found.</div>
        </div>
      </div>
    )
  }

  const initials = data.project.name.slice(0, 2).toUpperCase()

  return (
    <div>
      {/* Back nav */}
      <Link href="/admin/tenants" className={styles.backBtn}>← Tenant Command & Control</Link>

      {/* Tenant hero */}
      <div className={styles.tenantHero}>
        <div className={styles.tenantAvatar}>{initials}</div>
        <div className={styles.tenantHeroInfo}>
          <div className={styles.tenantHeroName}>{data.project.name}</div>
          <div className={styles.tenantHeroDomain}>
            {data.project.target_location || 'No domain set'} · Created {relTime(data.project.created_at)}
          </div>
        </div>
        <div className={styles.tenantHeroActions}>
          <button
            className={`${styles.actionBtn} ${styles.vampireBtn}`}
            onClick={handleVampire}
            disabled={vampireLoading}
          >
            {vampireLoading ? '⏳ Crawling...' : '🩸 Vampire Trigger'}
          </button>
          <button className={styles.actionBtn} onClick={fetchData}>↺ Refresh</button>
        </div>
      </div>

      {/* Quick stats */}
      <div className={styles.deepStats}>
        <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
          <div className={styles.kpiLabel}>Published</div>
          <div className={styles.kpiValue}>{publishedCount}</div>
          <div className={styles.kpiDelta}>live articles</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Total Briefs</div>
          <div className={styles.kpiValue}>{totalBriefs}</div>
          <div className={styles.kpiDelta}>{draftCount} drafts</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiInfo}`}>
          <div className={styles.kpiLabel}>Entities</div>
          <div className={styles.kpiValue}>{data.entities.length}</div>
          <div className={styles.kpiDelta}>in knowledge graph</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiWarning}`}>
          <div className={styles.kpiLabel}>Authority Score</div>
          <div className={styles.kpiValue}>{Math.round(authorityScore)}</div>
          <div className={styles.kpiDelta}>/ 100</div>
        </div>
      </div>

      {/* Tab bar */}
      <div className={styles.tabBar}>
        {TABS.map((tab, i) => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTab === i ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Tab: Content Pipeline ── */}
      {activeTab === 0 && (
        <div>
          {data.briefs.length === 0 ? (
            <div className={styles.card} style={{ textAlign: 'center', padding: '48px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
              No content briefs yet. Run the strategy pipeline to generate briefs.
            </div>
          ) : (
            <KanbanBoard briefs={data.briefs} onPromote={handlePromote} />
          )}
        </div>
      )}

      {/* ── Tab: Competitor Intel ── */}
      {activeTab === 1 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>⬡ Competitor Domains ({data.competitors.length})</div>
            <button
              className={`${styles.actionBtn} ${styles.vampireBtn}`}
              onClick={handleVampire}
              disabled={vampireLoading}
              style={{ fontSize: 10 }}
            >
              🩸 Crawl All Now
            </button>
          </div>
          {data.competitors.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
              No competitor domains tracked. Add them during onboarding or via the engine API.
            </div>
          ) : (
            data.competitors.map(comp => (
              <div key={comp.id} className={styles.competitorRow}>
                <div style={{ fontSize: 14, flexShrink: 0 }}>🕷</div>
                <div className={styles.competitorUrl}>{comp.competitor_url}</div>
                <div className={styles.competitorMeta}>
                  Last crawl: {relTime(comp.last_analyzed)}
                </div>
                {comp.top_keywords && comp.top_keywords.length > 0 && (
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {comp.top_keywords.slice(0, 3).map(kw => (
                      <span key={kw} className={`${styles.qBadge} ${styles.qDraft}`}>{kw}</span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* ── Tab: Entities ── */}
      {activeTab === 2 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>⬢ Knowledge Graph Entities ({data.entities.length})</div>
          </div>
          {data.entities.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
              No entities extracted yet. Run the extraction pipeline.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
              {data.entities.map(ent => (
                <div key={ent.id} className={styles.kanbanCard}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>
                    {ent.type || 'ENTITY'}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{ent.name}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Tab: Activity Log ── */}
      {activeTab === 3 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>◉ Recent Activity</div>
          </div>
          <div className={styles.miniFeed}>
            {data.activity.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                No activity yet.
              </div>
            ) : (
              data.activity.map(ev => (
                <div key={ev.id} className={styles.miniFeedItem}>
                  <span className={`${styles.feedTag} ${EVENT_CLASS[ev.event_type] || styles.tagLink}`}>
                    {ev.event_type}
                  </span>
                  <div>
                    <div className={styles.feedMsg}>{ev.message}</div>
                    <span className={styles.feedTime}>{relTime(ev.created_at)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ── Tab: API Config ── */}
      {activeTab === 4 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>◈ API Configuration</div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 2 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '4px 16px', maxWidth: 500 }}>
              <span style={{ color: 'var(--text-muted)' }}>PROJECT ID</span>
              <span style={{ color: 'var(--accent)' }}>{data.project.id}</span>
              <span style={{ color: 'var(--text-muted)' }}>DOMAIN</span>
              <span>{data.project.target_location || '—'}</span>
              <span style={{ color: 'var(--text-muted)' }}>LLM PROVIDER</span>
              <span>groq / llama3-70b-8192</span>
              <span style={{ color: 'var(--text-muted)' }}>CMS ADAPTER</span>
              <span>—</span>
              <span style={{ color: 'var(--text-muted)' }}>GSC CONNECTED</span>
              <span style={{ color: 'var(--warning)' }}>Not connected</span>
            </div>
            <div style={{ marginTop: 24, padding: 16, background: 'var(--bg-elevated)', borderRadius: 8, border: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: 11 }}>
              ℹ Full LLM config switching, CMS credential management, and GSC OAuth flow will be available in Phase 4.
            </div>
          </div>
        </div>
      )}

      {/* ── Tab: CMS Sandbox ── */}
      {activeTab === 5 && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>⬡ CMS Sandbox Integration Test</div>
            <button
              className={`${styles.actionBtn} ${styles.vampireBtn}`}
              onClick={handleCmsTest}
              disabled={sandboxTesting}
            >
              {sandboxTesting ? '⏳ Testing CMS Connection...' : '⚡ Run Integration Test'}
            </button>
          </div>
          
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
            Execute a simulated publishing push to the configured CMS adapter. This test checks API connection latency, slug resolution, and cryptographic payload signature validation before live deployment.
          </p>

          {sandboxResult ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Gauges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 8, padding: 12 }}>
                  <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 4 }}>CMS PLATFORM TYPE</div>
                  <div style={{ fontSize: 15, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-primary)' }}>
                    {sandboxResult.cms_platform || 'wordpress'}
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 8, padding: 12 }}>
                  <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 4 }}>RESOLVED SLUG</div>
                  <div style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                    /{sandboxResult.slug || '—'}
                  </div>
                </div>
                <div style={{ background: sandboxResult.latency_ms < 1000 ? 'rgba(212,255,0,0.03)' : 'rgba(239,68,68,0.03)', border: `1px solid ${sandboxResult.latency_ms < 1000 ? 'rgba(212,255,0,0.15)' : 'rgba(239,68,68,0.15)'}`, borderRadius: 8, padding: 12 }}>
                  <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 4 }}>DEPLOYMENT LATENCY</div>
                  <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-mono)', color: sandboxResult.latency_ms < 1000 ? 'var(--accent)' : 'var(--danger)' }}>
                    {sandboxResult.latency_ms} ms
                  </div>
                </div>
              </div>

              {/* Payloads */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 6 }}>SIMULATED PAYLOAD</div>
                  <pre style={{
                    fontSize: 11, background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)',
                    borderRadius: 6, padding: 12, overflowX: 'auto', maxHeight: 250, color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-mono)', lineHeight: 1.4
                  }}>
                    {JSON.stringify(sandboxResult.payload, null, 2)}
                  </pre>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 6 }}>RESPONSE HEADERS</div>
                  <pre style={{
                    fontSize: 11, background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)',
                    borderRadius: 6, padding: 12, overflowX: 'auto', maxHeight: 250, color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-mono)', lineHeight: 1.4
                  }}>
                    {JSON.stringify(sandboxResult.headers, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            <div style={{
              border: '1px dashed var(--border)', borderRadius: 8, padding: '40px 20px', textAlign: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)'
            }}>
              ◉ No test run executed yet for this tenant.
            </div>
          )}
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div className={styles.toastWrap}>
          <div className={`${styles.toast} ${styles.toastSuccess}`}>{toast}</div>
        </div>
      )}
    </div>
  )
}
