import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts, getFeaturedPost, getCategories } from '@/lib/sanity/queries'
import { DarkClose, trancheStyles as styles } from '@/components/TrancheOne'
import { ArticleRow, CategoryRow, trancheThreeStyles as t3 } from '@/components/TrancheThree'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd } from '@/lib/seo'

const SITE_URL = 'https://www.aeostrata.com'
export const metadata: Metadata = {
  title: 'GTM Engineering Insights',
  description: 'Operator notes on signal-based outbound: targeting, data, sending, CRM and the handoffs between them.',
  alternates: { canonical: `${SITE_URL}/insights` },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Insights | Strata', description: 'Operator notes. No growth theatre.', url: `${SITE_URL}/insights`, type: 'website' },
}
const LD_BLOG = { '@context': 'https://schema.org', '@type': 'Blog', name: 'Strata Insights', url: `${SITE_URL}/insights`, description: 'Operator notes on signal-based outbound from Strata.', publisher: { '@type': 'Organization', name: 'Strata', url: SITE_URL } }

export default async function InsightsPage() {
  const [posts, featuredPost, categories] = await Promise.all([getPosts(), getFeaturedPost(), getCategories()])
  const rest = featuredPost ? posts.filter((p: { _id: string }) => p._id !== featuredPost._id) : posts
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_BLOG) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Insights', path: '/insights' }])) }} />
      <section className={styles.inner}>
        <div className={styles.rule} />
        <h1 className={styles.title}>Operator notes.<br /><span className={styles.slab}>No growth theatre.</span></h1>
        <p className={styles.sub}>How signal-based outbound actually gets built: targeting, data, sending, CRM and the handoffs between them. <strong>Written from the workbench, not the keynote stage.</strong></p>
        <CategoryRow categories={categories} total={posts.length} />
        {featuredPost ? (
          <div className={t3.feat}>
            <p className={t3.featLabel}>FEATURED{featuredPost.category?.title ? ` / ${featuredPost.category.title.toUpperCase()}` : ''}</p>
            <h2>{featuredPost.title}</h2>
            {featuredPost.excerpt ? <p>{featuredPost.excerpt}</p> : null}
            <Link href={`/insights/${featuredPost.slug}`}>Read the system</Link>
          </div>
        ) : null}
      </section>
      <section className={styles.innerTight}>
        {rest.length ? rest.map((post, i) => <ArticleRow key={post._id} post={post} index={i} />) : <p className={t3.empty}>No articles yet.</p>}
      </section>
      <DarkClose title="Reading is step one." cta="Turn the lens on us" related={[{ label: 'Teardowns', href: '/teardowns' }, { label: 'Paradigm', href: '/paradigm' }, { label: 'Pipeline', href: '/pipeline' }]}
        sub={<>The teardown is where the same lens turns on your funnel. <strong>150+ teardowns, written findings, fix order.</strong></>} />
    </div>
  )
}
