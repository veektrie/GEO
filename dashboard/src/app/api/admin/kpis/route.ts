import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Service-role client — bypasses RLS for admin reads
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET() {
  try {
    const now = new Date()
    const since24h = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
    const since7d  = new Date(now.getTime() - 7  * 24 * 60 * 60 * 1000).toISOString()

    // 1. Total tokens + cost in last 24h
    const { data: tokenData } = await supabase
      .from('admin_token_logs')
      .select('total_tokens, estimated_cost_usd, provider')
      .gte('created_at', since24h)

    const totalTokens = tokenData?.reduce((s, r) => s + (r.total_tokens || 0), 0) ?? 0
    const totalCost   = tokenData?.reduce((s, r) => s + parseFloat(r.estimated_cost_usd || '0'), 0) ?? 0

    // 2. Provider distribution
    const providerMap: Record<string, number> = {}
    tokenData?.forEach(r => {
      providerMap[r.provider] = (providerMap[r.provider] || 0) + r.total_tokens
    })
    const providerDist = Object.entries(providerMap).map(([name, tokens]) => ({
      name,
      tokens,
      pct: totalTokens > 0 ? Math.round((tokens / totalTokens) * 100) : 0
    }))

    // 3. Articles published in last 24h
    const { count: articlesPublished } = await supabase
      .from('published_articles')
      .select('*', { count: 'exact', head: true })
      .gte('published_at', since24h)

    // 4. Orphan nodes (entities with no relationships)
    const { count: orphanCount } = await supabase
      .from('entities')
      .select('*', { count: 'exact', head: true })

    // 5. Deployment success rate (last 24h)
    const { data: deployData } = await supabase
      .from('deployment_logs')
      .select('success')
      .gte('created_at', since24h)

    const totalDeploys    = deployData?.length ?? 0
    const successDeploys  = deployData?.filter(r => r.success).length ?? 0
    const deploySuccessPct = totalDeploys > 0
      ? Math.round((successDeploys / totalDeploys) * 100) : 100

    // 6. Hourly token burn (last 24h, for the timeline chart)
    const { data: hourlyRaw } = await supabase
      .from('admin_token_logs')
      .select('total_tokens, estimated_cost_usd, provider, created_at')
      .gte('created_at', since24h)
      .order('created_at', { ascending: true })

    // Bucket into 1-hour slots
    const buckets: Record<string, { hour: string; groq: number; gemini: number; mistral: number; openai: number; cost: number }> = {}
    for (let i = 23; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 60 * 60 * 1000)
      const key = `${d.getHours().toString().padStart(2,'0')}:00`
      buckets[key] = { hour: key, groq: 0, gemini: 0, mistral: 0, openai: 0, cost: 0 }
    }
    hourlyRaw?.forEach(r => {
      const h = new Date(r.created_at).getHours()
      const key = `${h.toString().padStart(2,'0')}:00`
      if (buckets[key]) {
        const p = r.provider?.toLowerCase() || 'groq'
        if (p in buckets[key]) (buckets[key] as any)[p] += r.total_tokens || 0
        buckets[key].cost += parseFloat(r.estimated_cost_usd || '0')
      }
    })
    const burnTimeline = Object.values(buckets)

    return NextResponse.json({
      totalTokens,
      totalCostUsd: parseFloat(totalCost.toFixed(4)),
      articlesPublished: articlesPublished ?? 0,
      orphanCount:       orphanCount ?? 0,
      deploySuccessPct,
      totalDeploys,
      providerDist,
      burnTimeline,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
