'use client'

import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/image'
import styles from '@/app/(public)/insights/insights.module.css'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function CategoryBadge({ title, color }: { title: string; color?: string }) {
  const accent = color || '#D4FF00'
  return (
    <span
      className={styles.categoryBadge}
      style={{
        color: accent,
        borderColor: `${accent}33`,
        background: `${accent}0D`,
      }}
    >
      {title}
    </span>
  )
}

export function AICitedBadge() {
  return (
    <span className={styles.aiCitedBadge} title="This article has been cited as a primary source by an AI answer engine.">
      <span className={styles.aiCitedDot} />
      AI Cited
    </span>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function FeaturedCard({ post }: { post: any }) {
  const imageUrl = post.coverImage?.asset?.url
    ? urlFor(post.coverImage).width(1200).height(680).url()
    : (post.coverImage?.url || '/author.png')

  return (
    <Link href={`/insights/${post.slug}`} className={styles.featuredCard} id="featured-post-card">
      <div className={styles.featuredImageWrap}>
        <div className={styles.featuredImageInner}>
          <Image
            src={imageUrl}
            alt={post.coverImage?.alt || post.title}
            fill
            style={{ objectFit: 'cover' }}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className={styles.featuredImageGradient} />
        <div className={styles.featuredImageBadgesOverlay}>
          {post.category && (
            <CategoryBadge title={post.category.title} color={post.category.color} />
          )}
          {post.aiCited && <AICitedBadge />}
        </div>
      </div>

      <div className={styles.featuredContent}>
        <div className={styles.featuredMeta}>
          {post.readTime && (
            <span className={styles.metaPill}>{post.readTime} min read</span>
          )}
          {post.publishedAt && (
            <>
              <span className={styles.metaSep}>·</span>
              <span className={styles.metaPill}>{formatDate(post.publishedAt)}</span>
            </>
          )}
        </div>

        <h2 className={styles.featuredTitle}>{post.title}</h2>

        {post.excerpt && (
          <p className={styles.featuredExcerpt}>{post.excerpt}</p>
        )}

        <div className={styles.featuredFooter}>
          {post.author && (
            <div className={styles.featuredAuthor}>
              <div className={styles.authorAvatar}>
                <Image
                  src={post.author.avatarUrl || '/author.png'}
                  alt={post.author.name || 'Victory Adugbo'}
                  width={32}
                  height={32}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div>
                <div className={styles.authorName}>{post.author.name}</div>
                {post.author.role && (
                  <div className={styles.authorRole}>{post.author.role}</div>
                )}
              </div>
            </div>
          )}
          <span className={styles.readCta}>Read Article →</span>
        </div>
      </div>
    </Link>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PostCard({ post }: { post: any }) {
  const imageUrl = post.coverImage?.asset?.url
    ? urlFor(post.coverImage).width(600).height(340).url()
    : (post.coverImage?.url || '/author.png')

  return (
    <Link href={`/insights/${post.slug}`} className={styles.postCard}>
      <div className={styles.postCardImageWrap}>
        <Image
          src={imageUrl}
          alt={post.coverImage?.alt || post.title}
          fill
          className={styles.postCardImage}
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className={styles.postCardImageGradient} />
        <div className={styles.postCardImageBadges}>
          {post.category && (
            <CategoryBadge title={post.category.title} color={post.category.color} />
          )}
          {post.aiCited && <AICitedBadge />}
        </div>
      </div>

      <div className={styles.postCardBody}>
        <h3 className={styles.postCardTitle}>{post.title}</h3>

        {post.excerpt && (
          <p className={styles.postCardExcerpt}>{post.excerpt}</p>
        )}

        <div className={styles.postCardFooter}>
          <div className={styles.postCardAuthor}>
            <div className={styles.authorAvatar} style={{ width: 24, height: 24 }}>
              <Image
                src={post.author?.avatarUrl || '/author.png'}
                alt={post.author?.name || 'Victory Adugbo'}
                width={24}
                height={24}
                style={{ objectFit: 'cover' }}
              />
            </div>
            <span className={styles.postCardAuthorName}>{post.author?.name || 'Victory Adugbo'}</span>
          </div>

          <div className={styles.postCardMeta}>
            {post.readTime && (
              <span className={styles.metaPill}>{post.readTime}m</span>
            )}
            {post.publishedAt && (
              <>
                <span className={styles.metaSep}>·</span>
                <span className={styles.metaPill}>{formatDate(post.publishedAt)}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
