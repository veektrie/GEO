import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts, getFeaturedPost, getCategories } from '@/lib/sanity/queries'
import { DarkClose, Hero, trancheStyles as styles } from '@/components/TrancheOne'
import { ArticleRow, CategoryRow, trancheThreeStyles as t3 } from '@/components/TrancheThree'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'
export const metadata: Metadata = {
  title: 'Insights | Strata',
  description: 'Operator notes on signal-based outbound: targeting, data, sending, CRM and the handoffs between them.',
  alternates: { canonical: `${SITE_URL}/insights` },
  openGraph: { title: 'Insights | Strata', description: 'Operator notes. No growth theatre.', url: `${SITE_URL}/insights`, type: 'website' },
}
const LD_BLOG = { '@context': 'https://schema.org', '@type': 'Blog', name: 'Strata Insights', url: `${SITE_URL}/insights`, description: 'Operator notes on signal-based outbound from Strata.', publisher: { '@type': 'Organization', name: 'Strata', url: SITE_URL } }

export default async function InsightsPage() {
  const [posts, featuredPost, categories] = await Promise.all([getPosts(), getFeaturedPost(), getCategories()])
  const rest = featuredPost ? posts.filter((p: { _id: string }) => p._id !== featuredPost._id) : posts
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_BLOG) }} />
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
        {rest.length ? rest.map((post: never, i: number) => <ArticleRow key={(post as { _id: string })._id} post={post} index={i} />) : <p className={t3.empty}>No articles yet.</p>}
      </section>
      <DarkClose title="Reading is step one." cta="Turn the lens on us" related={[{ label: 'Teardowns', href: '/teardowns' }, { label: 'Paradigm', href: '/paradigm' }, { label: 'Pipeline', href: '/pipeline' }]}
        sub={<>The teardown is where the same lens turns on your funnel. <strong>37+ teardowns, written findings, fix order.</strong></>} />
    </div>
  )
}
