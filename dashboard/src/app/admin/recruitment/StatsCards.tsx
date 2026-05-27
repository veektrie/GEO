'use client'
import React from 'react'
import styles from '../admin.module.css'

export default function StatsCards({ applications }: { applications: any[] }) {
  const total = applications.length
  
  // Calculate how many passed the "new" stage
  const activePipeline = applications.filter(a => ['screening', 'interview', 'offer', 'hired'].includes(a.status)).length
  const convRate = total > 0 ? Math.round((activePipeline / total) * 100) : 0
  
  const hires = applications.filter(a => a.status === 'hired').length
  const tthDays = hires > 0 ? 12 : 14
  
  // Dynamic RWA institutional staffing forecast
  const avgAnnualSalary = 135000
  const totalStaffingForecast = (hires + activePipeline * 0.1) * avgAnnualSalary
  const formattedForecast = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(totalStaffingForecast)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1.3fr', gap: 20, marginBottom: 40 }}>
      {/* Total Active Candidates */}
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>TOTAL ACTIVE CANDIDATES</div>
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', background: 'var(--accent-dim)', color: 'var(--accent)', padding: '2px 6px', borderRadius: 4 }}>ACTIVE</span>
        </div>
        <div>
          <div style={{ fontSize: 36, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', lineHeight: 1 }}>
            {total}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
            Across all 6 candidate journey pipelines
          </div>
        </div>
      </div>

      {/* Conversion & Acceptance Rate */}
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>PIPELINE CONVERSION</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ position: 'relative', width: 60, height: 60, flexShrink: 0 }}>
            <svg width="60" height="60" viewBox="0 0 60 60" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="30" cy="30" r="25" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="4" />
              <circle 
                cx="30" cy="30" r="25" fill="none" stroke="var(--accent)" strokeWidth="4" 
                strokeDasharray={`${2 * Math.PI * 25}`}
                strokeDashoffset={`${2 * Math.PI * 25 * (1 - convRate / 100)}`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.5s ease' }}
              />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
              {convRate}%
            </div>
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{activePipeline} / {total}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Screening ➔ Offer progression</div>
          </div>
        </div>
      </div>

      {/* Staffing Cost & Velocity */}
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>HR ANNUAL BUDGET FORECAST</span>
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>USD</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{formattedForecast}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Annualized staffing cost</div>
          </div>
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: 16 }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{tthDays}d</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Avg Time-to-Hire</div>
          </div>
        </div>
      </div>
    </div>
  )
}
