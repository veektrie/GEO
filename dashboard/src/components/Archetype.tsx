import Link from 'next/link'
import type { ReactNode } from 'react'
import { Meta, Rows, trancheStyles as styles } from './TrancheOne'
import arch from './Archetype.module.css'

export { Meta, Rows, styles }

export const REFERENCE_NOTE =
  'A reference design by Strata. No client engagement, shipped system, audit or result is claimed on this page.'

export function ArchetypeHero({
  title,
  slab,
  sub,
  cta,
}: {
  title: string
  slab: string
  sub: ReactNode
  cta: string
}) {
  return (
    <section className={styles.inner}>
      <div className={styles.rule} />
      <p className={arch.label}>
        <strong>REFERENCE ARCHITECTURE</strong> / NOT A CLIENT CASE STUDY
      </p>
      <h1 className={styles.title}>
        {title}
        <br />
        <span className={styles.slab}>{slab}</span>
      </h1>
      <p className={styles.sub}>{sub}</p>
      <Link href="/#diagnostic-form" className={styles.cta}>
        {cta}
      </Link>
      <p className={styles.note}>{REFERENCE_NOTE}</p>
    </section>
  )
}

export type ArchLayer = { num: string; title: string; body: string }

export function LayerFlow({ layers }: { layers: ArchLayer[] }) {
  return (
    <section className={styles.dark}>
      <div className={styles.inner}>
        <div className={styles.rule} />
        <h2 className={styles.title2}>Reference system, layer by layer.</h2>
        <div className={arch.flow}>
          {layers.map((layer) => (
            <div className={arch.flowCard} key={layer.num}>
              <span className={arch.flowNum}>{layer.num}</span>
              <h3>{layer.title}</h3>
              <p>{layer.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BuildPlan({ specify, build, harden }: { specify: string; build: string; harden: string }) {
  const phases: [string, string, string][] = [
    ['DAYS 1 TO 30', 'Specify', specify],
    ['DAYS 31 TO 60', 'Build', build],
    ['DAYS 61 TO 90', 'Harden', harden],
  ]
  return (
    <section className={styles.inner}>
      <div className={styles.rule} />
      <h2 className={styles.title2}>90-day build plan.</h2>
      <p className={styles.sub}>
        A proposed sequence for a scoped engagement, <strong>not a past delivery claim</strong>. Final timing
        depends on access, compliance review and third-party approvals.
      </p>
      <div className={arch.plan}>
        {phases.map(([span, title, body]) => (
          <div className={arch.planCard} key={span}>
            <span className={arch.planSpan}>{span}</span>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ArchetypeClose({
  title,
  sub,
  cta,
  related,
}: {
  title: string
  sub: ReactNode
  cta: string
  related: { label: string; href: string }[]
}) {
  return (
    <section className={styles.dark}>
      <div className={styles.inner}>
        <div className={styles.rule} />
        <h2 className={styles.title2}>{title}</h2>
        <p className={styles.sub}>{sub}</p>
        <Link href="/#diagnostic-form" className={styles.ctaGreen}>
          {cta}
        </Link>
        <div className={arch.related}>
          {related.map((item) => (
            <Link href={item.href} className={arch.relatedCard} key={item.href}>
              <span className={arch.relatedLabel}>RELATED REFERENCE</span>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function techArticleSchema({
  name,
  description,
  url,
  about,
}: {
  name: string
  description: string
  url: string
  about: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    name,
    headline: name,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'en-US',
    publisher: {
      '@type': 'Organization',
      name: 'Strata',
      url: 'https://www.aeostrata.com',
      logo: { '@type': 'ImageObject', url: 'https://www.aeostrata.com/logo-horizontal.jpeg' },
    },
    author: { '@type': 'Organization', name: 'Strata', url: 'https://www.aeostrata.com' },
    about: about.map((thing) => ({ '@type': 'Thing', name: thing })),
  }
}
