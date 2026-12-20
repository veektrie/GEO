import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { StrataTracker } from '@/lib/StrataTracker'
import '../styles/globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

const OG_IMAGE = {
  url: '/logo-horizontal.jpeg',
  width: 1080,
  height: 360,
  alt: 'Strata | Signal-Based Outbound GTM Engineering',
}

export const metadata: Metadata = {
  title: {
    default: 'Strata | Signal-Based Outbound GTM Engineering',
    template: '%s | Strata',
  },
  description:
    'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    siteName: 'Strata',
    title: 'Strata | Signal-Based Outbound GTM Engineering',
    description:
      'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
    url: SITE_URL,
    images: [OG_IMAGE],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strata | Signal-Based Outbound GTM Engineering',
    description:
      'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
    images: ['/logo-horizontal.jpeg'],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  other: {
    'llms.txt': `${SITE_URL}/llms.txt`,
    'llms-full.txt': `${SITE_URL}/llms-full.txt`,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B0F12',
}

const GA_ID = 'G-G5T5Y7WFKL'

const LD_ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Strata',
  url: SITE_URL,
  logo: `${SITE_URL}/strata-logo-horizontal-black.svg`,
  description:
    'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
  contactPoint: [
    { '@type': 'ContactPoint', email: 'sales@aeostrata.com', contactType: 'sales' },
    { '@type': 'ContactPoint', email: 'help@aeostrata.com', contactType: 'customer support' },
  ],
  sameAs: [],
}

const LD_WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  url: SITE_URL,
  name: 'Strata',
  description: 'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, and HubSpot as the system of record.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        <link rel="alternate" type="text/markdown" title="LLMs.txt" href="/llms.txt" />
        <link rel="alternate" type="text/markdown" title="LLMs-full.txt" href="/llms-full.txt" />
      </head>
      <body suppressHydrationWarning>
        <StrataTracker />
        {children}

        {/* ── Structured Data ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_ORGANIZATION) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_WEBSITE) }}
        />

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

        {/* ── Microsoft Clarity ── */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yfj9aybldq");
          `}
        </Script>
      </body>
    </html>
  )
}
