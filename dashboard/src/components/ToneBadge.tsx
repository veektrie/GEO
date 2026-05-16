import React from 'react'

export const TONES = [
  'informational', 'academic', 'investigative', 'thought_leadership',
  'sales', 'urgency', 'proof', 'problem_solution',
  'deluxe', 'challenger', 'empathetic', 'narrative', 'conversational',
  'educational', 'technical', 'clinical', 'financial', 'legal'
]

export const TONE_CATEGORIES: Record<string, string[]> = {
  'Authority': ['informational', 'academic', 'investigative', 'thought_leadership'],
  'Conversion': ['sales', 'urgency', 'proof', 'problem_solution'],
  'Brand': ['deluxe', 'challenger', 'empathetic', 'narrative', 'conversational'],
  'Industry': ['educational', 'technical', 'clinical', 'financial', 'legal']
}

export function ToneBadge({ tone }: { tone?: string }) {
  if (!tone) tone = 'informational'
  
  let categoryStr = 'unknown'
  for (const [cat, tones] of Object.entries(TONE_CATEGORIES)) {
    if (tones.includes(tone)) {
      categoryStr = cat.toLowerCase()
      break
    }
  }

  const colorMap: Record<string, { bg: string, color: string }> = {
    authority: { bg: '#1e3a8a', color: '#93c5fd' },
    conversion: { bg: '#064e3b', color: '#6ee7b7' },
    brand: { bg: '#4c1d95', color: '#c4b5fd' },
    industry: { bg: '#3f3f46', color: '#d4d4d8' },
    unknown: { bg: '#3f3f46', color: '#d4d4d8' }
  }

  const { bg, color } = colorMap[categoryStr]

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '2px 8px',
      borderRadius: '4px',
      fontSize: '0.7rem',
      fontWeight: 600,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      backgroundColor: bg,
      color: color,
      border: `1px solid ${color}40`,
      marginLeft: '8px'
    }}>
      {tone.replace('_', ' ')}
    </span>
  )
}
