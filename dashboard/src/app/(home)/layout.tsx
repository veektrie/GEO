import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Engineer Absolute Search Authority',
  description:
    'Capture the zero-click snippet. Strata maps your enterprise knowledge graph and autonomously deploys AEO-optimized infrastructure. SEO is dead. Authority is architecture.',
  openGraph: {
    title: 'Engineer Absolute Search Authority | Strata',
    description:
      'Capture the zero-click snippet. Strata maps your enterprise knowledge graph and autonomously deploys AEO-optimized infrastructure.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Strata — Engineer Absolute Search Authority',
      },
    ],
  },
  twitter: {
    title: 'Engineer Absolute Search Authority | Strata',
    description:
      'Capture the zero-click snippet. Strata autonomously deploys AEO-optimized authority infrastructure.',
  },
}

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
