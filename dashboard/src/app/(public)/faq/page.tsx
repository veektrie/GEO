import type { Metadata } from 'next'
import Script from 'next/script'
import FaqClient from './FaqClient'
import { MASTER_FAQS, generateFaqSchema } from '@/data/faqs'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Strata Knowledge Base & Service Architecture',
  description:
    'Answers on Strata’s five canonical engagements: 24-Hour GTM Teardown, Diagnostic Audit ($3,000), GTM Build, Fractional GTM Engineer, and Launch Package, plus the autonomous AEO pipeline bundled inside GTM Build.',
  keywords: [
    'GTM Engineering FAQ',
    'Launch Studio FAQ',
    'Startup MVP Development Africa',
    'Answer Engine Optimization AEO',
    'Generative Engine Optimization GEO',
    'GTM Diagnostic Audit Cost',
    'B2B Revenue Systems Architecture',
    'African Fintech Payment Rails',
    'Base L2 Tokenization Studio',
    'Fractional GTM Engineer Retainer',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/faq',
  },
  openGraph: {
    title: 'Frequently Asked Questions | Strata Knowledge Base',
    description:
      'Answers on Strata’s five structured engagements and the autonomous Answer Engine Optimization (AEO) pipeline bundled in GTM Build.',
    url: 'https://aeostrata.com/faq',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata FAQ Knowledge Base' }],
  },
  twitter: {
    title: 'Frequently Asked Questions | Strata',
    description:
      'Direct answers regarding product builds, GTM revenue architecture, and machine-readable data infrastructure.',
    card: 'summary_large_image',
  },
}

export default function FaqPage() {
  const faqSchema = generateFaqSchema(MASTER_FAQS)

  return (
    <>
      <Script
        id="ld-master-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FaqClient faqs={MASTER_FAQS} />
    </>
  )
}
