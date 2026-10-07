import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing | Capital Allocation',
  description:
    'Predictable infrastructure costs for elite enterprises. Select your operational tier and initialize your authority engine. Scalable capacity for global digital assets.',
  alternates: {
    canonical: 'https://aeostrata.com/pricing',
  },
  openGraph: {
    title: 'Pricing | Capital Allocation',
    description:
      'Predictable infrastructure costs for elite enterprises. Scalable capacity for global digital assets.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Pricing' }],
  },
  twitter: {
    title: 'Pricing | Capital Allocation',
    description: 'Predictable infrastructure costs. Select your operational tier.',
  },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
