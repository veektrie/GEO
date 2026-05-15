import type { Metadata } from 'next'
import HomeClient from '../page'

export const metadata: Metadata = {
  title: 'Engineer Absolute Search Authority',
  description:
    'Capture the zero-click snippet. Strata maps your enterprise knowledge graph and autonomously deploys AEO-optimized infrastructure. SEO is dead. Authority is architecture.',
  openGraph: {
    title: 'Engineer Absolute Search Authority | Strata',
    description:
      'Capture the zero-click snippet. Strata autonomously deploys AEO-optimized authority infrastructure.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata — Engineer Absolute Search Authority' }],
  },
  twitter: {
    title: 'Engineer Absolute Search Authority | Strata',
    description: 'SEO is dead. Authority is architecture. Initialize your engine.',
  },
}

// Re-export the home page component with server-side metadata
export { default } from '../page'
