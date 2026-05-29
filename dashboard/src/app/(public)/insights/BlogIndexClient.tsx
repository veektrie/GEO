'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import NewsletterStrip from '@/components/NewsletterStrip'
import { FeaturedCard, PostCard } from '@/components/BlogPostCard'
import styles from './insights.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
}

interface Category {
  _id: string
  title: string
  slug: string
  color?: string
}

interface BlogIndexClientProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  posts: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  featuredPost: any | null
  categories: Category[]
}

export default function BlogIndexClient({
  posts,
  featuredPost,
  categories,
}: BlogIndexClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredPosts =
    activeCategory === 'all'
      ? posts
      : posts.filter((p) => p.category?.slug === activeCategory)

  return (
    <>
      {/* ── Featured Post ── */}
      {featuredPost && (
        <section className={styles.featuredSection}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <FeaturedCard post={featuredPost} />
          </motion.div>
        </section>
      )}

      {/* ── Newsletter Strip ── */}
      <NewsletterStrip />

      {/* ── Category Filter Bar ── */}
      {categories.length > 0 && (
        <div className={styles.filterBar}>
          <div className={styles.filterInner}>
            <button
              id="filter-all"
              className={`${styles.filterTab} ${activeCategory === 'all' ? styles.filterTabActive : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Articles
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                id={`filter-${cat.slug}`}
                className={`${styles.filterTab} ${activeCategory === cat.slug ? styles.filterTabActive : ''}`}
                onClick={() => setActiveCategory(cat.slug)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Post Grid ── */}
      <section className={styles.gridSection}>
        <div className={styles.gridSectionLabel}>
          {activeCategory === 'all'
            ? `All Articles · ${filteredPosts.length} published`
            : `${categories.find((c) => c.slug === activeCategory)?.title || activeCategory} · ${filteredPosts.length} article${filteredPosts.length !== 1 ? 's' : ''}`}
        </div>

        {filteredPosts.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateTitle}>No articles in this category yet.</div>
            <p className={styles.emptyStateSub}>The engine is writing. Check back shortly.</p>
          </div>
        ) : (
          <div className={styles.postGrid}>
            {filteredPosts.map((post, i) => (
              <motion.div
                key={post._id}
                initial="hidden"
                animate="visible"
                custom={i}
                variants={fadeUp}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
