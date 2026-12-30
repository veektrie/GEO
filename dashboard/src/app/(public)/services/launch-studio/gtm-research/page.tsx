import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "GTM Research",
  description: "GTM research for launches and new motions: buyers, competitors and the words the market already uses, turned into positioning and targeting decisions.",
  alternates: { canonical: "https://www.aeostrata.com/services/launch-studio/gtm-research" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "GTM Research | Strata Launch Studio", description: "Research before a page is written.", url: "https://www.aeostrata.com/services/launch-studio/gtm-research", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "GTM Research | Strata Launch Studio", description: "Research before a page is written.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "GTM Research",
  description: "GTM research for launches and new motions: buyers, competitors and the words the market already uses, turned into positioning and targeting decisions.",
  url: 'https://www.aeostrata.com/services/launch-studio/gtm-research',
  provider: { '@id': ORG_ID },
}

export default function GtmResearchPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'Launch Studio', path: '/services/launch-studio' }, { name: 'GTM Research', path: '/services/launch-studio/gtm-research' }])) }} />
      <Hero title="Research before" slab="a page is written." cta="Start with research" note="Research engagements scoped after fit check."
        sub={<>GTM research for launches and new motions: <strong>buyers, competitors and the words the market already uses</strong>, turned into positioning and targeting decisions.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Buyer research", body: "Interviews, reviews and community language mined for the problem as buyers state it, not as the roadmap states it.", right: <Meta lines={["Interviews", "Reviews", "Language"]} /> },
          { num: "02", title: "Competitor map", body: "Who else claims the buyer, what proof they show, where the gaps and stale claims sit.", right: <Meta lines={["Competitors", "Proof", "Gaps"]} /> },
          { num: "03", title: "Decision memo", body: "ICP, claim, offer and first accounts, written as decisions your team can build on, not a slide archive.", right: <Meta lines={["ICP", "Claim", "First accounts"]} /> },
        ]} />
      </section>
      <DarkClose title="Guessing is the expensive research method." cta="Get the decision memo" related={[{ label: "MVP Build", href: "/services/launch-studio/mvp-build" }, { label: "Launch Execution", href: "/services/launch-studio/launch-execution" }, { label: "Positioning and Messaging", href: "/services/gtm-engineering/positioning-messaging" }]}
        sub={<>A short research pass prevents a long launch aimed at the wrong buyer. <strong>Decisions in writing, then build.</strong></>} />
    </div>
  )
}
