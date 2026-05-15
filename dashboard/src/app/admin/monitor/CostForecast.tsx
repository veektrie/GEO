'use client'
import React, { useState, useEffect } from 'react'
import styles from '../admin.module.css'

export default function CostForecast({ kpis }: { kpis: any }) {
  // Use current KPI burn to forecast 30-day spend
  const currentDailyBurn = kpis?.totalCostUsd || 0
  const forecast30 = currentDailyBurn * 30
  
  // Calculate savings if moved to Cloudflare Llama 3 (mock assumption: 80% cheaper than OpenAI/Claude)
  const isOptimized = currentDailyBurn < 1.0 // threshold
  const savings = forecast30 * 0.8

  return (
    <div className={styles.card} style={{ borderColor: 'var(--border)' }}>
      <div className={styles.cardHeader}>
        <div className={styles.cardTitle}>$ Cost Forecasting</div>
        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
          30-DAY PROJECTION
        </div>
      </div>
      
      <div style={{ padding: '20px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.05em' }}>PROJECTED MONTHLY API SPEND</div>
        <div style={{ fontSize: 42, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-primary)' }}>
          ${forecast30.toFixed(2)}
        </div>
        
        {!isOptimized && forecast30 > 0 && (
          <div style={{ marginTop: 24, padding: 16, background: 'rgba(245, 158, 11, 0.05)', borderRadius: 8, border: '1px dashed rgba(245, 158, 11, 0.2)' }}>
            <div style={{ fontSize: 13, color: 'var(--warning)', marginBottom: 8, fontWeight: 500 }}>
              Optimization Available
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Migrating core extraction tasks to <span style={{ color: 'var(--text-primary)' }}>Cloudflare Llama 3</span> could save up to <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>${savings.toFixed(2)}/mo</span> while maintaining 94% accuracy.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
