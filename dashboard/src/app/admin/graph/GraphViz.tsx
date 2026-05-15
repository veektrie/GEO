'use client'
import React, { useState, useEffect, useCallback, useRef } from 'react'
import styles from '../admin.module.css'

interface GraphNode { id: string; label: string; type: string; cx: number; cy: number; r: number; connections: number }
interface GraphEdge { from: string; to: string; predicate: string }

const TYPE_COLORS: Record<string, string> = {
  Organization: '#00FF94',
  Location:     '#60a5fa',
  Service:      '#a78bfa',
  Person:       '#fb923c',
  Product:      '#fbbf24',
  default:      '#64748b',
}

function buildLayout(entities: any[], relationships: any[]): { nodes: GraphNode[]; edges: GraphEdge[] } {
  if (!entities.length) return { nodes: [], edges: [] }

  // Count connections per entity
  const connCount: Record<string, number> = {}
  relationships.forEach(r => {
    connCount[r.subject] = (connCount[r.subject] || 0) + 1
    connCount[r.object]  = (connCount[r.object]  || 0) + 1
  })

  const W = 760, H = 420
  const nodes: GraphNode[] = entities.slice(0, 40).map((e, i) => {
    const angle = (i / Math.min(entities.length, 40)) * Math.PI * 2
    const radius = entities.length > 10 ? 160 : 120
    const cx = W / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * 40
    const cy = H / 2 + Math.sin(angle) * radius + (Math.random() - 0.5) * 40
    const conns = connCount[e.name] || 0
    return { id: e.name, label: e.name, type: e.type || 'default', cx, cy, r: Math.min(24, 10 + conns * 2), connections: conns }
  })

  const nodeIds = new Set(nodes.map(n => n.id))
  const edges: GraphEdge[] = relationships
    .filter(r => nodeIds.has(r.subject) && nodeIds.has(r.object))
    .slice(0, 80)
    .map(r => ({ from: r.subject, to: r.object, predicate: r.predicate }))

  return { nodes, edges }
}

export default function GraphViz({
  selectedTenant,
  projects,
}: { selectedTenant: string; projects: { id: string; name: string }[] }) {
  const [entities, setEntities] = useState<any[]>([])
  const [relationships, setRelationships] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [hovered, setHovered] = useState<GraphNode | null>(null)
  const [layout, setLayout] = useState<{ nodes: GraphNode[]; edges: GraphEdge[] }>({ nodes: [], edges: [] })

  const fetchData = useCallback(async () => {
    if (!selectedTenant) { setLayout({ nodes: [], edges: [] }); return }
    setLoading(true)
    try {
      const [eRes, rRes] = await Promise.all([
        fetch(`/api/admin/tenants/${selectedTenant}`),
        fetch(`/api/admin/triplets?tenant=${selectedTenant}&size=200`),
      ])
      const eData = await eRes.json()
      const rData = await rRes.json()
      const ents = eData.entities || []
      const rels = rData.triplets || []
      setEntities(ents)
      setRelationships(rels)
      setLayout(buildLayout(ents, rels))
    } catch {}
    setLoading(false)
  }, [selectedTenant])

  useEffect(() => { fetchData() }, [fetchData])

  const { nodes, edges } = layout
  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]))

  const totalConnections = relationships.length
  const entityTypes = [...new Set(entities.map(e => e.type).filter(Boolean))]

  return (
    <div>
      {/* Stats */}
      <div className={styles.graphStats}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Entities</div>
          <div className={styles.kpiValue}>{entities.length}</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
          <div className={styles.kpiLabel}>Relationships</div>
          <div className={styles.kpiValue}>{totalConnections.toLocaleString()}</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiInfo}`}>
          <div className={styles.kpiLabel}>Entity Types</div>
          <div className={styles.kpiValue}>{entityTypes.length}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Avg Connections</div>
          <div className={styles.kpiValue}>
            {entities.length ? (totalConnections * 2 / entities.length).toFixed(1) : '0'}
          </div>
        </div>
      </div>

      {!selectedTenant ? (
        <div className={styles.graphVizWrap}>
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⬢</div>
            <div className={styles.emptyMsg}>Select a tenant above to visualize their knowledge graph.</div>
          </div>
        </div>
      ) : loading ? (
        <div className={styles.graphVizWrap}>
          <div className={styles.emptyMsg}>Building graph layout...</div>
        </div>
      ) : nodes.length === 0 ? (
        <div className={styles.graphVizWrap}>
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⬡</div>
            <div className={styles.emptyMsg}>No entities found for this tenant.</div>
          </div>
        </div>
      ) : (
        <div className={styles.graphVizWrap}>
          <svg viewBox="0 0 760 420" width="100%" height="420" className={styles.graphVizSvg}>
            {/* Edges */}
            {edges.map((e, i) => {
              const a = nodeMap[e.from], b = nodeMap[e.to]
              if (!a || !b) return null
              return (
                <line key={i}
                  x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
                  stroke="rgba(255,255,255,0.07)" strokeWidth={1}
                />
              )
            })}

            {/* Nodes */}
            {nodes.map(node => {
              const color = TYPE_COLORS[node.type] || TYPE_COLORS.default
              const isHov = hovered?.id === node.id
              return (
                <g key={node.id} style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHovered(node)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <circle cx={node.cx} cy={node.cy} r={node.r + (isHov ? 4 : 0)}
                    fill={`${color}18`}
                    stroke={isHov ? color : `${color}55`}
                    strokeWidth={isHov ? 2 : 1}
                    style={{ transition: 'all 0.2s' }}
                  />
                  <text x={node.cx} y={node.cy + 4} textAnchor="middle"
                    fill={color} fontSize={node.r > 16 ? 9 : 7}
                    fontFamily="var(--font-mono)"
                    style={{ userSelect: 'none', pointerEvents: 'none' }}
                  >
                    {node.label.slice(0, 12)}{node.label.length > 12 ? '…' : ''}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Tooltip */}
          {hovered && (
            <div style={{
              position: 'absolute', bottom: 16, left: 16,
              background: 'var(--bg-elevated)', border: '1px solid var(--border-bright)',
              borderRadius: 8, padding: '10px 14px',
              fontFamily: 'var(--font-mono)', fontSize: 11,
              color: 'var(--text-secondary)', maxWidth: 240,
            }}>
              <div style={{ color: TYPE_COLORS[hovered.type] || TYPE_COLORS.default, fontWeight: 600, marginBottom: 4 }}>
                {hovered.label}
              </div>
              <div style={{ color: 'var(--text-muted)' }}>Type: {hovered.type || 'Unknown'}</div>
              <div style={{ color: 'var(--text-muted)' }}>Connections: {hovered.connections}</div>
            </div>
          )}

          {/* Legend */}
          <div style={{
            position: 'absolute', top: 12, right: 12,
            background: 'var(--bg-elevated)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '10px 14px',
            display: 'flex', flexDirection: 'column', gap: 6,
          }}>
            {Object.entries(TYPE_COLORS).filter(([k]) => k !== 'default').map(([type, color]) => (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                {type}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
