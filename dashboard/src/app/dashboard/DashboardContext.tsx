'use client'
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { healthCheck } from '@/lib/api'
import { supabase } from '@/lib/supabaseClient'

// Types
export type LogLevel = 'info' | 'success' | 'warning' | 'error' | 'vampire' | 'gsc'
export type LogEntry = { id: number; time: string; message: string; level: LogLevel }
export type Article = {
  id: number
  title: string
  status: 'pending' | 'approved' | 'deployed'
  location: string
  intent: string
  certaintyScore: number
  infoGain: number
  models: number
  sources: number
  markdownContent?: string
}

function now() { return new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.' + new Date().getMilliseconds().toString().padStart(3, '0') }
export function mkLog(message: string, level: LogLevel = 'info'): LogEntry {
  return { id: Date.now() + Math.floor(Math.random() * 1000), time: now(), message, level }
}

const MOCK_ARTICLES: Article[] = []
export type MetricsData = {
  coverage: string
  coverageDelta: string
  coveragePositive: boolean
  depth: string
  depthDelta: string
  depthPositive: boolean
  links: string
  linksDelta: string
  linksPositive: boolean
  conversions: number
  conversionsDelta: string
  revenue: number
  revenueDelta: string
}

export type GraphStats = {
  entities: number
  relationships: number
  tenantStatus: 'extracting' | 'ready' | 'failed' | 'none'
  topEntities: string[]
}

export type GraphHealth = {
  total_triplets: number
  fresh_triplets: number
  freshness_pct: number
}

export type TenantInfo = {
  name: string
  location: string
}

type DashboardContextType = {
  engineOnline: boolean | null
  backendStatus: 'checking' | 'online' | 'offline'
  credits: number
  setCredits: React.Dispatch<React.SetStateAction<number>>
  logs: LogEntry[]
  addLog: (message: string, level?: LogLevel) => void
  articles: Article[]
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>
  realMetrics: MetricsData | null
  graphStats: GraphStats | null
  graphHealth: GraphHealth | null
  tenantInfo: TenantInfo | null
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [engineOnline, setEngineOnline] = useState<boolean | null>(null)
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking')
  const [credits, setCredits] = useState(35000)
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES)
  const [realMetrics, setRealMetrics] = useState<MetricsData | null>(null)
  const [graphStats, setGraphStats] = useState<GraphStats | null>(null)
  const [graphHealth, setGraphHealth] = useState<GraphHealth | null>(null)
  const [tenantInfo, setTenantInfo] = useState<TenantInfo | null>(null)

  const addLog = useCallback((message: string, level: LogLevel = 'info') => {
    setLogs(prev => [mkLog(message, level), ...prev].slice(0, 50))
  }, [])

  const pollHealth = useCallback(async () => {
    try {
      await healthCheck()
      setEngineOnline(true)
      setBackendStatus('online')
    } catch {
      setEngineOnline(false)
      setBackendStatus('offline')
    }
  }, [])

  useEffect(() => {
    setBackendStatus('checking')
    pollHealth().then(() => addLog('Python Engine connected via REST Bridge.', 'success')).catch(() => addLog('Engine offline — backend unreachable.', 'error'))
    const healthTimer = setInterval(pollHealth, 30_000)
    return () => clearInterval(healthTimer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pollHealth])

  useEffect(() => {

    async function fetchSupabase() {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

      // ── 0. Seed Activity Log from real DB history ────────────────────────────────
      const levelMap: Record<string, LogLevel> = {
        'info': 'info', 'success': 'success', 'warning': 'warning',
        'error': 'error', 'vampire': 'vampire', 'gsc': 'gsc',
      }
      const { data: historyLogs } = await supabase
        .from('admin_activity_log')
        .select('message, severity, created_at')
        .order('created_at', { ascending: false })
        .limit(10)

      if (historyLogs && historyLogs.length > 0) {
        const seedLogs: LogEntry[] = historyLogs.map((row: any) => ({
          id: Date.now() + Math.random(),
          time: new Date(row.created_at).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          message: row.message,
          level: levelMap[row.severity?.toLowerCase()] || 'info'
        }))
        setLogs(seedLogs)
      } else {
        // First-time user — show a welcoming default entry
        setLogs([mkLog('System ready. Connect your first site to begin.', 'info')])
      }

      // ── 1. Revenue & Conversions ────────────────────────────────────────────
      const { data: pubs } = await supabase.from('published_articles').select('total_revenue, published_at')
      const rev = (pubs || []).reduce((sum, a) => sum + (Number(a.total_revenue) || 0), 0)
      const conv = (pubs || []).filter(a => Number(a.total_revenue) > 0).length
      const recentConv = (pubs || []).filter(a => Number(a.total_revenue) > 0 && a.published_at > weekAgo).length
      const convDelta = recentConv > 0 ? `+${recentConv} this week` : 'No new conversions'
      const recentRev = (pubs || []).filter(a => a.published_at > weekAgo).reduce((s, a) => s + (Number(a.total_revenue) || 0), 0)
      const revDelta = recentRev > 0 ? `+$${(recentRev / 1000).toFixed(1)}K this week` : 'No new revenue'

      // ── 2. Content Briefs (all + last week for delta) ───────────────────────
      const { data: allBriefs } = await supabase.from('content_briefs').select('id, created_at, status, markdown_content, title, location, intent, tone, certainty_score, info_gain')
      const briefCount = (allBriefs || []).length
      const lastWeekBriefs = (allBriefs || []).filter(b => b.created_at > weekAgo).length
      const briefDelta = lastWeekBriefs > 0 ? `+${lastWeekBriefs} this week` : 'No new briefs'

      if (allBriefs && allBriefs.length > 0) {
        const mapped: Article[] = allBriefs.slice(0, 20).map((b: any) => ({
          id: b.id,
          title: b.title,
          status: b.status === 'published' ? 'deployed' : (b.status === 'completed' ? 'approved' : 'pending'),
          location: b.location,
          intent: b.intent,
          certaintyScore: b.certainty_score ?? (b.status === 'completed' ? 98 : 68),
          infoGain: b.info_gain ?? (b.status === 'completed' ? 24 : 12),
          models: 3,
          sources: 42,
          markdownContent: b.markdown_content,
          tone: b.tone
        }))
        setArticles(mapped)
      }

      // ── 3. Entities (for Coverage %) ────────────────────────────────────────
      const { count: entityCount } = await supabase.from('entities').select('id', { count: 'exact', head: true })
      const coveragePct = entityCount && entityCount > 0
        ? Math.min(100, Math.round((briefCount / entityCount) * 100))
        : 0
      const coverageDelta = coveragePct > 0 ? `${briefCount} briefs / ${entityCount} entities` : 'No entities yet'

      // ── 4. Relationships (Internal Links graph edges) ────────────────────────
      const { count: relCountNow } = await supabase.from('relationships').select('id', { count: 'exact', head: true })
      // Delta query: safe — falls back to 0 if created_at column doesn't exist yet
      let relOld = 0
      try {
        const { count } = await supabase.from('relationships').select('id', { count: 'exact', head: true }).lt('created_at', weekAgo)
        relOld = count || 0
      } catch { /* created_at column not yet added — delta shows as 0 */ }
      const relNow = relCountNow || 0
      const relDiff = relNow - relOld
      const linksDelta = relDiff > 0 ? `+${relDiff} this week` : relNow > 0 ? 'Graph stable' : 'No graph data yet'

      // ── 5. Topic Depth (avg H2 count across completed articles) ─────────────
      const completedArticles = (allBriefs || []).filter(b => b.status === 'completed' && b.markdown_content)
      let avgDepth = 0
      if (completedArticles.length > 0) {
        const h2counts = completedArticles.map(b =>
          (b.markdown_content.match(/^## /gm) || []).length
        )
        avgDepth = Math.round(h2counts.reduce((s, n) => s + n, 0) / h2counts.length)
      }
      const lastWeekCompleted = completedArticles.filter(b => b.created_at > weekAgo).length
      const depthDelta = lastWeekCompleted > 0 ? `+${lastWeekCompleted} completed this week` : 'No new completions'

      // ── 6. Set all metrics ──────────────────────────────────────────────────
      setRealMetrics({
        coverage: `${coveragePct}%`,
        coverageDelta,
        coveragePositive: coveragePct > 0,
        depth: avgDepth > 0 ? avgDepth.toString() : '—',
        depthDelta,
        depthPositive: lastWeekCompleted > 0,
        links: relNow.toString(),
        linksDelta,
        linksPositive: relDiff > 0,
        conversions: conv,
        conversionsDelta: convDelta,
        revenue: rev,
        revenueDelta: revDelta,
      })

      // ── 7. Graph Stats (for Link Map panel) ────────────────────────────────
      let activeName = 'Operator Account'
      let activeLocation = 'Active Node'
      let tenantStatus: GraphStats['tenantStatus'] = 'none'

      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const email = session.user.email
          activeName = email || 'Operator Account'
          
          // Try to get dynamic name/location from projects table
          const { data: projectRow } = await supabase
            .from('projects')
            .select('name, target_location')
            .order('created_at', { ascending: false })
            .limit(1)
            .maybeSingle()

          if (projectRow) {
            activeName = projectRow.name || activeName
            activeLocation = projectRow.target_location || activeLocation
          }
        }
      } catch (err) {
        console.error('Error fetching session or project:', err)
      }

      // Try to get from tenants table if it exists and has rows
      let tenantRow = null
      try {
        const { data } = await supabase
          .from('tenants')
          .select('business_name, target_location, status')
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle()
        if (data) {
          tenantRow = data
          activeName = data.business_name || activeName
          activeLocation = data.target_location || activeLocation
          tenantStatus = (data.status as GraphStats['tenantStatus']) || 'none'
        }
      } catch (err) {
        console.error('Error fetching tenant details:', err)
      }

      setTenantInfo({
        name: activeName,
        location: activeLocation
      })

      let topEntities: string[] = []
      try {
        const { data: topEntitiesData } = await supabase
          .from('entities')
          .select('name')
          .limit(5)
        if (topEntitiesData) {
          topEntities = topEntitiesData.map((e: any) => e.name)
        }
      } catch (err) {
        console.error('Error fetching top entities:', err)
      }

      setGraphStats({
        entities: entityCount || 0,
        relationships: relNow,
        tenantStatus,
        topEntities
      })

      // ── 8. Graph Health (Freshness) ────────────────────────────────────────
      try {
        const { data: healthData } = await supabase.from('graph_health').select('*').limit(1).maybeSingle();
        if (healthData) {
          setGraphHealth({
            total_triplets: healthData.total_triplets || 0,
            fresh_triplets: healthData.fresh_triplets || 0,
            freshness_pct: healthData.freshness_pct || 0
          })
        }
      } catch (err) {
        console.warn('Could not load graph_health', err)
      }
    } // end fetchSupabase

    fetchSupabase()

    // 3. Listen for live engine activity logs
    const channel = supabase
      .channel('public:admin_activity_log')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'admin_activity_log' }, (payload) => {
        const newLog = payload.new as any
        const levelMap: Record<string, LogLevel> = {
          'INFO': 'info',
          'SUCCESS': 'success',
          'WARNING': 'warning',
          'ERROR': 'error',
          'VAMPIRE': 'vampire',
          'GSC': 'gsc'
        }
        addLog(newLog.message, levelMap[newLog.severity?.toUpperCase()] || 'info')
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [addLog])

  return (
    <DashboardContext.Provider value={{ engineOnline, backendStatus, credits, setCredits, logs, addLog, articles, setArticles, realMetrics, graphStats, graphHealth, tenantInfo }}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}
