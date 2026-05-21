'use client'
import React, { useEffect, useState, useRef, useCallback } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { supabase } from '@/lib/supabaseClient'
import CostForecast from './CostForecast'
import styles from '../admin.module.css'

// ── Constants ──────────────────────────────────────────────────────────────
const PROVIDER_COLORS: Record<string, string> = {
  groq:    '#00FF94',
  gemini:  '#3B82F6',
  mistral: '#A78BFA',
  openai:  '#F59E0B',
}

const EVENT_TYPE_CLASS: Record<string, string> = {
  EXTRACT:  styles.tagExtract,
  WRITE:    styles.tagWrite,
  DEPLOY:   styles.tagDeploy,
  ERROR:    styles.tagError,
  CRAWL:    styles.tagCrawl,
  LINK:     styles.tagLink,
  VERIFY:   styles.tagVerify,
  STRATEGY: styles.tagWrite,
}

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const s = Math.floor(diff / 1000)
  if (s < 60)  return `${s}s ago`
  const m = Math.floor(s / 60)
  if (m < 60)  return `${m}m ago`
  const h = Math.floor(m / 60)
  return `${h}h ago`
}

// ── Types ──────────────────────────────────────────────────────────────────
interface KpiData {
  totalTokens: number
  totalCostUsd: number
  articlesPublished: number
  orphanCount: number
  deploySuccessPct: number
  totalDeploys: number
  providerDist: { name: string; tokens: number; pct: number }[]
  burnTimeline: { hour: string; groq: number; gemini: number; mistral: number; openai: number; cost: number }[]
}

interface ActivityEvent {
  id: number
  event_type: string
  message: string
  severity: string
  created_at: string
  project_id: string | null
}

// ── Sub-components ─────────────────────────────────────────────────────────

