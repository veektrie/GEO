import React from 'react'
import styles from '@/app/(public)/teardowns/teardowns.module.css'

type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'h4'; text: string }
  | { type: 'p'; text: string }
  | { type: 'hr' }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed.startsWith('|')) return false
  const cells = trimmed
    .split('|')
    .slice(1, -1)
    .map((c) => c.trim())
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c))
}

function parseTableRow(line: string): string[] {
  const trimmed = line.trim()
  const raw = trimmed.startsWith('|') ? trimmed.slice(1) : trimmed
  const clean = raw.endsWith('|') ? raw.slice(0, -1) : raw
  return clean.split('|').map((c) => c.trim())
}

function parseMarkdownBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    if (trimmed === '---') {
      blocks.push({ type: 'hr' })
      i += 1
      continue
    }

    if (trimmed.startsWith('#### ')) {
      blocks.push({ type: 'h4', text: trimmed.slice(5).trim() })
      i += 1
      continue
    }

    if (trimmed.startsWith('### ')) {
      blocks.push({ type: 'h3', text: trimmed.slice(4).trim() })
      i += 1
      continue
    }

    if (trimmed.startsWith('## ')) {
      blocks.push({ type: 'h2', text: trimmed.slice(3).trim() })
      i += 1
      continue
    }

    if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(trimmed)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseTableRow(lines[i]))
        i += 1
      }
      blocks.push({ type: 'table', headers, rows })
      continue
    }

    if (trimmed.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim())
        i += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, '').trim())
        i += 1
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    // Collect contiguous non-empty, non-block lines into one paragraph
    const paraLines: string[] = [trimmed]
    i += 1
    while (i < lines.length) {
      const next = lines[i].trim()
      if (
        !next ||
        next === '---' ||
        next.startsWith('## ') ||
        next.startsWith('### ') ||
        next.startsWith('#### ') ||
        next.startsWith('- ') ||
        /^\d+\.\s+/.test(next) ||
        (next.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break
      }
      paraLines.push(next)
      i += 1
    }
    blocks.push({ type: 'p', text: paraLines.join(' ') })
  }

  return blocks
}

function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(`[^`]+`|\*\*[^*]+?\*\*|<[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}>|\*(?!\s)[^*\n]+?(?<!\s)\*)/g
  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let keyIdx = 0

  for (const match of text.matchAll(tokenRegex)) {
    const idx = match.index ?? 0
    if (idx > lastIndex) {
      nodes.push(text.slice(lastIndex, idx))
    }
    const token = match[0]
    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(<code key={`c-${keyIdx++}`}>{token.slice(1, -1)}</code>)
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={`b-${keyIdx++}`}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('<') && token.endsWith('>') && token.includes('@')) {
      const email = token.slice(1, -1)
      nodes.push(
        <a key={`e-${keyIdx++}`} href={`mailto:${email}`}>
          {email}
        </a>
      )
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={`i-${keyIdx++}`}>{token.slice(1, -1)}</em>)
    } else {
      nodes.push(token)
    }
    lastIndex = idx + token.length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

/** baseLevel is the tag used for `##`, so a body can nest under a page section heading. */
export default function TeardownMarkdownRenderer({
  markdown,
  baseLevel = 2,
}: {
  markdown: string
  baseLevel?: 2 | 3
}) {
  const blocks = parseMarkdownBlocks(markdown)
  const [Major, Minor, Small] =
    baseLevel === 3 ? (['h3', 'h4', 'h5'] as const) : (['h2', 'h3', 'h4'] as const)

  return (
    <div className={styles.body}>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'h2':
            return <Major key={idx} className={styles.bodyMajor}>{renderInline(block.text)}</Major>
          case 'h3':
            return <Minor key={idx} className={styles.bodyMinor}>{renderInline(block.text)}</Minor>
          case 'h4':
            return <Small key={idx} className={styles.bodySmall}>{renderInline(block.text)}</Small>
          case 'hr':
            return <hr key={idx} />
          case 'ul':
            return (
              <ul key={idx}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={idx}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            )
          case 'table':
            return (
              <div key={idx} className={styles.tableScroll} role="region" aria-label="Scrollable table" tabIndex={0}>
                <table className={styles.scoreTable}>
                  <thead>
                    <tr>
                      {block.headers.map((h, hi) => (
                        <th key={hi} scope="col">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci}>{renderInline(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'p':
          default:
            return <p key={idx}>{renderInline(block.text)}</p>
        }
      })}
    </div>
  )
}
