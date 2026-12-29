import { describe, expect, it } from 'vitest'
import { TEARDOWNS } from '@/data/teardowns'
import {
  getRelatedTeardowns,
  PRIVATE_TEARDOWNS,
  PUBLIC_TEARDOWNS,
} from '@/data/teardowns-structured'
import { cleanTeardownBody } from './cleanTeardownBody'

const BANNED =
  /paid (client )?engagement|paid client|\bKage\b|\bKenn\b|free teardown|teardown, free|TD-\d{4}|plan date|teardown id|base draft|prepared for|our (meeting|conversation)|[\u2013\u2014]/i

describe('cleanTeardownBody', () => {
  it.each(TEARDOWNS.map((t) => [t.slug, t.bodyMarkdown] as const))(
    'removes internal and engagement wording from %s',
    (_slug, body) => {
      const cleaned = cleanTeardownBody(body)
      expect(cleaned.match(BANNED)).toBeNull()
      expect(cleaned).not.toMatch(/^## (sources|what was thin)/im)
      // The full text stays: only notes and appendices go.
      expect(cleaned.length).toBeGreaterThan(body.length * 0.45)
    }
  )

  it('keeps numbered lists and tables on their own lines', () => {
    const edemics = cleanTeardownBody(TEARDOWNS.find((t) => t.slug === 'edemics')!.bodyMarkdown)
    expect(edemics.match(/^\d\. /gm)).toHaveLength(8)
    const heatmap = cleanTeardownBody(TEARDOWNS.find((t) => t.slug === 'heatmap')!.bodyMarkdown)
    expect(heatmap.match(/^\| \d \|/gm)).toHaveLength(7)
  })
})

describe('structured teardowns', () => {
  it('lists 10 named, 3 featured, without the self-analysis', () => {
    expect(PUBLIC_TEARDOWNS).toHaveLength(10)
    expect(PUBLIC_TEARDOWNS.filter((t) => t.featured).map((t) => t.slug)).toEqual([
      'heatmap',
      'act101-ai',
      'edemics',
    ])
    expect(PUBLIC_TEARDOWNS.some((t) => t.slug === 'strata-self-analysis')).toBe(false)
  })

  it('keeps structured and private copy clean', () => {
    const copy = JSON.stringify([
      PUBLIC_TEARDOWNS.map(({ bodyMarkdown: _body, ...rest }) => rest),
      PRIVATE_TEARDOWNS,
    ])
    expect(copy.match(BANNED)).toBeNull()
  })

  it('carries no figures, dates or prices in private entries beyond the approved 30 days', () => {
    const text = PRIVATE_TEARDOWNS.map((t) =>
      [t.sector, t.bottleneck, ...t.evidence, t.firstMove].join(' ')
    ).join(' ')
    expect(text.replace('first 30 days', '')).not.toMatch(/\d|[$€£₦]/)
  })

  it('relates only named teardowns, never the current one', () => {
    for (const t of PUBLIC_TEARDOWNS) {
      const related = getRelatedTeardowns(t.slug)
      expect(related).toHaveLength(3)
      expect(new Set(related.map((r) => r.slug)).size).toBe(3)
      expect(related.map((r) => r.slug)).not.toContain(t.slug)
    }
  })
})
