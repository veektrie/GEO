import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from './TrancheOne.module.css'

export { styles as trancheStyles }

export function Hero({
  title,
  slab,
  sub,
  cta,
  ctaHref = '/#diagnostic-form',
  note,
}: {
  title: string
  slab: string
  sub: ReactNode
  cta?: string
  ctaHref?: string
  note?: string
}) {
  return (
    <section className={styles.inner}>
      <div className={styles.rule} />
      <h1 className={styles.title}>
        {title}
        <br />
        <span className={styles.slab}>{slab}</span>
      </h1>
      <p className={styles.sub}>{sub}</p>
      {cta ? (
        <Link href={ctaHref} className={styles.cta}>
          {cta}
        </Link>
      ) : null}
      {note ? <p className={styles.note}>{note}</p> : null}
    </section>
  )
}

export type TrancheRow = {
  num: string
  title: string
  body: string
  right: ReactNode
}

export function Rows({ rows, dark = false }: { rows: TrancheRow[]; dark?: boolean }) {
  return (
    <div>
      {rows.map((row) => (
        <div className={styles.row} key={row.num + row.title}>
          <div className={styles.num}>
            {row.num}
            <i />
          </div>
          <div>
            <h3>{row.title}</h3>
            <p>{row.body}</p>
          </div>
          <div>{row.right}</div>
        </div>
      ))}
      <span hidden>{dark ? 'dark' : ''}</span>
    </div>
  )
}

export function Price({ value, sub }: { value: string; sub: string }) {
  return (
    <div className={styles.price}>
      {value}
      <small>{sub}</small>
    </div>
  )
}

export function Meta({ lines }: { lines: string[] }) {
  return (
    <div className={styles.meta}>
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  )
}

export function DarkClose({
  title,
  sub,
  cta,
  ctaHref = '/#diagnostic-form',
  ledger,
  related,
}: {
  title: string
  sub: ReactNode
  cta: string
  ctaHref?: string
  ledger?: [string, string][]
  related?: { label: string; href: string }[]
}) {
  return (
    <section className={styles.dark}>
      <div className={styles.inner}>
        <div className={styles.rule} />
        <h2 className={styles.title2}>{title}</h2>
        <p className={styles.sub}>{sub}</p>
        {ledger ? (
          <div className={styles.ledger}>
            {ledger.map(([a, b]) => (
              <div key={a}>
                <span>{a}</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        ) : null}
        <Link href={ctaHref} className={styles.ctaGreen}>
          {cta}
        </Link>
        {related ? (
          <p className={styles.related}>
            Related:{' '}
            {related.map((item, i) => (
              <span key={item.href}>
                {i > 0 ? ' / ' : ''}
                <Link href={item.href}>{item.label}</Link>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </section>
  )
}
