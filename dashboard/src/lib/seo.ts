/** Shared SEO and AEO constants. Canonical host verified live: aeostrata.com redirects to www. */
export const SITE_URL = 'https://www.aeostrata.com'
export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const PERSON_ID = 'https://www.adugbovictory.com/#person'

export interface Crumb {
  name: string
  path: string
}

/** BreadcrumbList mirroring the visible site hierarchy for a route. */
export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '' }, ...crumbs].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  }
}

/** Trim a meta description to a search-result friendly length at a word boundary. */
export function metaDescription(text: string | undefined, max = 160): string | undefined {
  if (!text) return text
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  const boundary = cut.lastIndexOf(' ')
  return `${(boundary > 80 ? cut.slice(0, boundary) : cut).replace(/[,;:]+$/, '')}.`
}
