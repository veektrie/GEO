import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import FaqClient from './FaqClient'
import { MASTER_FAQS, generateFaqSchema } from '@/data/faqs'
import { breadcrumbLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'GTM Engineering FAQ',
  description: 'Direct answers on GTM engineering, signal-based outbound, Clay enrichment, deliverability, HubSpot RevOps and GTM teardowns for B2B SaaS, fintech and payments.',
  keywords: ['GTM engineering FAQ','signal-based outbound','Clay enrichment waterfall','cold email deliverability','SPF DKIM DMARC','HubSpot RevOps','GTM teardown','answer engine optimization'],
  alternates: {
    canonical: 'https://www.aeostrata.com/faq',
  },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    title: 'GTM Engineering FAQ',
    description: 'Direct answers on GTM engineering, signal-based outbound, Clay enrichment, deliverability, HubSpot RevOps, GTM teardowns and engagement models for B2B SaaS, fintech and payments teams.',
    url: 'https://www.aeostrata.com/faq',
    siteName: 'Strata',
    type: 'website',
  },
  twitter: {
    images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    title: 'Frequently Asked Questions',
    description: 'Direct answers on GTM engineering, signal-based outbound, enrichment, deliverability, HubSpot and teardowns.',
    card: 'summary_large_image',
  },
}

export default function FaqPage() {
  const faqSchema = generateFaqSchema(MASTER_FAQS)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'FAQ', path: '/faq' }])) }} />
      <FaqClient faqs={MASTER_FAQS} />
    </>
  )
}
