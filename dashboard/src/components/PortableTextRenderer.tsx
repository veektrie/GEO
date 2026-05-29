import { PortableText, type PortableTextComponents } from '@portabletext/react'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/image'
import styles from '@/app/(public)/insights/insights.module.css'

const CALLOUT_ICONS: Record<string, string> = {
  note: '◉',
  insight: '✦',
  warning: '△',
  data: '◈',
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children, value }) => (
      <h2 id={slugify(value?.children?.[0]?.text || '')}>{children}</h2>
    ),
    h3: ({ children, value }) => (
      <h3 id={slugify(value?.children?.[0]?.text || '')}>{children}</h3>
    ),
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => (
      <div className={styles.pullQuote}>
        <p>{children}</p>
      </div>
    ),
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => <code>{children}</code>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target={value?.blank ? '_blank' : undefined}
        rel={value?.blank ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
  },
  types: {
    codeBlock: ({ value }) => {
      const lines = (value.code || '').split('\n')
      return (
        <div className={styles.terminalBlock}>
          <div className={styles.terminalBlockBar}>
            <div className={styles.terminalBlockDots}>
              <span className={styles.terminalBlockDot} style={{ background: '#FF3B30' }} />
              <span className={styles.terminalBlockDot} style={{ background: '#FF9F0A' }} />
              <span className={styles.terminalBlockDot} style={{ background: '#30D158' }} />
            </div>
            <span className={styles.terminalBlockFilename}>
              {value.filename || 'terminal'}
            </span>
            <span className={styles.terminalBlockLang}>{value.language || ''}</span>
          </div>
          <div className={styles.terminalBlockBody}>
            {lines.map((line: string, i: number) => (
              <div key={i} className={styles.terminalCodeLine}>
                <span className={styles.terminalLineNum}>{i + 1}</span>
                <span className={styles.terminalLineText}>{line}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    callout: ({ value }) => (
      <div className={`${styles.callout} ${styles[`callout${capitalize(value.type || 'note')}`]}`}>
        <span className={styles.calloutIcon}>
          {CALLOUT_ICONS[value.type] || '◉'}
        </span>
        <p className={styles.calloutText}>{value.text}</p>
      </div>
    ),
    image: ({ value }) => {
      if (!value?.asset) return null
      const imageUrl = urlFor(value).width(1200).url()
      return (
        <figure style={{ margin: '32px 0' }}>
          <Image
            src={imageUrl}
            alt={value.alt || ''}
            width={1200}
            height={675}
            className={styles['body'] + ' img'}
            style={{ width: '100%', height: 'auto', borderRadius: 6, border: '1px solid var(--border)' }}
          />
          {value.caption && (
            <figcaption className={styles.bodyImageCaption}>{value.caption}</figcaption>
          )}
        </figure>
      )
    },
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any[]
}

export default function PortableTextRenderer({ value }: Props) {
  return (
    <div className={styles.body}>
      <PortableText value={value} components={components} />
    </div>
  )
}
