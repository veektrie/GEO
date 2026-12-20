import Link from 'next/link'
import styles from './TrancheThree.module.css'

export { styles as trancheThreeStyles }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type InsightPost = any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type InsightCategory = any

export function CategoryRow({ categories, activeSlug, total }: { categories: InsightCategory[]; activeSlug?: string; total?: number }) {
  return (
    <nav className={styles.catrow} aria-label="Insight categories">
      <Link href="/insights" className={`${styles.cat} ${!activeSlug ? styles.catOn : ''}`}>
        All{typeof total === 'number' ? <b>{String(total).padStart(2, '0')}</b> : null}
      </Link>
      {categories.map((c) => (
        <Link key={c._id || c.slug} href={`/insights/category/${c.slug}`} className={`${styles.cat} ${activeSlug === c.slug ? styles.catOn : ''}`}>
          {c.title}
        </Link>
      ))}
    </nav>
  )
}

export function ArticleRow({ post, index }: { post: InsightPost; index: number }) {
  return (
    <article className={styles.art}>
      <div>
        <span style={{ fontFamily: "var(--font-mono),'IBM Plex Mono',monospace", fontWeight: 600 }}>{String(index + 1).padStart(2, '0')}</span>
        <span style={{ display: 'block', width: 28, height: 5, background: '#d4ff00', marginTop: 12 }} />
      </div>
      <div>
        <h3><Link href={`/insights/${post.slug}`}>{post.title}</Link></h3>
        {post.excerpt ? <p>{post.excerpt}</p> : null}
      </div>
      <div className={styles.tag}>
        {post.category?.title ? <><b>{post.category.title}</b><br /></> : null}
        {post.readTime ? `${post.readTime} MIN` : ''}
        {post.aiCited ? <><br />AI CITED</> : null}
      </div>
    </article>
  )
}
