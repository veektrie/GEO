import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers | Strata Engine',
  description: 'Join the team building the future of autonomous content authority. We are hiring machine learning engineers, growth architects, and fullstack builders.',
  alternates: {
    canonical: 'https://aeostrata.com/careers',
  },
  openGraph: {
    title: 'Careers | Strata Engine',
    description: 'Join the team building the future of autonomous content authority.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Careers' }],
  },
  twitter: {
    title: 'Careers | Strata Engine',
    description: 'Join the team building the future of autonomous content authority. We are hiring ML engineers and growth architects.',
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
