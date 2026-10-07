import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The Proof | Mechanical Evidence',
  description:
    'Every claim backed by engine logs, webhook receipts, or AI citation records. Zero-click snippet captures, self-healing audit logs, and revenue attribution receipts. No testimonials.',
  alternates: {
    canonical: 'https://aeostrata.com/proof',
  },
  openGraph: {
    title: 'The Proof | Mechanical Evidence',
    description: 'Zero-click receipts. AI citation records. Revenue attribution. No testimonials: only architecture.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Proof of Performance' }],
  },
  twitter: {
    title: 'The Proof | Mechanical Evidence',
    description: 'Engine logs, webhook receipts, and AI citation records. Proof, not marketing.',
  },
}

export default function ProofLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
