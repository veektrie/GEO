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

/*
 * Approved mock removes the bot route from this page. The same cleaned
 * list feeds visible text and FAQPage schema, so the two stay identical.
 * Follow-up: apply the same one-sentence edit in the registry source.
 */
const PAGE_FAQS = MASTER_FAQS.map((faq) => ({
  ...faq,
  answer: faq.answer.replace(
    'Request a teardown through the site or @Strataincbot on Telegram.',
    'Request a teardown through the site.'
  ),
}))

export default function FaqPage() {
  const faqSchema = generateFaqSchema(PAGE_FAQS)

  return (
    <>
      <Script
        id="ld-master-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FaqClient faqs={PAGE_FAQS} />
    </>
  )
}
