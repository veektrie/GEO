import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard/', '/admin/', '/onboarding/', '/api/', '/studio/'],
      },
      // ── Answer Engine Optimization (AEO) Crawlers ──
      // Explicitly allow LLM retrieval bots to index public services, knowledge, and public teardowns
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
          'Google-Extended',
          'Applebot-Extended',
          'Bytespider',
          'cohere-ai',
        ],
        allow: [
          '/',
          '/services/',
          '/insights/',
          '/teardowns/',
          '/paradigm/',
          '/pipeline/',
          '/pricing/',
          '/docs/',
          '/faq',
          '/llms.txt',
          '/llms-full.txt',
        ],
        disallow: ['/dashboard/', '/admin/', '/onboarding/', '/api/', '/studio/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
