'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './TimelineScrubber.module.css'

// ── DATA ─────────────────────────────────────────────

const NODE_COLORS: Record<string, string> = {
  existing: 'rgba(255,255,255,0.35)',
  geo:      '#60a5fa',
  process:  '#fbbf24',
  material: '#a78bfa',
  aeo:      '#d4ff00',
  audience: '#f472b6',
}

const NODES = [
  // Day 0 — pre-existing
  { id:0,  day:0,  x:150, y:90,  label:'Homepage',   type:'existing', r:7 },
  { id:1,  day:0,  x:75,  y:150, label:'Services',   type:'existing', r:7 },
  { id:2,  day:0,  x:225, y:150, label:'Contact',    type:'existing', r:7 },
  // Day 5-13 — Strata initializes
  { id:3,  day:5,  x:150, y:25,  label:'Lagos',      type:'geo',      r:5 },
  { id:4,  day:8,  x:55,  y:55,  label:'Abuja',      type:'geo',      r:5 },
  { id:5,  day:11, x:245, y:55,  label:'Apapa',      type:'geo',      r:5 },
  { id:6,  day:13, x:30,  y:120, label:'Form M',     type:'process',  r:4 },
  { id:7,  day:13, x:270, y:120, label:'HS Code',    type:'process',  r:4 },
  // Day 14-28 — first deployment batch
  { id:8,  day:14, x:80,  y:215, label:'Bespoke',    type:'audience', r:4 },
  { id:9,  day:16, x:220, y:215, label:'Clearance',  type:'process',  r:4 },
  { id:10, day:18, x:150, y:180, label:'FAQPage',    type:'aeo',      r:5 },
  { id:11, day:20, x:20,  y:175, label:'Wool 400g',  type:'material', r:4 },
  { id:12, day:22, x:280, y:175, label:'Yorkshire',  type:'material', r:4 },
  { id:13, day:26, x:150, y:235, label:'AI Overview',type:'aeo',      r:5 },
  // Day 30-55
  { id:14, day:30, x:100, y:25,  label:'C-Suite',    type:'audience', r:4 },
  { id:15, day:33, x:200, y:25,  label:'Pre-clear',  type:'process',  r:4 },
  { id:16, day:38, x:20,  y:65,  label:'Duty Draw',  type:'process',  r:4 },
  { id:17, day:44, x:280, y:65,  label:'NCS Guide',  type:'aeo',      r:4 },
  { id:18, day:50, x:55,  y:250, label:'Perplexity', type:'aeo',      r:5 },
  { id:19, day:55, x:245, y:250, label:'Gemini ✓',   type:'aeo',      r:5 },
  // Day 60-90
  { id:20, day:60, x:150, y:5,   label:'ECOWAS',     type:'geo',      r:4 },
  { id:21, day:65, x:5,   y:140, label:'PH Port',    type:'geo',      r:4 },
  { id:22, day:70, x:295, y:140, label:'Lining',     type:'material', r:4 },
  { id:23, day:78, x:105, y:265, label:'Harmattan',  type:'geo',      r:4 },
  { id:24, day:85, x:195, y:265, label:'KG Dense',   type:'aeo',      r:5 },
]

const EDGES = [
  [0,1],[0,2],[0,3],[1,6],[1,11],[2,7],[2,12],[3,4],[3,5],[3,14],
  [4,6],[4,16],[5,7],[5,9],[6,8],[7,9],[8,10],[9,10],[10,13],[10,18],
  [11,12],[11,22],[12,22],[13,18],[13,19],[14,15],[15,20],[16,21],
  [17,19],[18,24],[19,24],[20,21],[21,23],[22,23],[23,24],[12,5],[3,20],
]

