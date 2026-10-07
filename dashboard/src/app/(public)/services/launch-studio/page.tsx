import type { Metadata } from 'next'

import Link from 'next/link'
import Script from 'next/script'
import styles from './studio.module.css'

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Launch Studio | Build Your Product & Enter the African Market | Strata',
  description:
    'Strata Launch Studio is your founding team for the first 90 days. We build your website, engineer your MVP across web, mobile, fintech, and Web3, and map your Africa-first GTM entry: all as one connected engagement.',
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
    description: 'Your founding team for the first 90 days. Website, MVP, GTM research, and Africa-first launch execution: all in one engagement.',
    url: 'https://aeostrata.com/services/launch-studio',
    siteName: 'Strata',
    type: 'website',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Launch Studio' }],
  },
  twitter: {
    title: 'Launch Studio | Strata',
    description: 'Your founding team for the first 90 days. We build the product. We map the market. You own the infrastructure.',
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

const LD_FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do I need a technical background to work with Launch Studio?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Launch Studio is specifically built for non-technical founders. We handle all engineering, architecture decisions, and deployment. You stay focused on the business.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I own the code and website after the engagement?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, completely. All code, repositories, domain configurations, and design assets are transferred to you at the end of the engagement with full documentation.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between Launch Studio and GTM Engineering?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Launch Studio is for pre-product or idea-stage founders who need the product built and the market mapped simultaneously. GTM Engineering is for companies with a working product and early pipeline data who need to scale their revenue system.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Strata build mobile apps and Web3 products?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our stack covers web apps (Next.js, React), iOS and Android (Flutter, React Native), fintech integrations (Paystack, Flutterwave, Stripe, open banking APIs), and Web3 infrastructure (Solidity, Base L2).',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Launch Studio Africa-only?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our GTM research methodology is Africa-first: we have deep operational experience in Nigerian, East African, and pan-African markets. We also serve international founders launching into Africa and African founders expanding globally.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is pricing determined?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pricing is scoped per engagement based on the complexity of the product, the number of pillars engaged, and the timeline. Contact us directly to discuss your project and receive a scoped proposal.',
      },
    },
    {
      '@type': 'Question',
      name: 'What happens after Launch Studio?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Launch Studio founders with a validated product and early pipeline data receive priority access to transition into the Strata GTM Engineering practice. The same team continues building your commercial system.',
      },
    },
  ],
}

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
      'Africa-first ICP definition, competitive landscape mapping, pricing model research, and channel prioritisation. The output is a GTM Research Dossier and a 90-day acquisition roadmap tied to empirical demand signals in your market.',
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
const FAQS = [
  {
    q: 'Do I need a technical background to work with Launch Studio?',
    a: 'No. Launch Studio is specifically built for non-technical founders. We handle all engineering, architecture decisions, and deployment. You stay focused on the business.',
  },
  {
    q: 'Do I own the code and website after the engagement?',
    a: 'Yes, completely. All code, repositories, domain configurations, and design assets are transferred to you at the end of the engagement with full documentation and handoff training.',
  },
  {
    q: 'Can you build both a web app and a mobile app in the same engagement?',
    a: 'Yes. We build cross-platform from the same codebase where possible (React Native or Flutter), which reduces timelines and cost while covering iOS and Android simultaneously.',
  },
  {
    q: 'What tech stack do you build on?',
    a: 'Web: Next.js, React, Webflow. Mobile: Flutter, React Native, Swift (iOS), Kotlin (Android). Backend: Supabase, PostgreSQL, Node.js. Fintech: Paystack, Flutterwave, Stripe, open banking APIs. Web3: Solidity, Base L2, Viem.',
  },
  {
    q: 'Is Launch Studio Africa-only?',
    a: 'Our GTM research is Africa-first: we have deep operational experience in Nigerian, East African, and pan-African markets. We also serve international founders launching into Africa and African founders expanding globally.',
  },
  {
    q: 'How is pricing determined?',
    a: 'Pricing is scoped per engagement based on product complexity, pillars engaged, and timeline. Contact us directly to discuss your project and receive a proposal.',
  },
  {
    q: 'How is this different from hiring a freelancer or dev agency?',
    a: 'A dev agency delivers raw code. Launch Studio delivers a market-ready product with an operational commercial strategy. We scope the build around your GTM targets, not just a backlog. We stay until your first customers transact.',
  },
  {
    q: 'What happens after Launch Studio?',
    a: 'Founders who complete Launch Studio with early pipeline data receive priority access to transition into the Strata GTM Engineering practice. The same team continues building your commercial revenue system.',
  },
]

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

