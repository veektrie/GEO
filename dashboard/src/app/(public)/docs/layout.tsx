import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentation | Strata Engine',
  description: 'Learn how to configure the Strata autonomous authority engine. Set up your domain, configure competitor vampire mode, and manage headless CMS deployments.',
  alternates: {
    canonical: 'https://aeostrata.com/docs',
  },
  openGraph: {
    title: 'Documentation | Strata Engine',
    description: 'Learn how to configure the Strata autonomous authority engine.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Documentation' }],
  },
  twitter: {
    title: 'Documentation | Strata Engine',
    description: 'Learn how to configure the Strata autonomous authority engine. Domain connection, competitor gap analysis, and programmatic CMS setup.',
  },
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
