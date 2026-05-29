import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostsByCategory, getCategoryBySlug, getCategories } from '@/lib/sanity/queries'
import NewsletterStrip from '@/components/NewsletterStrip'
import { PostCard } from '@/components/BlogPostCard'
import styles from '../../insights.module.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c: { slug: string }) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return {}

  return {
    title: `${category.title} | Insights | Strata`,
    description: category.description || `Articles on ${category.title} from the Strata Insights compendium.`,
    alternates: { canonical: `${SITE_URL}/insights/category/${slug}` },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [category, posts] = await Promise.all([
    getCategoryBySlug(slug),
    getPostsByCategory(slug),
  ])

  if (!category) notFound()

  const accent = category.color || '#D4FF00'

  return (
    <div className={styles.page}>
      {/* Category Hero */}
      <section className={styles.categoryHero}>
        <div className="container">
          <div className={styles.categoryHeroLabel} style={{ color: accent }}>
            Insights ·&nbsp;
            <span style={{ color: 'var(--text-muted)' }}>
              {category.title.toUpperCase()}
            </span>
          </div>
          <h1
            className={styles.categoryHeroTitle}
            style={{ color: 'var(--text-primary)' }}
          >
            {category.title}
          </h1>
          {category.description && (
            <p className={styles.categoryHeroDesc}>{category.description}</p>
          )}
        </div>
      </section>

      <div className="container">
        <div style={{ paddingTop: 48, paddingBottom: 100 }}>
          {/* Newsletter Strip */}
          <NewsletterStrip compact />

          {/* Posts */}
          <div className={styles.gridSectionLabel} style={{ marginTop: 40 }}>
            {posts.length} Article{posts.length !== 1 ? 's' : ''} in {category.title}
          </div>

          {posts.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateTitle}>No articles in this category yet.</div>
              <p className={styles.emptyStateSub}>The engine is writing. Check back shortly.</p>
            </div>
          ) : (
            <div className={styles.postGrid}>
              {posts.map((post: Parameters<typeof PostCard>[0]['post']) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
