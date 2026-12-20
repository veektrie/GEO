import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Client Documentation | Strata',
  description: 'Documentation you actually keep: runbooks, field maps, sequence docs and handover records inside your own accounts.',
  alternates: { canonical: 'https://aeostrata.com/docs' },
  openGraph: { title: 'Client Documentation | Strata', description: 'Documentation you actually keep.', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Client Documentation' }] },
  twitter: { title: 'Client Documentation | Strata', description: 'Documentation you actually keep.', card: 'summary_large_image' },
}
export default function DocsLayout({ children }: { children: React.ReactNode }) { return <>{children}</> }
