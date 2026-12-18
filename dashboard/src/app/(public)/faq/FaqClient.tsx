'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import styles from './faq.module.css'
import type { FAQItem, FAQCategory } from '@/data/faqs'

interface FaqClientProps {
  faqs: FAQItem[]
}

const CATEGORY_LABELS: Record<FAQCategory | 'all', string> = {
  all: 'All Questions',
  'gtm-engineering': 'GTM Engineering',
  'data-enrichment': 'Data and Enrichment',
  deliverability: 'Deliverability',
  'revops-measurement': 'HubSpot and Measurement',
  'teardown-engagements': 'Teardown and Engagements',
  'aeo-seo': 'AEO and SEO',
}

export default function FaqClient({ faqs }: FaqClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: faqs.length }
    faqs.forEach((faq) => {
      counts[faq.category] = (counts[faq.category] || 0) + 1
    })
    return counts
  }, [faqs])

  // Filtered FAQs based on category and search query
  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return faqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === 'all' || faq.category === selectedCategory

      if (!matchesCategory) return false
      if (!query) return true

      const matchesQuestion = faq.question.toLowerCase().includes(query)
      const matchesAnswer = faq.answer.toLowerCase().includes(query)
      const matchesKeywords = faq.keywords.some((kw) => kw.toLowerCase().includes(query))

      return matchesQuestion || matchesAnswer || matchesKeywords
    })
  }, [faqs, selectedCategory, searchQuery])

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* ── Hero Section ── */}
        <header className={styles.hero}>
          <div className={styles.heroBadge}>
            <span>◎</span>
            <span>Strata FAQ</span>
          </div>
          <h1 className={styles.heroTitle}>GTM Engineering Questions, Answered Directly</h1>
          <p className={styles.heroSubtitle}>
            Direct answers on GTM engineering, signal-based outbound, Clay enrichment, deliverability, HubSpot RevOps, teardowns and engagements. We write the answer first, then the evidence.
          </p>
        </header>

        {/* ── Search & Filter Controls ── */}
        <div className={styles.controls}>
          <div className={styles.searchWrapper}>
            <svg
              className={styles.searchIcon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, technology, pricing, or architecture..."
              className={styles.searchInput}
              aria-label="Search frequently asked questions"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className={styles.clearSearchBtn}
                aria-label="Clear search query"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className={styles.categoryTabs} role="tablist" aria-label="FAQ categories">
            {(Object.keys(CATEGORY_LABELS) as Array<FAQCategory | 'all'>).map((catKey) => {
              const isActive = selectedCategory === catKey
              return (
                <button
                  key={catKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.categoryTab} ${isActive ? styles.categoryTabActive : ''}`}
                  onClick={() => setSelectedCategory(catKey)}
                >
                  <span>{CATEGORY_LABELS[catKey]}</span>
                  <span className={styles.tabBadge}>
                    ({categoryCounts[catKey] || 0})
                  </span>
                </button>
              )
            })}
          </div>

          {/* Status Row */}
          <div className={styles.statusRow}>
            <span>
              Showing {filteredFaqs.length} of {faqs.length} verified answers
            </span>
            {searchQuery && (
              <span>Filtered by keyword: &ldquo;{searchQuery}&rdquo;</span>
            )}
          </div>
        </div>

        {/* ── FAQ List (Semantic Native Accordion) ── */}
        {filteredFaqs.length > 0 ? (
          <div className={styles.faqList}>
            {filteredFaqs.map((faq, index) => (
              <>
              {(index === 0 || filteredFaqs[index - 1].category !== faq.category) && (
                <h2 key={`cat-${faq.category}`} className={styles.categoryHeading}>{CATEGORY_LABELS[faq.category]}</h2>
              )}
              <details key={faq.id} className={styles.faqCard} id={faq.id}>
                <summary className={styles.faqSummary}>
                  <div className={styles.faqSummaryLeft}>
                    <span className={styles.faqCategoryPill}>
                      {CATEGORY_LABELS[faq.category]}
                    </span>
                    <h3>{faq.question}</h3>
                  </div>
                  <span className={styles.faqIcon} aria-hidden="true">+</span>
                </summary>
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                  {faq.keywords && faq.keywords.length > 0 && (
                    <div className={styles.keywordsRow}>
                      <span className={styles.keywordsLabel}>Indexed Topics:</span>
                      {faq.keywords.map((kw, i) => (
                        <span key={i} className={styles.keywordBadge}>
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </details>
              </>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyTitle}>No matching entries found</div>
            <p className={styles.emptySubtitle}>
              No FAQ matches &ldquo;{searchQuery}&rdquo; in this category. Try adjusting your
              search or reset filters.
            </p>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
              }}
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* ── Call To Action ── */}
        <section className={styles.ctaSection} aria-label="Further consultation">
          <h2 className={styles.ctaTitle}>Still have a pipeline leak to name?</h2>
          <p className={styles.ctaSubtitle}>
            We review every teardown brief directly and state the leaks in priority order.
          </p>
          <div className={styles.ctaButtonGroup}>
            <Link
              href="/#diagnostic-form"
              className={styles.ctaPrimaryBtn}
              id="cta-faq-teardown"
            >
              Request a GTM teardown
            </Link>
            <Link
              href="/pricing"
              className={styles.ctaGhostBtn}
              id="cta-faq-pricing"
            >
              See engagement models
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
