import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { StrataTracker } from '@/lib/StrataTracker'
import '../styles/globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

const OG_IMAGE = {
  url: '/logo-horizontal.jpeg',
  width: 1080,
  height: 360,
  alt: 'Strata | Autonomous Authority Engine',
}

export const metadata: Metadata = {
  title: {
    default: 'Strata | GTM Engineering & Autonomous Revenue Architecture',
    template: '%s | Strata',
  },
  description:
    'Strata combines strategic GTM Engineering practices with autonomous software intelligence to turn product demand into compounding revenue for fintech, payments, and enterprise software leaders.',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    siteName: 'Strata',
    title: 'Strata | GTM Engineering & Autonomous Revenue Architecture',
    description:
      'GTM Engineering practice & autonomous content authority engine. Commercial baseline audits, RevOps infrastructure, positioning, and onchain verified software crawling.',
    url: SITE_URL,
    images: [OG_IMAGE],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strata | GTM Engineering & Autonomous Revenue Architecture',
    description:
      'GTM Engineering practice & autonomous content authority engine. Commercial baseline audits, RevOps infrastructure, positioning, and onchain verified software crawling.',
    images: ['/logo-horizontal.jpeg'],
  },
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo-dark.jpeg',
    shortcut: '/logo.jpeg',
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
  logo: `${SITE_URL}/logo-dark.jpeg`,
  description: 'GTM Engineering practice & autonomous content authority engine for enterprise brands. Commercial baseline audits, positioning playbooks, RevOps infrastructure, and onchain verified software crawling.',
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
  description: 'Autonomous content authority engine.',
}

const LD_SOFTWARE = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Strata',
  operatingSystem: 'Web',
  applicationCategory: 'BusinessApplication',
  url: SITE_URL,
  offers: {
    '@type': 'Offer',
    price: '1500',
    priceCurrency: 'USD',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '1500',
      priceCurrency: 'USD',
      unitText: 'MONTH',
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SOFTWARE) }}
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
