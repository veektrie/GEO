import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Specialist Roster | Strata',
  description:
    'Strata is a solo-principal GTM Engineering practice led by Victory Adugbo. View project-scoped specialist collaboration details.',
  alternates: {
    canonical: 'https://aeostrata.com/careers',
  },
  openGraph: {
    title: 'Specialist Roster | Strata',
    description:
      'Strata is operated as a solo-principal practice by Victory Adugbo under Strata Engineering and Ventures, with per-brief specialist contracting only when scoped.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Specialist Roster' }],
  },
  twitter: {
    title: 'Specialist Roster | Strata',
    description:
      'Strata is led directly by sole principal Victory Adugbo, collaborating with vetted specialists only per client engagement brief.',
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
