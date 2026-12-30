import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Specialist Roster',
  description:
    'Strata is a solo-principal GTM Engineering practice led by Victory Adugbo. View project-scoped specialist collaboration details.',
  alternates: {
    canonical: 'https://www.aeostrata.com/careers',
  },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    title: 'Specialist Roster',
    description:
      'Strata is operated as a solo-principal practice by Victory Adugbo under Strata Engineering and Ventures, with per-brief specialist contracting only when scoped.',
  },
  twitter: {
    images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    title: 'Specialist Roster',
    description:
      'Strata is led directly by sole principal Victory Adugbo, collaborating with vetted specialists only per client engagement brief.',
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
