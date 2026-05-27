import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const routes = [
    { url: '', changeFrequency: 'weekly', priority: 1.0 },
    { url: '/paradigm', changeFrequency: 'weekly', priority: 0.9 },
    { url: '/pipeline', changeFrequency: 'weekly', priority: 0.9 },
    { url: '/pricing', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/proof', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/proof/case-studies', changeFrequency: 'weekly', priority: 0.7 },
    { url: '/proof/case-studies/api-security-conquest', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/proof/case-studies/ghost-to-authority', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/proof/case-studies/rwa-blueprint', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/proof/case-studies/self-generated-receipt', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/docs', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/careers', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/login', changeFrequency: 'monthly', priority: 0.6 },
    { url: '/privacy', changeFrequency: 'monthly', priority: 0.3 },
    { url: '/terms', changeFrequency: 'monthly', priority: 0.3 },
  ] as const

  return routes.map((route) => ({
    url: `${BASE_URL}${route.url}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}

