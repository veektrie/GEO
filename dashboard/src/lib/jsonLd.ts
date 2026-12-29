/** Serialise JSON-LD for an inline script tag without letting copy close the tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