const REVENUE = [
  { day:21, id:'#1042', desc:'Executive Suit',        amount:'₦133,000' },
  { day:24, id:'#1018', desc:'Cargo Clearance',       amount:'₦85,000'  },
  { day:28, id:'#1042', desc:'Repeat Order',          amount:'₦133,000' },
  { day:31, id:'#1055', desc:'Wedding Suit',          amount:'₦220,000' },
  { day:35, id:'#1018', desc:'Form M Advisory',       amount:'₦120,000' },
  { day:40, id:'#1042', desc:'Corporate Wardrobe',    amount:'₦395,000' },
  { day:44, id:'#1063', desc:'HS 8471 Clearance',     amount:'₦180,000' },
  { day:50, id:'#1042', desc:'Executive Suit',        amount:'₦133,000' },
  { day:55, id:'#1018', desc:'Premium Cargo',         amount:'₦250,000' },
  { day:60, id:'#1071', desc:'Lagos–Abuja Freight',   amount:'₦310,000' },
  { day:65, id:'#1042', desc:'C-Suite Package',       amount:'₦520,000' },
  { day:70, id:'#1055', desc:'Wedding + Groomsmen',   amount:'₦440,000' },
  { day:75, id:'#1018', desc:'Enterprise Contract',   amount:'₦850,000' },
  { day:80, id:'#1042', desc:'Executive Suit',        amount:'₦133,000' },
  { day:85, id:'#1063', desc:'Pre-clearance Pack',    amount:'₦200,000' },
  { day:90, id:'#1071', desc:'Annual Freight Retainer',amount:'₦1,200,000'},
]

// ── MATH ─────────────────────────────────────────────

function impressionAt(d: number): number {
  if (d < 14) return Math.max(0, 200 + d * 25)
  const t = (d - 14) / 76
  return Math.round(62000 * (1 - Math.exp(-4.5 * t))) + (d % 7) * 380
}

const CHART_W = 400
const CHART_H = 130

// ── COMPONENT ─────────────────────────────────────────

