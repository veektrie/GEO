import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing | Strata',
  description: 'Five ways in, one sensible order. GTM Teardown scoped first, Diagnostic $3,000 one time, architecture plan, build and fractional GTM engineering scoped after fit check.',
  alternates: { canonical: 'https://aeostrata.com/pricing' },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
