import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentation | Strata Engine',
  description: 'Learn how to configure the Strata autonomous authority engine. Set up your domain, configure competitor vampire mode, and manage headless CMS deployments.',
  openGraph: {
    title: 'Documentation | Strata Engine',
    description: 'Learn how to configure the Strata autonomous authority engine.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata Documentation' }],
  },
  twitter: {
    title: 'Documentation | Strata Engine',
    description: 'Learn how to configure the Strata autonomous authority engine. Domain connection, competitor gap analysis, and programmatic CMS setup.',
  },
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
