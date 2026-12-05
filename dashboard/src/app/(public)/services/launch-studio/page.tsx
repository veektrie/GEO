import type { Metadata } from 'next'

import Link from 'next/link'
import Script from 'next/script'
import styles from './studio.module.css'
import { LAUNCH_STUDIO_FAQS, generateFaqSchema } from '@/data/faqs'

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Launch Studio | Launch Package for Pre-Product Founders | Strata',
  description:
    'Strata Launch Package for pre-product founders (Four to six weeks, from $7,500: Recommended price, to be costed before publication). Bespoke website, market intelligence dossier, and ninety-day Africa-first acquisition roadmap at zero percent equity.',
  keywords: [
    'Launch Package Africa',
    'Business Website Build Nigeria',
    'Founder GTM Research Africa',
    'Go-to-Market Africa Startups',
    'Pre-Product Startup Launch Strata',
    'Launch Studio Strata',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio',
  },
  openGraph: {
    title: 'Launch Studio | Launch Package for Pre-Product Founders | Strata',
    description: 'Four to six weeks, from $7,500 (Recommended price, to be costed before publication). Website, market intelligence dossier, and ninety-day Africa-first acquisition roadmap at zero percent equity.',
    url: 'https://aeostrata.com/services/launch-studio',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Launch Studio' }],
  },
  twitter: {
    title: 'Launch Studio | Strata',
    description: 'Launch Package (Four to six weeks, from $7,500: Recommended price, to be costed before publication). Website, market dossier, and 90-day acquisition roadmap at 0% equity.',
    card: 'summary_large_image',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Strata Launch Package',
  serviceType: 'Pre-Product Website and GTM Launch Package',
  url: 'https://aeostrata.com/services/launch-studio',
  mainEntityOfPage: 'https://aeostrata.com/services/launch-studio',
  description:
    'Launch Package for pre-product founders (Four to six weeks, from $7,500: Recommended price, to be costed before publication). Includes bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and ninety-day Africa-first acquisition roadmap at zero percent equity.',
  areaServed: { '@type': 'Place', name: 'Africa' },
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Launch Studio Components & Architectural Archetypes',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP Development', url: 'https://aeostrata.com/services/launch-studio/mvp-build' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Research & Market Intelligence', url: 'https://aeostrata.com/services/launch-studio/gtm-research' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Launch Execution', url: 'https://aeostrata.com/services/launch-studio/launch-execution' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TechArticle', name: 'African Fintech Settlement Rails Case Study', url: 'https://aeostrata.com/services/launch-studio/archetypes/fintech-cross-border' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TechArticle', name: 'Enterprise AI Knowledge RAG Architecture', url: 'https://aeostrata.com/services/launch-studio/archetypes/enterprise-ai-rag' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TechArticle', name: 'Base L2 RWA Tokenization Protocol Case Study', url: 'https://aeostrata.com/services/launch-studio/archetypes/rwa-tokenization' } },
    ],
  },
}

const LD_FAQ = generateFaqSchema(LAUNCH_STUDIO_FAQS)

// ── Service Pillars ───────────────────────────────────────────────────────────
const PILLARS = [
  {
    num: 'A',
    title: 'Bespoke Website & AEO Graph (Included in Launch Package)',
    hook: 'Not a template. A commercial asset that works from day one.',
    summary:
      'Merged directly into the Launch Package: bespoke website build, commercial copywriting, AEO structured data graph on the website, CMS integration, and 100 percent code and domain ownership handoff.',
    href: '/pricing',
    tag: 'INCLUDED',
    timeline: '4 to 6 weeks',
  },
  {
    num: 'B',
    title: 'MVP Development',
    hook: 'Scoped to the core value loop. Nothing more.',
    summary:
      'Technical reference scope for web app, mobile (iOS and Android), fintech-integrated, or Web3 architectures, with full codebase ownership and documentation.',
    href: '/services/launch-studio/mvp-build',
    tag: null,
    timeline: '6 to 10 weeks',
  },
  {
    num: 'C',
    title: 'GTM Research & Market Intelligence',
    hook: 'Know who buys, where they are, and what they will pay before you spend capital.',
    summary:
      'Africa-first ICP definition, competitive landscape mapping, pricing model research, and channel prioritization. The output is a market intelligence dossier and a 90-day Africa-first acquisition roadmap.',
    href: '/services/launch-studio/gtm-research',
    tag: null,
    timeline: '4 to 6 weeks',
  },
  {
    num: 'D',
    title: 'Launch Execution',
    hook: 'Structured demand generation rather than an uncoordinated launch post.',
    summary:
      'Waitlist and pre-launch campaign infrastructure, outbound sequencing, founder brand content strategy, and community and partnership entry.',
    href: '/services/launch-studio/launch-execution',
    tag: null,
    timeline: '4 to 6 weeks',
  },
]

// ── FAQ ───────────────────────────────────────────────────────────────────────
const FAQS = LAUNCH_STUDIO_FAQS.map((faq) => ({
  q: faq.question,
  a: faq.answer,
}))

import LaunchStudioClient from './LaunchStudioClient'

// ── Page ──────────────────────────────────────────────────────────────────────
export default function LaunchStudioPage() {
  return (
    <>
      <Script
        id="ld-studio"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }}
      />
      <Script
        id="ld-faq-studio"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_FAQ) }}
      />

      <LaunchStudioClient pillars={PILLARS} faqs={FAQS} />
    </>
  )
}

