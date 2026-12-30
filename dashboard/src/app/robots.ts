import type { MetadataRoute } from 'next'

const BASE_URL = 'https://www.aeostrata.com'

// Private teardown detail pages are deliberately not disallowed: crawlers must
// fetch them to see their noindex directive. They are out of the sitemap and llms files.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard/', '/admin/', '/onboarding/', '/api/', '/studio/', '/login/'],
      },
      // ── Answer Engine Optimization (AEO) Crawlers ──
      // Explicitly allow LLM retrieval bots to index public services, knowledge, and public teardowns
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'anthropic-ai',
          'Google-Extended',
          'Applebot-Extended',
          'Meta-ExternalAgent',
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
        disallow: ['/dashboard/', '/admin/', '/onboarding/', '/api/', '/studio/', '/login/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
