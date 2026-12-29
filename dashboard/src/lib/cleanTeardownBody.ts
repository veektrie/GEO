/*
 * Public editorial clean for teardown bodies.
 *
 * Source entries in teardowns.ts stay untouched. Before a body is rendered this
 * drops what was never meant for readers: prepared-for names and meeting lines,
 * engagement framing, teardown ids, plan dates, slug lines, sources appendices
 * and working notes. Server only.
 */

/** Whole sections that are working notes. */
const DROP_SECTION = /^##\s+(sources\b|what was thin|two facts i could not verify)/i

/** Opening meta paragraphs, before the first heading. */
const META_PARAGRAPH =
  /^\*?(prepared\b|short teardown\b|slug:|\/teardowns\/|date:|teardown id|plan date|facts checked|one disclaimer up front|(january|february|march|april|may|june|july|august|september|october|november|december) \d{1,2}, \d{4}\*?$)/i

/** Trailing notes that sit in the body without a heading of their own. */
const NOTE_PARAGRAPH = /^(sources\b|thin or unverified\b|what was thin)/i

/** Sentences dropped wherever they appear. */
const INTERNAL_SENTENCE = new RegExp(
  [
    'TD-\\d{4}-',
    'base draft',
    'appendix entry',
    'recheck .* before republishing',
    'costed before publication',
    'recommended price',
    'paid (client )?engagement',
    'paid client',
    'our (meeting|conversation)',
  ].join('|'),
  'i'
)

/** Wording fixes, specific first. The last two catch any name left over. */
const REPLACEMENTS: Array<[RegExp, string]> = [
  [/; confirm with Kenn before quoting/g, ''],
  [/an open question for Kenn, not/g, 'an open question, not'],
  [/Other profiles name Kenn Palm\./g, 'Other profiles name someone else.'],
  [/trial funnel access yet\./g, 'trial funnel access.'],
  [/\bGTM Teardown, free, /g, 'GTM Teardown, '],
  [/\bfree teardown\b/gi, 'teardown'],
  [/\bKenn(?: Palm)?\b/g, 'the company'],
  [/\bKage(?: Martin)?\b/g, 'the company'],
]

function cleanLine(line: string): string {
  const kept = line
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"'])/)
    .filter((sentence) => !INTERNAL_SENTENCE.test(sentence))
    .join(' ')
  return REPLACEMENTS.reduce((text, [pattern, value]) => text.replace(pattern, value), kept)
}

export function cleanTeardownBody(markdown: string): string {
  const kept: string[] = []
  let skipping = false
  for (const line of markdown.replace(/\r\n/g, '\n').split('\n')) {
    if (/^##\s+/.test(line)) skipping = DROP_SECTION.test(line)
    if (!skipping) kept.push(line)
  }

  const out: string[] = []
  let pastFirstHeading = false
  for (const block of kept.join('\n').split(/\n{2,}/)) {
    const text = block.trim()
    if (!text) continue
    if (/^#{1,4}\s+/.test(text)) {
      pastFirstHeading = true
      out.push(text)
      continue
    }
    if (!pastFirstHeading && META_PARAGRAPH.test(text)) continue
    if (NOTE_PARAGRAPH.test(text)) continue
    if (/teardown id|plan date/i.test(text) && text.length < 220) continue
    // Line by line, so numbered lists and tables keep their rows.
    const cleaned = text
      .split('\n')
      .map(cleanLine)
      .filter((line) => line.trim())
      .join('\n')
    if (cleaned) out.push(cleaned)
  }
  while (out[out.length - 1] === '---') out.pop()
  return out.join('\n\n')
}
