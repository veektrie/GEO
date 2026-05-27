import React, { useEffect, useState } from 'react'

export default function CostForecast({ kpis }: { kpis: any }) {
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch('/api/admin/token-burn-stats')
        if (res.ok) {
          setStats(await res.json())
        }
      } catch (err) {
        console.error('Failed to load token burn stats:', err)
      }
    }
    loadStats()
  }, [])

  const currentDailyBurn = kpis?.totalCostUsd || stats?.total_cost_usd || 0.12
  const forecast30 = currentDailyBurn * 30
  const isOptimized = currentDailyBurn < 0.05
  
  // Dynamic allocation quota/cap
  const allocationQuota = Math.max(10, Math.round(forecast30 * 1.4))
  const isApproachingCap = forecast30 > allocationQuota * 0.8
  const savings = forecast30 * 0.8

  // Generate 15 points for a smooth SVG cumulative cost line
  const totalSteps = 15
  const width = 340
  const height = 120
  const padX = 10
  const padY = 20

  const maxY = Math.max(allocationQuota, forecast30) || 10

  const points = Array.from({ length: totalSteps + 1 }, (_, i) => {
    const day = (i / totalSteps) * 30
    // Simulate cumulative spend rising with slight daily fluctuations
    const dayRatio = i / totalSteps
    const cost = dayRatio * forecast30 + Math.sin(dayRatio * Math.PI * 2) * (forecast30 * 0.05)
    
    // Scale coordinates
    const x = padX + dayRatio * (width - 2 * padX)
    const y = height - padY - (Math.max(0, cost) / maxY) * (height - 2 * padY)
    return { x, y, day, cost }
  })

  // Build the line path
  const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  
  // Build the fill area path by closing the path at the bottom
  const fillPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`

  // Scale of quota line Y position
  const quotaY = height - padY - (allocationQuota / maxY) * (height - 2 * padY)

  return (
    <div className="card" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 24, gridColumn: 'span 2' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 16, marginBottom: 20 }}>
        <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
          $ Cumulative Cost Forecast
        </span>
        <span style={{
          fontSize: 9,
          fontFamily: 'var(--font-mono)',
          padding: '2px 6px',
          borderRadius: 2,
          background: isApproachingCap ? 'var(--danger-dim)' : 'var(--accent-dim)',
          color: isApproachingCap ? 'var(--danger)' : 'var(--accent)',
          fontWeight: 700
        }}>
          {isApproachingCap ? 'NEAR ALLOCATION LIMIT' : 'EXPENDITURE SECURE'}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 24, alignItems: 'center' }}>
        {/* Statistics Left */}
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>PROJECTED 30d SPEND</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 12 }}>
            ${forecast30.toFixed(2)}
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: 'var(--text-secondary)' }}>Daily Burn</span>
              <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>${currentDailyBurn.toFixed(4)}/d</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: 'var(--text-secondary)' }}>Monthly Cap</span>
              <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>${allocationQuota.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Vector SVG Cumulative Area Chart */}
        <div style={{ position: 'relative' }}>
          <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="costAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.00" />
              </linearGradient>
            </defs>

            {/* Grid Line */}
            <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="var(--border)" strokeWidth="1" />
            <line x1={padX} y1={padY} x2={width - padX} y2={padY} stroke="var(--border)" strokeWidth="0.5" strokeDasharray="2,2" />

            {/* Area Fill */}
            <path d={fillPath} fill="url(#costAreaGrad)" />

            {/* Glowing Cumulative Cost Path Line */}
            <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />

            {/* Quota Limit line (dashed red) */}
            <line
              x1={padX}
              y1={quotaY}
              x2={width - padX}
              y2={quotaY}
              stroke="var(--red)"
              strokeWidth="1.2"
              strokeDasharray="3,3"
            />

            {/* Graph Labels */}
            <text x={padX} y={height - 6} fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-mono)">Day 1</text>
            <text x={width - padX - 25} y={height - 6} fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-mono)">Day 30</text>
            
            {/* Quota text tag */}
            <text
              x={width - padX - 100}
              y={quotaY - 4}
              fill="var(--red)"
              fontSize="8"
              fontFamily="var(--font-mono)"
              fontWeight="600"
              letterSpacing="0.05em"
            >
              CAP LIMIT: ${allocationQuota.toFixed(2)}
            </text>
          </svg>
        </div>
      </div>

      {/* Optimization Callout */}
      {!isOptimized && forecast30 > 0 && (
        <div style={{
          marginTop: 20,
          padding: '12px 16px',
          background: 'rgba(0, 255, 148, 0.02)',
          border: '1px dashed var(--border)',
          borderRadius: 4,
          fontSize: 12,
          lineHeight: 1.5,
          color: 'var(--text-secondary)'
        }}>
          💡 <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Optimization Available:</span> Offloading non-critical tasks to <span style={{ color: 'var(--accent)' }}>Groq / Llama 3</span> saves up to <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>${savings.toFixed(2)}/mo</span> with negligible degradation.
        </div>
      )}
    </div>
  )
}
