import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Strata — Autonomous Content Authority Engine',
  description: 'Strata is an autonomous AI content engine that builds search authority, captures AI engine citations, and deploys self-healing content infrastructure for high-growth businesses.',
  openGraph: {
    title: 'Strata — Autonomous Content Authority Engine',
    description: 'Strata is an autonomous AI content engine that builds search authority, captures AI engine citations, and deploys self-healing content infrastructure for high-growth businesses.',
    url: 'https://strata.ai',
    siteName: 'Strata',
    images: [
      {
        url: '/og-image.png',
        width: 1080,
        height: 1080,
        alt: 'Strata - Multi-model verification logic prism',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strata — Autonomous Content Authority Engine',
    description: 'Strata is an autonomous AI content engine that builds search authority, captures AI engine citations, and deploys self-healing content infrastructure.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

