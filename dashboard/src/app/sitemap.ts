import type { MetadataRoute } from 'next'
import { getPostSlugs, getCategories } from '@/lib/sanity/queries'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Use YYYY-MM-DD format to avoid Google Search Console parsing issues with milliseconds
  const today = new Date()
  const lastModified = today.toISOString().split('T')[0]

  const staticRoutes = [
    { url: '', changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: '/services/gtm-engineering', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/services/gtm-engineering/diagnostic', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/icp-segmentation', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/positioning-messaging', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/competitive-pricing', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/revenue-systems', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/acquisition-partnerships', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/customer-success', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/engagement-models', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/case-studies/onedosh', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/case-studies/cohorte', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/gtm-engineering/case-studies/orokii', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/services/launch-studio/web-presence', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio/mvp-build', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio/gtm-research', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio/launch-execution', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio/archetypes/fintech-cross-border', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio/archetypes/enterprise-ai-rag', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/services/launch-studio/archetypes/rwa-tokenization', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/paradigm', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/pipeline', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/pricing', changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: '/proof', changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: '/proof/case-studies', changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: '/proof/case-studies/api-security-conquest', changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: '/proof/case-studies/ghost-to-authority', changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: '/proof/case-studies/rwa-blueprint', changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: '/proof/case-studies/self-generated-receipt', changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: '/insights', changeFrequency: 'daily' as const, priority: 0.9 },
    { url: '/docs', changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: '/careers', changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: '/login', changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: '/privacy', changeFrequency: 'monthly' as const, priority: 0.3 },
    { url: '/terms', changeFrequency: 'monthly' as const, priority: 0.3 },
  ]

  // Dynamic blog post slugs from Sanity
  let postRoutes: MetadataRoute.Sitemap = []
  let categoryRoutes: MetadataRoute.Sitemap = []

  try {
    // Wrap the Sanity fetch in a timeout so it doesn't cause a Vercel 504 on cold starts
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Sanity fetch timeout')), 8000)
    )

    const [posts, categories] = await Promise.race([
      Promise.all([getPostSlugs(), getCategories()]),
      timeoutPromise
    ]) as any

    postRoutes = posts.map((p: { slug: string; _updatedAt: string }) => ({
      url: `${BASE_URL}/insights/${p.slug}`,
      lastModified: p._updatedAt ? new Date(p._updatedAt).toISOString().split('T')[0] : lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    categoryRoutes = categories.map((c: { slug: string }) => ({
      url: `${BASE_URL}/insights/category/${c.slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))
  } catch {
    // Sanity not configured yet — return static routes only
    console.warn('[sitemap] Sanity not configured, skipping dynamic blog routes.')
  }

  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route.url}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...postRoutes,
    ...categoryRoutes,
  ]
}
