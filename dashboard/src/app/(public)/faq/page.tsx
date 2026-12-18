import type { Metadata } from 'next'
import Script from 'next/script'
import FaqClient from './FaqClient'
import { MASTER_FAQS, generateFaqSchema } from '@/data/faqs'

export const metadata: Metadata = {
  title: 'GTM Engineering FAQ | Strata',
  description: 'Direct answers on GTM engineering, signal-based outbound, Clay enrichment, deliverability, HubSpot RevOps, GTM teardowns and engagement models for B2B SaaS, fintech and payments teams.',
  keywords: ['GTM engineering FAQ','signal-based outbound','Clay enrichment waterfall','cold email deliverability','SPF DKIM DMARC','HubSpot RevOps','GTM teardown','answer engine optimization'],
  alternates: {
    canonical: 'https://aeostrata.com/faq',
  },
  openGraph: {
    title: 'GTM Engineering FAQ | Strata',
    description: 'Direct answers on GTM engineering, signal-based outbound, Clay enrichment, deliverability, HubSpot RevOps, GTM teardowns and engagement models for B2B SaaS, fintech and payments teams.',
    url: 'https://aeostrata.com/faq',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata FAQ Knowledge Base' }],
  },
  twitter: {
    title: 'Frequently Asked Questions | Strata',
    description: 'Direct answers on GTM engineering, signal-based outbound, enrichment, deliverability, HubSpot and teardowns.',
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
