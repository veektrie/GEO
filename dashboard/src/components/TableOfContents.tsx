'use client'

import { useEffect, useState, useCallback } from 'react'
import styles from '@/app/(public)/insights/insights.module.css'

interface TocItem {
  id: string
  text: string
  level: 'h2' | 'h3'
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.post-body h2, .post-body h3'))
    const items: TocItem[] = elements.map((el) => ({
      id: el.id,
      text: el.textContent || '',
      level: el.tagName.toLowerCase() as 'h2' | 'h3',
    })).filter((item) => item.id && item.text)
    setHeadings(items)
  }, [])

  const handleScroll = useCallback(() => {
    const scrollPos = window.scrollY + 120
    let current = ''
    for (const heading of headings) {
      const el = document.getElementById(heading.id)
      if (el && el.offsetTop <= scrollPos) {
        current = heading.id
      }
    }
    setActiveId(current)
  }, [headings])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  if (headings.length === 0) return null

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <div className={styles.tocLabel}>Contents</div>
      <ul className={styles.tocList}>
        {headings.map((h) => (
          <li key={h.id} className={styles.tocItem}>
            <a
              href={`#${h.id}`}
              className={`${styles.tocLink} ${h.level === 'h3' ? styles.tocLinkH3 : ''} ${activeId === h.id ? styles.tocLinkActive : ''}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
