import type { Metadata } from 'next'
import Script from 'next/script'
import { StrataTracker } from '@/lib/StrataTracker'
import '../styles/globals.css'

const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Strata | Autonomous Authority Engineering',
}

export const metadata: Metadata = {
  title: {
    default: 'Strata | Autonomous Authority Engineering',
    template: '%s | Strata',
  },
  description:
    'Capture the zero-click snippet. Strata maps your enterprise knowledge graph and autonomously deploys AEO-optimized infrastructure. SEO is dead. Authority is architecture.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === 'production' ? 'https://strata.so' : 'http://localhost:3000')),
  openGraph: {
    type: 'website',
    siteName: 'Strata',
    title: 'Strata | Autonomous Authority Engineering',
    description:
      'The architecture of autonomous search authority. Engineer machine-readable truth through semantic triangulation and headless knowledge graph deployment.',
    url: 'https://strata.so',
    images: [OG_IMAGE],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strata | Autonomous Authority Engineering',
    description:
      'The architecture of autonomous search authority. Engineer machine-readable truth through semantic triangulation and headless knowledge graph deployment.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

const GA_ID = 'G-G5T5Y7WFKL'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <StrataTracker />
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
