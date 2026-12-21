'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from '../insights.module.css'

interface RelatedPost {
  _id: string
  title: string
  slug: string
  excerpt?: string
  category?: { title: string; color?: string }
  aiCited?: boolean
}

interface Props {
  tags: string[]
  slug: string
  title: string
  relatedPosts: RelatedPost[]
}

export default function PostFooterClient({ tags, slug, title, relatedPosts }: Props) {
  const [copied, setCopied] = useState(false)

  const shareUrl = typeof window !== 'undefined'
    ? window.location.href
    : `https://www.aeostrata.com/insights/${slug}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback silently
    }
  }

  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`

  return (
    <div className={styles.postFooter}>
      {/* Tags */}
      {tags.length > 0 && (
        <div className={styles.tagsRow}>
          <span className={styles.tagsLabel}>Tags</span>
          {tags.map((tag) => (
            <span key={tag} className={styles.tagPill}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Share */}
      <div className={styles.shareRow}>
        <span className={styles.shareLabel}>Share</span>
        <a
          href={twitterHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
          id="share-twitter-btn"
        >
          𝕏 Post
        </a>
        <a
          href={linkedinHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
          id="share-linkedin-btn"
        >
          in Share
        </a>
        <button
          className={`${styles.shareBtn} ${copied ? styles.shareBtnCopied : ''}`}
          onClick={handleCopy}
          id="share-copy-btn"
        >
          {copied ? '✦ Copied' : '◈ Copy Link'}
        </button>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className={styles.relatedSection}>
          <div className={styles.relatedLabel}>Continue Reading</div>
          <div className={styles.relatedGrid}>
            {relatedPosts.map((rp) => (
              <Link key={rp._id} href={`/insights/${rp.slug}`} className={styles.relatedCard} id={`related-post-${rp._id}`}>
                {rp.category && (
                  <span
                    className={styles.categoryBadge}
                    style={{
                      color: rp.category.color || '#D4FF00',
                      borderColor: `${rp.category.color || '#D4FF00'}33`,
                      background: `${rp.category.color || '#D4FF00'}0D`,
                      display: 'inline-block',
                      marginBottom: 8,
                    }}
                  >
                    {rp.category.title}
                  </span>
                )}
                <div className={styles.relatedCardTitle}>{rp.title}</div>
                {rp.excerpt && (
                  <p className={styles.relatedCardExcerpt}>{rp.excerpt}</p>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
