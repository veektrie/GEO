import type { Metadata } from 'next'
import { getPosts, getFeaturedPost, getCategories } from '@/lib/sanity/queries'
import BlogIndexClient from './BlogIndexClient'
import styles from './insights.module.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export const metadata: Metadata = {
  title: 'Insights | Strata',
  description:
    'Competitive intelligence, AEO research, and content architecture analysis from the Strata engine. Signal over noise.',
  alternates: { canonical: `${SITE_URL}/insights` },
  openGraph: {
    title: 'Insights | Strata',
    description: 'Competitive intelligence, AEO research, and content architecture analysis from the Strata engine.',
    url: `${SITE_URL}/insights`,
    type: 'website',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────

const LD_BLOG = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Strata Insights',
  url: `${SITE_URL}/insights`,
  description: 'Competitive intelligence, AEO research, and content architecture analysis from the Strata engine.',
  publisher: {
    '@type': 'Organization',
    name: 'Strata',
    url: SITE_URL,
  },
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function InsightsPage() {
  const [posts, featuredPost, categories] = await Promise.all([
    getPosts(),
    getFeaturedPost(),
    getCategories(),
  ])

  const nonFeaturedPosts = featuredPost
    ? posts.filter((p: { _id: string }) => p._id !== featuredPost._id)
    : posts

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_BLOG) }}
      />

      <div className={styles.page}>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroInner}>
              <div className={styles.heroLeft}>
                <div className={styles.heroLabel}>Insights · Authority Intelligence</div>
                <h1 className={styles.heroTitle}>The Authority<br />Compendium.</h1>
                <p className={styles.heroSub}>
                  Signal over noise. Each piece of research published here passes the same triangulation standard as my GTM architecture work.
                </p>
              </div>
              <div className={styles.heroRight}>
                <span className={styles.postCountBadge}>
                  {posts.length} Verified Article{posts.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* ── Category Filter + Grid (client component for interactivity) ── */}
          <BlogIndexClient
            posts={nonFeaturedPosts}
            featuredPost={featuredPost}
            categories={categories}
          />
        </div>
      </div>
    </>
  )
}
