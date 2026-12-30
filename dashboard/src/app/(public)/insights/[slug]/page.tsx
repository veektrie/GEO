import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPostBySlug, getPostSlugs, getRelatedPosts, getPosts } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import PortableTextRenderer from '@/components/PortableTextRenderer'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import { DarkClose, trancheStyles as styles } from '@/components/TrancheOne'
import { ArticleRow, trancheThreeStyles as t3 } from '@/components/TrancheThree'
import { jsonLd } from '@/lib/jsonLd'
import { metaDescription, ORG_ID, PERSON_ID } from '@/lib/seo'

const SITE_URL = 'https://www.aeostrata.com'
export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }))
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  const title = post.seoTitle || post.title
  const description = metaDescription(post.seoDescription || post.excerpt)
  const customImageUrl = post.coverImage?.asset?.url ? urlFor(post.coverImage).width(1200).height(630).url() : undefined
  return {
    title, description, alternates: { canonical: `${SITE_URL}/insights/${slug}` },
    openGraph: { title, description, type: 'article', url: `${SITE_URL}/insights/${slug}`, publishedTime: post.publishedAt, modifiedTime: post._updatedAt, authors: [post.author?.name || 'Victory Adugbo'], ...(customImageUrl ? { images: [{ url: customImageUrl, width: 1200, height: 630, alt: title }] } : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(customImageUrl ? { images: [customImageUrl] } : {}) },
  }
}
function formatDate(d: string) { return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()
  let relatedPosts = post.category?._ref ? await getRelatedPosts(post.category._ref, slug) : []
  if (!relatedPosts.length) {
    const all = await getPosts()
    relatedPosts = all.filter((p: { slug: string; category?: { slug?: string } }) => p.slug !== slug && p.category?.slug === post.category?.slug).slice(0, 2)
    if (!relatedPosts.length) relatedPosts = all.filter((p: { slug: string }) => p.slug !== slug).slice(0, 2)
  }
  const imageUrl = post.coverImage?.asset?.url ? urlFor(post.coverImage).width(1200).height(640).url() : null
  const authorName = post.author?.name || 'Victory Adugbo'
  const LD_ARTICLE = {
    '@context': 'https://schema.org', '@type': ['Article', 'TechArticle'], headline: post.title, description: post.excerpt,
    url: `${SITE_URL}/insights/${slug}`, mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/insights/${slug}` },
    datePublished: post.publishedAt, dateModified: post._updatedAt, inLanguage: 'en-US',
    author: { '@type': 'Person', '@id': PERSON_ID, name: authorName, jobTitle: 'GTM Engineer', url: 'https://www.adugbovictory.com', worksFor: { '@id': ORG_ID } },
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Strata', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/strata-logo-horizontal-black.svg` } },
    isPartOf: { '@type': 'Blog', name: 'Strata Insights', url: `${SITE_URL}/insights` },
    image: imageUrl || `${SITE_URL}/logo-horizontal.jpeg`, keywords: post.tags?.join(', ') || '',
  }
  const LD_BREADCRUMB = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
    ...(post.category ? [{ '@type': 'ListItem', position: 3, name: post.category.title, item: `${SITE_URL}/insights/category/${post.category.slug}` }] : []),
    { '@type': 'ListItem', position: post.category ? 4 : 3, name: post.title, item: `${SITE_URL}/insights/${slug}` },
  ] }
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_ARTICLE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_BREADCRUMB) }} />
      <ReadingProgressBar />
      <section className={styles.inner}>
        <div className={styles.rule} />
        <p className={t3.breadcrumb}><Link href="/insights">Insights</Link>{post.category ? <> / <Link href={`/insights/category/${post.category.slug}`}>{post.category.title}</Link></> : null}</p>
        <h1 className={styles.title}>{post.title}</h1>
        {post.excerpt ? <p className={styles.sub}>{post.excerpt}</p> : null}
        <div className={t3.byline}>
          <div className={t3.avatar} aria-hidden="true">VA</div>
          <div>{authorName}<br />GTM Engineer, Strata</div>
          <div className={t3.bylineRight}>{post.readTime ? `${post.readTime} min read` : ''}{post.publishedAt ? <><br />{formatDate(post.publishedAt)}</> : null}</div>
        </div>
      </section>
      <div className={t3.articleWrap}>
        {imageUrl ? <div className={t3.cover}><Image src={imageUrl} alt={post.coverImage?.alt || post.title} fill priority sizes="(max-width: 820px) 100vw, 1240px" /></div> : null}
        <article className={t3.articleInner}>
          {post.body ? <PortableTextRenderer value={post.body} /> : null}
          {post.tags?.length ? <p className={t3.tags}>{post.tags.map((tag: string) => <span key={tag}>{tag}</span>)}</p> : null}
        </article>
      </div>
      {relatedPosts.length ? (
        <section className={styles.innerTight}>
          <div className={styles.rule} /><h2 className={styles.title2}>Keep reading</h2>
          <div style={{ marginTop: 48 }}>{relatedPosts.map((p, i) => <ArticleRow key={p._id} post={p} index={i} />)}</div>
        </section>
      ) : null}
      <DarkClose title="Your signals, ranked." cta="Rank my accounts" related={[{ label: 'All insights', href: '/insights' }, { label: 'Teardowns', href: '/teardowns' }]}
        sub={<>The teardown reads your targeting the way this article reads a signal. <strong>Written findings, fix order, your call next.</strong></>} />
    </div>
  )
}
