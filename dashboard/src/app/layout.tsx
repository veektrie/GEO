import type { Metadata } from 'next'
import Script from 'next/script'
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

const GA_ID = 'G-G5T5Y7WFKL'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}

        {/* ── Google Analytics 4 ── */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </body>
    </html>
  )
}