export default function TimelineScrubber() {
  const [day, setDay] = useState(0)

  const nodeMap = useMemo(() => Object.fromEntries(NODES.map(n => [n.id, n])), [])
  const visibleNodes = useMemo(() => NODES.filter(n => n.day <= day), [day])
  const visibleIds   = useMemo(() => new Set(visibleNodes.map(n => n.id)), [visibleNodes])
  const visibleEdges = useMemo(() =>
    EDGES.filter(([a, b]) => visibleIds.has(a) && visibleIds.has(b)), [visibleIds])
  const visibleRevenue = useMemo(() =>
    REVENUE.filter(r => r.day <= day).reverse(), [day])
  const totalRevenue = useMemo(() =>
    visibleRevenue.reduce((sum, r) => sum + parseInt(r.amount.replace(/[^0-9]/g, '')), 0), [visibleRevenue])

  const currentImp = impressionAt(day)
  const deployed   = day >= 14

  // Chart path
  const chartPoints = useMemo(() => {
    const pts = []
    for (let d = 0; d <= day; d++) {
      pts.push(`${(d / 90) * CHART_W},${CHART_H - (impressionAt(d) / 65000) * CHART_H}`)
    }
    return pts
  }, [day])

  const linePath  = chartPoints.length > 1 ? `M ${chartPoints.join(' L ')}` : ''
  const areaPath  = chartPoints.length > 1
    ? `M 0,${CHART_H} L ${chartPoints.join(' L ')} L ${(day / 90) * CHART_W},${CHART_H} Z`
    : ''

  return (
    <div className={styles.wrap}>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.dayDisplay}>
          <span className={styles.dayNum}>{day}</span>
          <span className={styles.dayLabel}>DAYS DEPLOYED</span>
        </div>
        <div className={styles.statusBadge} data-deployed={String(deployed)}>
          {deployed ? '⚡ Engine Active' : '○ Pre-Deployment'}
        </div>
        <div className={styles.liveMetric}>
          <span className={styles.liveMetricVal}>{currentImp.toLocaleString()}</span>
          <span className={styles.liveMetricLabel}>IMPRESSIONS / DAY</span>
        </div>
      </div>

      {/* Scrubber */}
      <div className={styles.scrubberWrap}>
        <input
          type="range" min={0} max={90} value={day}
          onChange={e => setDay(Number(e.target.value))}
          className={styles.range}
        />
        <div className={styles.ticks}>
          {[0, 14, 30, 60, 90].map(d => (
            <span key={d} className={`${styles.tick} ${d === 14 ? styles.special : ''}`}>
              {d === 14 ? '⚡ Deploy' : `Day ${d}`}
            </span>
          ))}
        </div>
      </div>

      {/* Panels */}
      <div className={styles.panels}>

        {/* Knowledge Graph */}
        <div className={styles.panel}>
          <div className={styles.panelTitle}>
            ENTITY GRAPH · {visibleNodes.length} / {NODES.length} ENTITIES
          </div>
          <svg viewBox="0 0 300 275" className={styles.graph}>
            <AnimatePresence>
              {visibleEdges.map(([a, b]) => {
                const na = nodeMap[a], nb = nodeMap[b]
                return (
                  <motion.line
                    key={`${a}-${b}`}
                    x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth={1}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                )
              })}
            </AnimatePresence>
            <AnimatePresence>
              {visibleNodes.map(node => (
                <motion.g
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ duration: 0.35, type: 'spring', stiffness: 200 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                >
                  <circle
                    cx={node.x} cy={node.y} r={node.r}
                    fill={NODE_COLORS[node.type]}
                    style={{ filter: node.type === 'aeo' ? 'drop-shadow(0 0 4px rgba(212,255,0,0.6))' : undefined }}
                  />
                  <text
                    x={node.x} y={node.y + node.r + 9}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.4)"
                    fontSize={7}
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </motion.g>
              ))}
            </AnimatePresence>
          </svg>
          <div className={styles.graphLegend}>
            {Object.entries(NODE_COLORS).map(([type, color]) => (
              <div key={type} className={styles.legendItem}>
                <div className={styles.legendDot} style={{ background: color }} />
                <span>{type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Impression Chart */}
        <div className={styles.panel}>
          <div className={styles.panelTitle}>IMPRESSION VELOCITY · DAYS 0–90</div>
          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            className={styles.chart}
            preserveAspectRatio="none"
          >
            {/* Grid */}
            {[0.25, 0.5, 0.75].map(f => (
              <line key={f}
                x1={0} y1={CHART_H * (1 - f)} x2={CHART_W} y2={CHART_H * (1 - f)}
                stroke="rgba(255,255,255,0.04)" strokeWidth={1}
              />
            ))}
            {/* Deploy marker */}
            <line
              x1={(14 / 90) * CHART_W} y1={0}
              x2={(14 / 90) * CHART_W} y2={CHART_H}
              stroke="rgba(212,255,0,0.25)" strokeWidth={1} strokeDasharray="3,3"
            />
            {/* Area fill */}
            {areaPath && <path d={areaPath} fill="rgba(212,255,0,0.06)" />}
            {/* Line */}
            {linePath && <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" />}
            {/* Current dot */}
            {day > 0 && (
              <circle
                cx={(day / 90) * CHART_W}
                cy={CHART_H - (currentImp / 65000) * CHART_H}
                r={4} fill="var(--accent)"
              />
            )}
          </svg>
          <div className={styles.chartAxis}>
            {[0, 14, 30, 60, 90].map(d => (
              <span key={d}>D{d}</span>
            ))}
          </div>
          <div className={styles.chartStats}>
            <div>
              <span className={styles.statVal}>{currentImp.toLocaleString()}</span>
              <span className={styles.statLabel}>NOW</span>
            </div>
            <div>
              <span className={styles.statVal}>{impressionAt(90).toLocaleString()}</span>
              <span className={styles.statLabel}>DAY 90 MAX</span>
            </div>
            <div>
              <span className={styles.statVal}>{visibleNodes.length}</span>
              <span className={styles.statLabel}>ENTITIES LIVE</span>
            </div>
          </div>
        </div>

      </div>

      {/* Revenue Ledger */}
      <div className={styles.revenueSection}>
        <div className={styles.revenueMeta}>
          <div className={styles.panelTitle}>ATTRIBUTION LEDGER</div>
          <div className={styles.revenueTotalWrap}>
            <span className={styles.revenueTotal}>
              ₦{(totalRevenue / 1000000).toFixed(2)}M
            </span>
            <span className={styles.revenueTotalLabel}>TOTAL ATTRIBUTED · DAY {day}</span>
          </div>
        </div>
        <div className={styles.revenueList}>
          <AnimatePresence mode="popLayout">
            {visibleRevenue.length === 0 ? (
              <p className={styles.txEmpty}>No revenue events yet — drag past Day 21.</p>
            ) : (
              visibleRevenue.map(tx => (
                <motion.div
                  key={`${tx.day}-${tx.id}`}
                  className={styles.txCard}
                  initial={{ opacity: 0, x: -16, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  layout
                >
                  <div className={styles.txId}>{tx.id}</div>
                  <div className={styles.txDesc}>{tx.desc}</div>
                  <div className={styles.txDay}>Day {tx.day}</div>
                  <div className={styles.txAmount}>{tx.amount}</div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  )
}
