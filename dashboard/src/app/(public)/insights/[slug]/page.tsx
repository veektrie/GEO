import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPostBySlug, getPostSlugs, getRelatedPosts } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import PortableTextRenderer from '@/components/PortableTextRenderer'
import NewsletterStrip from '@/components/NewsletterStrip'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import TableOfContents from '@/components/TableOfContents'
import PostFooterClient from './PostFooterClient'
import styles from '../insights.module.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

// ── Static Params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }))
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}

  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt
  const imageUrl = post.coverImage?.asset?.url
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : '/logo-horizontal.jpeg'

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/insights/${slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE_URL}/insights/${slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: post.author?.name ? [post.author.name] : ['Strata'],
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function CategoryBadge({ title, color }: { title: string; color?: string }) {
  const accent = color || '#D4FF00'
  return (
    <span
      className={styles.categoryBadge}
      style={{ color: accent, borderColor: `${accent}33`, background: `${accent}0D` }}
    >
      {title}
    </span>
  )
}

function AICitedBadge() {
  return (
    <span
      className={styles.aiCitedBadge}
      title="This article has been cited as a primary source by an AI answer engine."
    >
      <span className={styles.aiCitedDot} />
      AI Cited
    </span>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = post.category?._ref
    ? await getRelatedPosts(post.category._ref, slug)
    : []

  const imageUrl = post.coverImage?.asset?.url
    ? urlFor(post.coverImage).width(1200).height(640).url()
    : null

  // ── JSON-LD ──────────────────────────────────────────────
  const LD_ARTICLE = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/insights/${slug}`,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Strata',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Strata',
      url: SITE_URL,
    },
    image: imageUrl || `${SITE_URL}/logo-horizontal.jpeg`,
    keywords: post.tags?.join(', ') || '',
  }

  const LD_BREADCRUMB = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
      ...(post.category ? [{ '@type': 'ListItem', position: 3, name: post.category.title, item: `${SITE_URL}/insights/category/${post.category.slug}` }] : []),
      { '@type': 'ListItem', position: post.category ? 4 : 3, name: post.title, item: `${SITE_URL}/insights/${slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_ARTICLE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_BREADCRUMB) }} />

      <ReadingProgressBar />

      <div className={styles.postPage}>
        {/* ── Post Hero ── */}
        <div className={styles.postHero}>
          <div className="container" style={{ maxWidth: 1060, paddingBottom: 0 }}>

            {/* Breadcrumb */}
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/insights">Insights</Link>
              {post.category && (
                <>
                  <span className={styles.breadcrumbSep}>/</span>
                  <Link href={`/insights/category/${post.category.slug}`}>
                    {post.category.title}
                  </Link>
                </>
              )}
              <span className={styles.breadcrumbSep}>/</span>
              <span style={{ color: 'var(--text-secondary)' }}>{post.title}</span>
            </nav>

            {/* Badges */}
            <div className={styles.postHeaderBadges}>
              {post.category && (
                <CategoryBadge title={post.category.title} color={post.category.color} />
              )}
              {post.aiCited && <AICitedBadge />}
            </div>

            {/* Title + Excerpt */}
            <h1 className={styles.postTitle}>{post.title}</h1>
            {post.excerpt && <p className={styles.postExcerpt}>{post.excerpt}</p>}

            {/* Author Bar */}
            <div className={styles.postAuthorBar}>
              {post.author && (
                <>
                  {post.author.avatarUrl ? (
                    <div className={styles.authorAvatar}>
                      <Image
                        src={post.author.avatarUrl}
                        alt={post.author.name}
                        width={32}
                        height={32}
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  ) : (
                    <div className={styles.authorAvatarPlaceholder}>
                      {post.author.name?.[0] || 'A'}
                    </div>
                  )}
                  <div className={styles.postAuthorInfo}>
                    <div className={styles.postAuthorName}>{post.author.name}</div>
                    {post.author.role && (
                      <div className={styles.postAuthorRole}>{post.author.role}</div>
                    )}
                  </div>
                  <div className={styles.postMetaDivider} />
                </>
              )}
              {post.publishedAt && (
                <span className={styles.postMetaItem}>{formatDate(post.publishedAt)}</span>
              )}
              {post.readTime && (
                <>
                  <span className={styles.postMetaDivider} style={{ height: 16 }} />
                  <span className={styles.postMetaItem}>{post.readTime} min read</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── Post Layout ── */}
        <div className={styles.postLayout}>
          {/* ── Main Content ── */}
          <article className={styles.postContent}>
            {/* Cover Image */}
            {imageUrl ? (
              <div className={styles.coverImageWrap}>
                <Image
                  src={imageUrl}
                  alt={post.coverImage?.alt || post.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                  sizes="(max-width: 768px) 100vw, 720px"
                />
              </div>
            ) : (
              <div className={styles.coverImageWrap}>
                <div className={styles.coverImagePlaceholder}>
                  Insights · {post.category?.title?.toUpperCase() || 'STRATA'}
                </div>
              </div>
            )}

            {/* Body */}
            {post.body && (
              <div className="post-body">
                <PortableTextRenderer value={post.body} />
              </div>
            )}

            {/* Post Footer (tags, share, related) — client for clipboard */}
            <PostFooterClient
              tags={post.tags || []}
              slug={slug}
              title={post.title}
              relatedPosts={relatedPosts}
            />

            {/* Newsletter */}
            <div style={{ marginTop: 48 }}>
              <NewsletterStrip compact />
            </div>
          </article>

          {/* ── Sticky TOC ── */}
          <aside>
            <TableOfContents />
          </aside>
        </div>
      </div>
    </>
  )
}
