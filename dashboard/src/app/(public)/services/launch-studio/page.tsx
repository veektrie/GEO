import type { Metadata } from 'next'

import Link from 'next/link'
import Script from 'next/script'
import styles from './studio.module.css'
import { LAUNCH_STUDIO_FAQS, generateFaqSchema } from '@/data/faqs'

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Launch Studio | Build Your Product & Enter the African Market | Strata',
  description:
    'Strata Launch Studio is your founding team for the build-and-launch stage (10–16 weeks). We build your website, engineer your MVP across web, mobile, fintech, and Web3, and map your Africa-first GTM entry: all as one connected engagement.',
  keywords: [
    'Startup MVP Development Africa',
    'Business Website Build Nigeria',
    'Founder GTM Research Africa',
    'MVP Development Agency Lagos',
    'Go-to-Market Africa Startups',
    'Web3 App Development Africa',
    'Fintech MVP Build Nigeria',
    'Launch Studio Strata',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio',
  },
  openGraph: {
    title: 'Launch Studio | Build Your Product & Enter the African Market | Strata',
    description: 'Your founding team for the build-and-launch stage (10–16 weeks). Website, MVP, GTM research, and Africa-first launch execution: all in one engagement.',
    url: 'https://aeostrata.com/services/launch-studio',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Launch Studio' }],
  },
  twitter: {
    title: 'Launch Studio | Strata',
    description: 'Your founding team for the build-and-launch stage (10–16 weeks). We build the product. We map the market. You own the infrastructure.',
    card: 'summary_large_image',
  },
}

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const LD_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Strata Launch Studio',
  serviceType: 'Startup Product & GTM Development',
  url: 'https://aeostrata.com/services/launch-studio',
  mainEntityOfPage: 'https://aeostrata.com/services/launch-studio',
  description:
    'Launch Studio is a founding-team practice for idea-stage and pre-product founders. Strata builds your business website, engineers your MVP (web, mobile, fintech, and Web3), and delivers an Africa-first GTM research dossier and launch execution engine.',
  areaServed: { '@type': 'Place', name: 'Africa' },
  provider: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Launch Studio Service Pillars & Architectural Archetypes',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Presence Build', url: 'https://aeostrata.com/services/launch-studio/web-presence' } },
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
    title: 'Web Presence Build',
    hook: 'Not a template. A commercial asset that works from day one.',
    summary:
      'A custom Next.js or Webflow business website engineered for conversion. Copy, SEO structure, AEO structured data, and CMS setup are included from the start. You are discoverable before your first customer arrives.',
    href: '/services/launch-studio/web-presence',
    tag: 'START HERE',
    timeline: '2–4 weeks',
  },
  {
    num: 'B',
    title: 'MVP Development',
    hook: 'Scoped to the core value loop. Nothing more.',
    summary:
      'We build the minimum viable product that proves your core value proposition: web app, mobile (iOS and Android), fintech-integrated, or Web3. Full codebase ownership and documentation handed off at close.',
    href: '/services/launch-studio/mvp-build',
    tag: null,
    timeline: '6–10 weeks',
  },
  {
    num: 'C',
    title: 'GTM Research & Market Intelligence',
    hook: 'Know who buys, where they are, and what they will pay before you spend capital.',
    summary:
      'Africa-first ICP definition, competitive landscape mapping, pricing model research, and channel prioritization. The output is a GTM Research Dossier and a 90-day acquisition roadmap tied to empirical demand signals in your market.',
    href: '/services/launch-studio/gtm-research',
    tag: null,
    timeline: '4–6 weeks',
  },
  {
    num: 'D',
    title: 'Launch Execution',
    hook: 'Your first 100 customers do not come from a launch post. They come from a system.',
    summary:
      'Waitlist and pre-launch campaign infrastructure, first-100-customers outbound sequence, founder brand content strategy, and community and partnership entry. Executed with you or for you.',
    href: '/services/launch-studio/launch-execution',
    tag: null,
    timeline: 'Ongoing',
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

