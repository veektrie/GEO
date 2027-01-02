import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostsByCategory, getCategoryBySlug, getCategories } from '@/lib/sanity/queries'
import { DarkClose, trancheStyles as styles } from '@/components/TrancheOne'
import { ArticleRow, CategoryRow, trancheThreeStyles as t3 } from '@/components/TrancheThree'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd } from '@/lib/seo'

const SITE_URL = 'https://www.aeostrata.com'
export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c: { slug: string }) => ({ slug: c.slug }))
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return {}
  return { title: `${category.title} | Insights`, description: category.description || `Articles on ${category.title} from Strata Insights.`, alternates: { canonical: `${SITE_URL}/insights/category/${slug}` } }
}
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [category, posts, categories] = await Promise.all([getCategoryBySlug(slug), getPostsByCategory(slug), getCategories()])
  if (!category) notFound()
  const idx = categories.findIndex((c: { slug: string }) => c.slug === slug)
  const next = categories.length > 1 ? categories[(idx + 1) % categories.length] : null
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${category.title} | Strata Insights`, url: `${SITE_URL}/insights/category/${slug}`, isPartOf: { '@type': 'Blog', name: 'Strata Insights', url: `${SITE_URL}/insights` } }
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Insights', path: '/insights' }, { name: category.title, path: `/insights/category/${slug}` }])) }} />
      <section className={styles.inner}>
        <div className={styles.rule} />
        <p className={t3.breadcrumb}><Link href="/insights">Insights</Link> / Category</p>
        <h1 className={styles.title}>{category.title},<br /><span className={styles.slab}>ranked properly.</span></h1>
        <p className={styles.sub}>{category.description || <>Every article on {category.title.toLowerCase()}, and the ordering discipline behind it. <strong>Fit tells you who. Signals tell you when.</strong></>}</p>
        <CategoryRow categories={categories} activeSlug={slug} />
      </section>
      <section className={styles.innerTight}>
        {posts.length ? posts.map((post, i) => <ArticleRow key={post._id} post={post} index={i} />) : <p className={t3.empty}>No articles in this category yet.</p>}
      </section>
      <section className={styles.innerTight}>
        <div className={styles.grid2}>
          {next ? <div className={styles.card}><p className={styles.cardLabel}>NEXT CATEGORY</p><h3>{next.title}</h3><p>{next.description || 'Keep reading across the system.'}</p><Link className={styles.cardCta} href={`/insights/category/${next.slug}`}>Browse {next.title.toLowerCase()}</Link></div> : null}
          <div className={styles.card}><p className={styles.cardLabel}>APPLIED</p><h3>Teardowns</h3><p>150+ teardowns completed, 10 published reads where weak targeting and stale signals get named in the open.</p><Link className={styles.cardCta} href="/teardowns">See the teardowns</Link></div>
        </div>
      </section>
      <DarkClose title="Signals only help if someone acts." cta="Check my signal stack"
        sub={<>We build the ranking, routing and reporting into your stack, then hand over the keys. <strong>Scoped after fit check.</strong></>} />
    </div>
  )
}
