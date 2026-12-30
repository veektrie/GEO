import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Client Documentation',
  description: 'Documentation you actually keep: runbooks, field maps, sequence docs and handover records inside your own accounts.',
  alternates: { canonical: 'https://www.aeostrata.com/docs' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Client Documentation | Strata', description: 'Documentation you actually keep.' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Client Documentation | Strata', description: 'Documentation you actually keep.', card: 'summary_large_image' },
}
export default function DocsLayout({ children }: { children: React.ReactNode }) { return <>{children}</> }
