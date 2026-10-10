import type { MetadataRoute } from 'next'
import { getPostSlugs, getCategories } from '@/lib/sanity/queries'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Use YYYY-MM-DD format to avoid Search Console parsing discrepancies
  const today = new Date()
  const lastModified = today.toISOString().split('T')[0]

  // ── Core Commercial & Architectural Routes ─────────────────────────────────
  const staticRoutes: Array<{
    url: string
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
    priority: number
  }> = [
    // Flagships & Hubs
    { url: '', changeFrequency: 'weekly', priority: 1.0 },
    { url: '/services/launch-studio', changeFrequency: 'weekly', priority: 0.95 },
    { url: '/services/gtm-engineering', changeFrequency: 'weekly', priority: 0.95 },
    { url: '/insights', changeFrequency: 'daily', priority: 0.9 },
    { url: '/paradigm', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/pipeline', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/pricing', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/proof', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/docs', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/faq', changeFrequency: 'weekly', priority: 0.85 },

    // Launch Studio Service Pillars (High Intent)
    { url: '/services/launch-studio/web-presence', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/services/launch-studio/mvp-build', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/services/launch-studio/gtm-research', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/services/launch-studio/launch-execution', changeFrequency: 'weekly', priority: 0.85 },

    // Launch Studio Technical Teardown Archetypes (AEO Citation Anchors)
    { url: '/services/launch-studio/archetypes/fintech-cross-border', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/services/launch-studio/archetypes/enterprise-ai-rag', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/services/launch-studio/archetypes/rwa-tokenization', changeFrequency: 'weekly', priority: 0.85 },

    // GTM Engineering Architecture Nodes
    { url: '/services/gtm-engineering/diagnostic', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/icp-segmentation', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/positioning-messaging', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/competitive-pricing', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/revenue-systems', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/acquisition-partnerships', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/customer-success', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/engagement-models', changeFrequency: 'monthly', priority: 0.8 },

    // GTM Case Studies & Empirical Proof
    { url: '/services/gtm-engineering/case-studies/onedosh', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/case-studies/cohorte', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/services/gtm-engineering/case-studies/orokii', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/proof/case-studies', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/proof/case-studies/api-security-conquest', changeFrequency: 'monthly', priority: 0.75 },
    { url: '/proof/case-studies/ghost-to-authority', changeFrequency: 'monthly', priority: 0.75 },
    { url: '/proof/case-studies/rwa-blueprint', changeFrequency: 'monthly', priority: 0.75 },
    { url: '/proof/case-studies/self-generated-receipt', changeFrequency: 'monthly', priority: 0.75 },

    // Organization & Careers
    { url: '/careers', changeFrequency: 'monthly', priority: 0.7 },

    // Regulatory & Compliance (Excluded login/dashboard)
    { url: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { url: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  ]

  // ── Dynamic Thought-Leadership Articles (Answer Engine Retrieval) ────────────
  let postRoutes: MetadataRoute.Sitemap = []
  let categoryRoutes: MetadataRoute.Sitemap = []

  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Sanity fetch timeout')), 5000)
    )

    const [posts, categories] = (await Promise.race([
      Promise.all([getPostSlugs(), getCategories()]),
      timeoutPromise,
    ])) as any

    if (Array.isArray(posts) && posts.length > 0) {
      postRoutes = posts.map((p: { slug: string; _updatedAt?: string }) => ({
        url: `${BASE_URL}/insights/${p.slug}`,
        lastModified: p._updatedAt ? new Date(p._updatedAt).toISOString().split('T')[0] : lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
      }))
    }

    if (Array.isArray(categories) && categories.length > 0) {
      categoryRoutes = categories.map((c: { slug: string }) => ({
        url: `${BASE_URL}/insights/category/${c.slug}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.75,
      }))
    }
  } catch (err) {
    console.warn('[sitemap] Remote fetch skipped or timed out, activating local dataset.', err)
  }

  // Deterministic fallback guarantee: always preserve core thought-leadership articles in sitemap
  if (postRoutes.length === 0) {
    const fallbackSlugs = [
      { slug: 'how-to-build-an-mvp-without-a-technical-cofounder-africa', lastModified: '2026-10-07' },
      { slug: 'gtm-research-for-early-stage-african-startups', lastModified: '2026-10-06' },
      { slug: 'website-vs-mvp-what-to-build-first-and-why', lastModified: '2026-10-05' },
    ]
    postRoutes = fallbackSlugs.map((p) => ({
      url: `${BASE_URL}/insights/${p.slug}`,
      lastModified: p.lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    }))
  }

  if (categoryRoutes.length === 0) {
    const fallbackCats = ['founder-strategy', 'market-intelligence', 'product-strategy']
    categoryRoutes = fallbackCats.map((slug) => ({
      url: `${BASE_URL}/insights/category/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
    }))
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