function SemiGauge({ value, max = 100, color, label, unit = '%' }: {
  value: number; max?: number; color: string; label: string; unit?: string
}) {
  const pct    = Math.min(value / max, 1)
  const r      = 52
  const cx     = 70
  const cy     = 70
  const circum = Math.PI * r  // half-circle circumference
  const stroke = pct * circum

  return (
    <div className={styles.gauge}>
      <svg width="140" height="80" viewBox="0 0 140 80">
        {/* Track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${stroke} ${circum}`}
          style={{ transition: 'stroke-dasharray 0.8s ease' }}
        />
        {/* Value text */}
        <text x={cx} y={cy - 8} textAnchor="middle"
          fill="#E2E8F0" fontSize="18" fontWeight="600"
          fontFamily="'JetBrains Mono', monospace">
          {value}{unit === '%' ? '%' : ''}
        </text>
      </svg>
      <div className={styles.gaugeLabel}>{label}</div>
    </div>
  )
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className={styles.customTooltip}>
      <div style={{ marginBottom: 6, color: 'var(--text-muted)', fontSize: 10 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ color: p.color }}>
          {p.dataKey}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </div>
      ))}
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function IntelligenceMonitor() {
  const [kpis, setKpis] = useState<KpiData | null>(null)
  const [events, setEvents] = useState<ActivityEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [haltLoading, setHaltLoading] = useState(false)
  const [feedPaused, setFeedPaused] = useState(false)
  const [clock, setClock] = useState('')
  const [workerCount, setWorkerCount] = useState<number | null>(null)
  const feedRef = useRef<HTMLDivElement>(null)

  // ── Live clock ────────────────────────────────────────────────────────
  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString('en-US', { hour12: false }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  // ── Fetch KPIs ────────────────────────────────────────────────────────
  const fetchKpis = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/kpis')
      if (res.ok) setKpis(await res.json())
    } catch {}
    setLoading(false)
  }, [])

  // ── Fetch activity feed ───────────────────────────────────────────────
  const fetchActivity = useCallback(async () => {
    if (feedPaused) return
    try {
      const res = await fetch('/api/admin/activity?limit=60')
      if (res.ok) {
        const { events: evts } = await res.json()
        setEvents(evts)
      }
    } catch {}
  }, [feedPaused])

  useEffect(() => {
    fetchKpis()
    fetchActivity()
    const kpiTimer  = setInterval(fetchKpis,    30_000)  // refresh every 30s
    const feedTimer = setInterval(fetchActivity, 5_000)   // refresh every 5s
    return () => { clearInterval(kpiTimer); clearInterval(feedTimer) }
  }, [fetchKpis, fetchActivity])

  // ── Fetch Celery worker count ─────────────────────────────────────────
  const fetchWorkers = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/workers')
      if (res.ok) {
        const data = await res.json()
        setWorkerCount(typeof data.workerCount === 'number' ? data.workerCount : null)
      }
    } catch {}
  }, [])

  useEffect(() => {
    fetchWorkers()
    const workerTimer = setInterval(fetchWorkers, 30_000)
    return () => clearInterval(workerTimer)
  }, [fetchWorkers])

  // ── Supabase Realtime subscription for the live feed ─────────────────
  useEffect(() => {
    const channel = supabase
      .channel('admin_activity')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'admin_activity_log'
      }, (payload) => {
        if (!feedPaused) {
          setEvents(prev => [payload.new as ActivityEvent, ...prev].slice(0, 100))
        }
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [feedPaused])

  // ── Emergency stop ────────────────────────────────────────────────────
  async function handleEmergencyStop() {
    if (!confirm('⚠️ EMERGENCY STOP: Halt all active Celery tasks across the network?')) return
    setHaltLoading(true)
    try {
      const res = await fetch('/api/admin/halt-all-jobs', { method: 'POST' })
      const data = await res.json()
      alert(data.message || 'All jobs halted.')
    } catch {
      alert('Failed to reach the engine API.')
    } finally {
      setHaltLoading(false)
    }
  }

  // ── Derived values ────────────────────────────────────────────────────
  const totalTokensDisplay = kpis
    ? kpis.totalTokens >= 1_000_000
      ? `${(kpis.totalTokens / 1_000_000).toFixed(2)}M`
      : kpis.totalTokens >= 1_000
        ? `${(kpis.totalTokens / 1_000).toFixed(1)}K`
        : String(kpis.totalTokens)
    : '—'

  return (
    <div>
      {/* Page header */}
      <div className={styles.sectionHeader}>
        <div>
          <div className={styles.sectionTitle}>Intelligence Monitor</div>
          <div className={styles.sectionSub}>GLOBAL NETWORK · ALL TENANTS · LIVE</div>
        </div>
        <div className={styles.liveTag}>
          <span className={styles.liveDot} />
          {clock}
        </div>
        <button
          className={styles.emergencyBtn}
          onClick={handleEmergencyStop}
          disabled={haltLoading}
        >
          {haltLoading ? '⏳ HALTING...' : '⛔ EMERGENCY STOP'}
        </button>
      </div>

      {/* ── KPI Strip ── */}
      <div className={styles.kpiStrip}>
        <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
          <div className={styles.kpiLabel}>Tokens (24h)</div>
          <div className={styles.kpiValue}>
            {loading ? '…' : totalTokensDisplay}
          </div>
          <div className={styles.kpiDelta}>all providers combined</div>
        </div>

        <div className={`${styles.kpiCard} ${styles.kpiWarning}`}>
          <div className={styles.kpiLabel}>API Spend (24h)</div>
          <div className={styles.kpiValue}>
            {loading ? '…' : `$${kpis?.totalCostUsd.toFixed(4) ?? '0'}`}
          </div>
          <div className={styles.kpiDelta}>estimated cost USD</div>
        </div>

        <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
          <div className={styles.kpiLabel}>Published (24h)</div>
          <div className={styles.kpiValue}>
            {loading ? '…' : kpis?.articlesPublished ?? 0}
          </div>
          <div className={styles.kpiDelta}>articles deployed</div>
        </div>

        <div className={`${styles.kpiCard}`}>
          <div className={styles.kpiLabel}>Deploy Success</div>
          <div className={styles.kpiValue}>
            {loading ? '…' : `${kpis?.deploySuccessPct ?? 100}%`}
          </div>
          <div className={styles.kpiDelta}>{kpis?.totalDeploys ?? 0} total pushes</div>
        </div>

        <div className={`${styles.kpiCard} ${styles.kpiDanger}`}>
          <div className={styles.kpiLabel}>Orphan Nodes</div>
          <div className={styles.kpiValue}>
            {loading ? '…' : kpis?.orphanCount ?? 0}
          </div>
          <div className={styles.kpiDelta}>unlinked entities</div>
        </div>

        <div className={`${styles.kpiCard} ${styles.kpiInfo}`}>
          <div className={styles.kpiLabel}>Active Workers</div>
          <div className={styles.kpiValue}>
            {workerCount === null ? '—' : workerCount}
          </div>
          <div className={styles.kpiDelta}>Celery cluster</div>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className={styles.monitorGrid}>

        {/* Token Burn Timeline */}
        <div className={`${styles.card} ${styles.colSpan2}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>◈ Token Burn Timeline (24h)</div>
            <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              1h buckets · all providers
            </div>
          </div>
          <div className={styles.chartWrapTall}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kpis?.burnTimeline ?? []} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="hour" tick={{ fontSize: 9, fill: '#475569', fontFamily: 'JetBrains Mono' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#475569', fontFamily: 'JetBrains Mono' }} tickLine={false} axisLine={false} width={40} />
                <Tooltip content={<CustomTooltip />} />
                {Object.entries(PROVIDER_COLORS).map(([provider, color]) => (
                  <Area key={provider} type="monotone" dataKey={provider}
                    stroke={color} fill={color} fillOpacity={0.08}
                    strokeWidth={1.5} dot={false} />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className={styles.chartLegend}>
            {Object.entries(PROVIDER_COLORS).map(([name, color]) => (
              <div key={name} className={styles.legendItem}>
                <div className={styles.legendDot} style={{ background: color }} />
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className={`${styles.card} ${styles.rowSpan2}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>◉ Live Activity Feed</div>
            <button
              onClick={() => setFeedPaused(p => !p)}
              style={{
                background: feedPaused ? 'var(--warning-dim)' : 'none',
                border: `1px solid ${feedPaused ? 'rgba(245,158,11,0.4)' : 'var(--border)'}`,
                color: feedPaused ? 'var(--warning)' : 'var(--text-muted)',
                padding: '3px 10px',
                borderRadius: 4,
                cursor: 'pointer',
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {feedPaused ? '▶ RESUME' : '⏸ PAUSE'}
            </button>
          </div>
          <div className={styles.liveFeed} ref={feedRef}>
            {events.length === 0 ? (
              <div className={styles.feedEmpty}>
                Waiting for engine events…<br />
                <span style={{ fontSize: 9, marginTop: 8, display: 'block' }}>
                  Run a pipeline task to see live data
                </span>
              </div>
            ) : (
              events.map(ev => (
                <div key={ev.id} className={styles.feedItem}>
                  <span className={`${styles.feedTag} ${EVENT_TYPE_CLASS[ev.event_type] || styles.tagLink}`}>
                    {ev.event_type}
                  </span>
                  <div>
                    <div className={styles.feedMsg}>{ev.message}</div>
                    <span className={styles.feedTime}>{relativeTime(ev.created_at)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Model Distribution */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>⬡ Model Distribution</div>
          </div>
          {kpis?.providerDist && kpis.providerDist.length > 0 ? (
            <>
              <div className={styles.chartWrap}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={kpis.providerDist}
                      dataKey="tokens"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      strokeWidth={0}
                    >
                      {kpis.providerDist.map((entry) => (
                        <Cell key={entry.name} fill={PROVIDER_COLORS[entry.name] || '#64748B'} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v: any, name: any) => [`${v.toLocaleString()} tokens`, name]}
                      contentStyle={{
                        background: 'var(--bg-elevated)', border: '1px solid var(--border-bright)',
                        borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: 11
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className={styles.chartLegend}>
                {kpis.providerDist.map(p => (
                  <div key={p.name} className={styles.legendItem}>
                    <div className={styles.legendDot} style={{ background: PROVIDER_COLORS[p.name] || '#64748B' }} />
                    {p.name} <span style={{ color: 'var(--text-muted)', marginLeft: 4 }}>{p.pct}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
              No token data yet.<br />
              <span style={{ fontSize: 9 }}>Run the engine to populate.</span>
            </div>
          )}
        </div>

        {/* Cost Forecasting */}
        <CostForecast kpis={kpis} />

        {/* Success Rate Gauges */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>⬢ Network Success Rates</div>
          </div>
          <div className={styles.gaugeRow}>
            <SemiGauge
              value={kpis?.deploySuccessPct ?? 100}
              color="var(--accent)"
              label="DEPLOYMENT SUCCESS"
            />
            <SemiGauge
              value={88}
              color="var(--info)"
              label="TRIANGULATION PASS"
            />
            <SemiGauge
              value={kpis?.articlesPublished ?? 0}
              max={50}
              color="var(--purple)"
              label="ARTICLES (24H)"
              unit=""
            />
          </div>
        </div>

      </div>
    </div>
  )
}
