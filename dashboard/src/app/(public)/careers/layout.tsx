import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers | Strata Engine',
  description: 'Join the team building the future of autonomous content authority. We are hiring machine learning engineers, growth architects, and fullstack builders.',
  openGraph: {
    title: 'Careers | Strata Engine',
    description: 'Join the team building the future of autonomous content authority.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata Careers' }],
  },
  twitter: {
    title: 'Careers | Strata Engine',
    description: 'Join the team building the future of autonomous content authority. We are hiring ML engineers and growth architects.',
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
