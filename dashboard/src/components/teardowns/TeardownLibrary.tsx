'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import TeardownDiagram from './TeardownDiagram'
import TeardownLogo from './TeardownLogo'
import type {
  DiagramType,
  TeardownCategory,
  TeardownLogo as Logo,
} from '@/data/teardowns-structured'
import styles from '@/app/(public)/teardowns/teardowns.module.css'

export interface LibraryCard {
  slug: string
  companyName: string
  sector: string
  label: string
  format: 'Full-length' | 'Short'
  category: TeardownCategory
  headline: string
  bottleneck: string
  logo: Logo
  diagram: DiagramType
  contains: string
}

type Filter = 'all' | 'full' | 'short' | TeardownCategory

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'full', label: 'Full-length' },
  { id: 'short', label: 'Short' },
  { id: 'payments', label: 'Payments and banking' },
  { id: 'ai', label: 'AI and data' },
  { id: 'gtm', label: 'GTM and sales' },
  { id: 'other', label: 'Other sectors' },
]

function matches(card: LibraryCard, filter: Filter): boolean {
  if (filter === 'all') return true
  if (filter === 'full') return card.format === 'Full-length'
  if (filter === 'short') return card.format === 'Short'
  return card.category === filter
}

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

/*
 * Every card is in the server HTML with its own direct link, so the library
 * works without JavaScript. Filter and preview are enhancements on top.
 */
export default function TeardownLibrary({ cards }: { cards: LibraryCard[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const cardButtons = useRef(new Map<string, HTMLButtonElement>())

  const selected = cards.find((card) => card.slug === selectedSlug) ?? null
  const visibleCount = cards.filter((card) => matches(card, filter)).length

  useEffect(() => {
    const preview = previewRef.current
    if (!selectedSlug || !preview) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    preview.focus({ preventScroll: true })
    preview.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' })
  }, [selectedSlug])

  const applyFilter = (next: Filter) => {
    setFilter(next)
    if (selected && !matches(selected, next)) setSelectedSlug(null)
  }

  const backToAll = () => {
    const button = selectedSlug ? cardButtons.current.get(selectedSlug) : undefined
    setSelectedSlug(null)
    setFilter('all')
    button?.focus()
  }

  const preview = selected && (
    <div
      ref={previewRef}
      className={styles.preview}
      role="region"
      aria-label={`Preview: ${selected.companyName}`}
      tabIndex={-1}
    >
      <div>
        <h3>{selected.companyName}</h3>
        <p>{selected.bottleneck}</p>
        <p className={styles.route}>aeostrata.com/teardowns/{selected.slug}</p>
      </div>
      <p>{selected.contains}</p>
      <div className={styles.actions}>
        <Link href={`/teardowns/${selected.slug}`} className={styles.ctaGreen}>
          Open the teardown
        </Link>
        <button type="button" className={styles.ctaGhost} onClick={backToAll}>
          Back to all
        </button>
      </div>
    </div>
  )

  const renderGroup = (format: LibraryCard['format'], heading: string, gridClass: string) => {
    const group = cards.filter((card) => card.format === format)
    return (
      <section hidden={!group.some((card) => matches(card, filter))}>
        <h2 className={styles.sectionTitle}>{heading}</h2>
        <div className={cx(gridClass, filter !== 'all' && styles.filtered)}>
          {group.map((card) => {
            const isSelected = card.slug === selectedSlug
            return (
              <article
                key={card.slug}
                hidden={!matches(card, filter)}
                className={cx(
                  styles.card,
                  isSelected && styles.cardSelected,
                  selected !== null && !isSelected && styles.cardDimmed
                )}
              >
                <div className={styles.visual}>
                  <TeardownLogo logo={card.logo} companyName={card.companyName} />
                  <TeardownDiagram type={card.diagram} />
                </div>
                <span className={styles.tag}>{isSelected ? '✓ Selected' : card.format}</span>
                <div className={styles.cardBody}>
                  <h3>
                    <button
                      type="button"
                      ref={(node) => {
                        if (node) cardButtons.current.set(card.slug, node)
                        else cardButtons.current.delete(card.slug)
                      }}
                      className={styles.cardSelect}
                      aria-pressed={isSelected}
                      aria-describedby={`line-${card.slug}`}
                      onClick={() => setSelectedSlug(isSelected ? null : card.slug)}
                    >
                      {card.companyName}
                    </button>
                  </h3>
                  <p className={styles.sector}>
                    <span>{card.sector}</span>
                    <span>{card.label}</span>
                  </p>
                  <p className={styles.line} id={`line-${card.slug}`}>
                    {card.headline}
                  </p>
                  <Link
                    href={`/teardowns/${card.slug}`}
                    className={styles.cardLink}
                    aria-label={`Open the ${card.companyName} teardown`}
                  >
                    Open
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
        {selected?.format === format && preview}
      </section>
    )
  }

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter teardowns">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.filterButton}
            aria-pressed={filter === item.id}
            onClick={() => applyFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className={styles.srOnly} role="status">
        {filter === 'all' ? '' : `Showing ${visibleCount} of ${cards.length} named teardowns`}
      </p>
      {renderGroup('Full-length', 'Full-length', styles.featured)}
      {renderGroup('Short', 'Short reads', styles.shortGrid)}
    </>
  )
}
