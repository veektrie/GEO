import type { Metadata } from 'next'
import Script from 'next/script'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "GTM Research | Strata Launch Studio",
  description: "GTM research for launches and new motions: buyers, competitors and the words the market already uses, turned into positioning and targeting decisions.",
  alternates: { canonical: "https://aeostrata.com/services/launch-studio/gtm-research" },
  openGraph: { title: "GTM Research | Strata Launch Studio", description: "Research before a page is written.", url: "https://aeostrata.com/services/launch-studio/gtm-research", siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: "Strata GTM Research" }] },
  twitter: { title: "GTM Research | Strata Launch Studio", description: "Research before a page is written.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "GTM Research",
  description: "GTM research for launches and new motions: buyers, competitors and the words the market already uses, turned into positioning and targeting decisions.",
  provider: { '@type': 'Organization', name: 'Strata', url: 'https://aeostrata.com' },
}

export default function GtmResearchPage() {
  return (
    <div className={styles.page}>
      <Script id="ld-gtm-research" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }} />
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
