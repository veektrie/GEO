import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing | Capital Allocation',
  description:
    'Zero Indefinite Retainers. Five structured engagements in order: 24-Hour GTM Teardown, Diagnostic Audit ($3,000), GTM Build, Fractional GTM Engineer, and Launch Package.',
  alternates: {
    canonical: 'https://aeostrata.com/pricing',
  },
  openGraph: {
    title: 'Pricing | Capital Allocation',
    description:
      'Zero Indefinite Retainers. Five structured engagements from 24-Hour GTM Teardown and Diagnostic Audit ($3,000) to GTM Build, Fractional GTM Engineer, and Launch Package.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Pricing' }],
  },
  twitter: {
    title: 'Pricing | Capital Allocation',
    description: 'Pricing | Capital Allocation. Zero Indefinite Retainers.',
  },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
