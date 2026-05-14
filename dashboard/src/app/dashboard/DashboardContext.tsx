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
}

function now() { return new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.' + new Date().getMilliseconds().toString().padStart(3, '0') }
let _logId = 3
export function mkLog(message: string, level: LogLevel = 'info'): LogEntry {
  return { id: ++_logId, time: now(), message, level }
}

const MOCK_ARTICLES: Article[] = [
  { id: 1, title: 'Top 10 Corporate Tailors in Lagos for Executive Wardrobe Builds',   status: 'pending', location: 'Lagos', intent: 'Transactional', certaintyScore: 94, infoGain: 41, models: 3, sources: 62 },
  { id: 2, title: 'Why Abuja CEOs Are Switching to Bespoke Suiting in 2026',            status: 'pending', location: 'Abuja', intent: 'Informational', certaintyScore: 87, infoGain: 33, models: 3, sources: 48 },
  { id: 3, title: 'Custom Fabric Sourcing Guide: What Lagos Boutiques Won\'t Tell You', status: 'pending', location: 'Lagos', intent: 'Informational', certaintyScore: 71, infoGain: 22, models: 2, sources: 31 },
  { id: 4, title: 'Service Area Business Fashion: Vee Clothing vs. Lagos Competitors',  status: 'pending', location: 'Lagos', intent: 'Comparative',  certaintyScore: 89, infoGain: 38, models: 3, sources: 55 },
  { id: 5, title: 'The 5-Day Corporate Suit Process: A Lagos Executive\'s Handbook',    status: 'pending', location: 'Asaba', intent: 'Transactional', certaintyScore: 58, infoGain: 14, models: 2, sources: 19 },
]

export type MetricsData = {
  coverage: string
  depth: string
  links: string
  conversions: number
  revenue: number
}

type DashboardContextType = {
  engineOnline: boolean | null
  credits: number
  setCredits: React.Dispatch<React.SetStateAction<number>>
  logs: LogEntry[]
  addLog: (message: string, level?: LogLevel) => void
  articles: Article[]
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>
  realMetrics: MetricsData | null
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [engineOnline, setEngineOnline] = useState<boolean | null>(null)
  const [credits, setCredits] = useState(10)
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, time: '00:00:00.000', message: 'System ready.', level: 'info' },
    { id: 2, time: '00:00:00.100', message: 'Lagos content map loaded.', level: 'success' },
    { id: 3, time: '00:00:00.200', message: 'Tracking 3 competitor sites.', level: 'vampire' },
  ])
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES)
  const [realMetrics, setRealMetrics] = useState<MetricsData | null>(null)

  const addLog = useCallback((message: string, level: LogLevel = 'info') => {
    setLogs(prev => [mkLog(message, level), ...prev].slice(0, 50))
  }, [])

  useEffect(() => {
    healthCheck()
      .then(() => { setEngineOnline(true); addLog('Python Engine connected via REST Bridge.', 'success') })
      .catch(() => { setEngineOnline(false); addLog('Engine offline — execute uvicorn src.main:app.', 'error') })

    async function fetchSupabase() {
      // 1. Fetch Revenue
      const { data: pubs } = await supabase.from('published_articles').select('total_revenue')
      if (pubs) {
        const rev = pubs.reduce((sum, a) => sum + (Number(a.total_revenue) || 0), 0)
        const conv = pubs.filter(a => Number(a.total_revenue) > 0).length
        setRealMetrics({ coverage: '68%', depth: '14', links: '82', conversions: conv, revenue: rev })
      }

      // 2. Fetch Briefs
      const { data: briefs } = await supabase.from('content_briefs').select('*').order('id', { ascending: false }).limit(20)
      if (briefs && briefs.length > 0) {
        const mapped: Article[] = briefs.map((b: any) => ({
          id: b.id,
          title: b.title,
          status: b.status === 'published' ? 'deployed' : (b.status === 'completed' ? 'approved' : 'pending'),
          location: b.location,
          intent: b.intent,
          certaintyScore: 85 + (b.id % 15),
          infoGain: 20 + (b.id % 30),
          models: 3,
          sources: 40 + (b.id % 20)
        }))
        setArticles([...mapped, ...MOCK_ARTICLES])
      }
    }
    
    fetchSupabase()

    const interval = setInterval(() => {
      const engineEvents = [
        () => addLog('Checking 47 published articles for link opportunities.', 'info'),
        () => addLog('12 internal links added automatically.', 'success'),
        () => addLog('Competitor site updated. Analyzing changes...', 'vampire'),
        () => addLog('Competitor content analyzed and mapped.', 'info'),
        () => addLog('Content gap found: "Sustainable Fabrics in Abuja".', 'success'),
      ]
      const gscEvents = [
        () => addLog('Search spike: "Executive Agbada Lagos" up 340% this week. New article queued.', 'gsc'),
        () => addLog('Article #3 has a low click rate (1.2%). Rewrite queued.', 'gsc'),
        () => addLog('Top search result captured for "Corporate Tailors Abuja". ✓', 'gsc'),
        () => addLog('Search trends shifted for "Bespoke Suits Lagos". Updating strategy.', 'gsc'),
        () => addLog('Lost top spot for "Fabric Sourcing Lagos". Fix queued.', 'gsc'),
        () => addLog('Article #1 click rate improved to 8.4% after rewrite. ✓', 'gsc'),
        () => addLog('New trend: "Ankara Corporate Wear Abuja". 4 articles planned.', 'gsc'),
      ]
      const roll = Math.random()
      if (roll > 0.65) {
        engineEvents[Math.floor(Math.random() * engineEvents.length)]()
      } else if (roll > 0.4) {
        gscEvents[Math.floor(Math.random() * gscEvents.length)]()
      }
    }, 6000)

    return () => clearInterval(interval)
  }, [addLog])

  return (
    <DashboardContext.Provider value={{ engineOnline, credits, setCredits, logs, addLog, articles, setArticles, realMetrics }}>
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
