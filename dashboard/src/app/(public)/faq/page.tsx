import type { Metadata } from 'next'
import Script from 'next/script'
import FaqClient from './FaqClient'
import { MASTER_FAQS, generateFaqSchema } from '@/data/faqs'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Strata Knowledge Base & Service Architecture',
  description:
    'Forensic clarity on Strata’s dual practice model: Launch Studio for 0-to-1 product engineering, GTM Engineering for revenue systems, the $3,000 USD Diagnostic Audit, and autonomous AEO data infrastructure.',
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
      'Forensic answers on Launch Studio, GTM Engineering, and Strata’s autonomous Answer Engine Optimization (AEO) data layer.',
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
