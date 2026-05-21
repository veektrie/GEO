'use client'

import { useEffect, useRef } from 'react'

interface Node {
  id: number
  label: string
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
}

interface Edge {
  source: number
  target: number
}

interface EntityGraphCanvasProps {
  entities: string[]
}

export default function EntityGraphCanvas({ entities }: EntityGraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions with high-density DPI support
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = 200 * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Build unique nodes based on top entities list + filler nodes
    const nodeLabels = [...entities]
    if (nodeLabels.length < 8) {
      const fillers = ['Authority Node', 'Semantic Cluster', 'Citation Hub', 'Pillar Entity', 'Index Anchor']
      for (let i = 0; nodeLabels.length < 8 && i < fillers.length; i++) {
        nodeLabels.push(fillers[i])
      }
    }

    const w = canvas.width / window.devicePixelRatio
    const h = 200

    const nodes: Node[] = nodeLabels.map((label, index) => {
      // Spread them around the center
      const angle = (index / nodeLabels.length) * Math.PI * 2
      const radius = 30 + Math.random() * 50
      return {
        id: index,
        label,
        x: w / 2 + Math.cos(angle) * radius,
        y: h / 2 + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: label === entities[0] ? 6 : 4,
        color: label === entities[0] ? 'rgba(212, 255, 0, 1)' : 'rgba(212, 255, 0, 0.65)',
      }
    })

    // Establish edges (connecting node 0 to all, and others in sequence)
    const edges: Edge[] = []
    for (let i = 1; i < nodes.length; i++) {
      edges.push({ source: 0, target: i })
      if (i < nodes.length - 1) {
        edges.push({ source: i, target: i + 1 })
      }
    }

    let animationId: number

    const tick = () => {
      ctx.clearRect(0, 0, w, h)

      // 1. Update Physics (simple attract-repel floating forces)
      nodes.forEach((node, i) => {
        // Friction / drag
        node.vx *= 0.99
        node.vy *= 0.99

        // Gravity pull to center
        const dx = w / 2 - node.x
        const dy = h / 2 - node.y
        node.vx += dx * 0.0005
        node.vy += dy * 0.0005

        // Repel from other nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j]
          const rx = other.x - node.x
          const ry = other.y - node.y
          const dist = Math.hypot(rx, ry) || 1
          if (dist < 60) {
            const force = (60 - dist) * 0.001
            node.vx -= (rx / dist) * force
            node.vy -= (ry / dist) * force
            other.vx += (rx / dist) * force
            other.vy += (ry / dist) * force
          }
        }

        // Apply velocity & boundary restraint
        node.x += node.vx
        node.y += node.vy

        const pad = 10
        if (node.x < pad) { node.x = pad; node.vx *= -1 }
        if (node.x > w - pad) { node.x = w - pad; node.vx *= -1 }
        if (node.y < pad) { node.y = pad; node.vy *= -1 }
        if (node.y > h - pad) { node.y = h - pad; node.vy *= -1 }
      })

      // 2. Draw Edges (Relationship Vectors)
      ctx.lineWidth = 1
      edges.forEach(edge => {
        const s = nodes[edge.source]
        const t = nodes[edge.target]
        const grad = ctx.createLinearGradient(s.x, s.y, t.x, t.y)
        grad.addColorStop(0, 'rgba(212, 255, 0, 0.25)')
        grad.addColorStop(1, 'rgba(212, 255, 0, 0.05)')

        ctx.strokeStyle = grad
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(t.x, t.y)
        ctx.stroke()
      })

      // 3. Draw Nodes ( glowing entity clusters )
      nodes.forEach(node => {
        // Glowing aura
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius + 6, 0, Math.PI * 2)
        ctx.fillStyle = node.color.replace('1)', '0.08)').replace('0.65)', '0.05)')
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.fill()

        // Monospaced text tags
        ctx.font = '7px var(--font-mono)'
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'
        ctx.textAlign = 'center'
        // Wrap label if too long for cleaner visualization
        const shortLabel = node.label.length > 18 ? node.label.slice(0, 15) + '...' : node.label
        ctx.fillText(shortLabel.toUpperCase(), node.x, node.y - node.radius - 4)
      })

      animationId = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [entities])

  return (
    <div style={{ position: 'relative', width: '100%', height: 200, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(212,255,0,0.06)', borderRadius: 8, overflow: 'hidden', marginTop: 12 }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', top: 12, right: 12, fontSize: 8, fontFamily: 'var(--font-mono)', color: 'rgba(212, 255, 0, 0.4)', letterSpacing: '0.15em', pointerEvents: 'none' }}>
        SEMANTIC TOPOLOGY VECTORS
      </div>
    </div>
  )
}
