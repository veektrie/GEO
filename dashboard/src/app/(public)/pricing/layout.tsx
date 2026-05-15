import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing | Capital Allocation',
  description:
    'Predictable infrastructure costs for elite enterprises. Select your operational tier and initialize your authority engine. Scalable capacity for global digital assets.',
  openGraph: {
    title: 'Pricing | Capital Allocation',
    description:
      'Predictable infrastructure costs for elite enterprises. Scalable capacity for global digital assets.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata Pricing' }],
  },
  twitter: {
    title: 'Pricing | Capital Allocation',
    description: 'Predictable infrastructure costs. Select your operational tier.',
  },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
