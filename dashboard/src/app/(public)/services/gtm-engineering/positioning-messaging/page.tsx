import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Positioning and Messaging",
  description: "Positioning and messaging for outbound and the sales call: the claim, the proof and the offer, sharp enough to survive a cold inbox.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/positioning-messaging" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Positioning and Messaging | Strata", description: "One buyer. One claim. Proof attached.", url: "https://www.aeostrata.com/services/gtm-engineering/positioning-messaging", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Positioning and Messaging | Strata", description: "One buyer. One claim. Proof attached.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Positioning and Messaging",
  description: "Positioning and messaging for outbound and the sales call: the claim, the proof and the offer, sharp enough to survive a cold inbox.",
  url: 'https://www.aeostrata.com/services/gtm-engineering/positioning-messaging',
  provider: { '@id': ORG_ID },
}

export default function PositioningMessagingPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'Positioning and Messaging', path: '/services/gtm-engineering/positioning-messaging' }])) }} />
      <Hero title="One buyer." slab="One claim. Proof attached." cta="Sharpen the claim" note="Scoped after fit check. Teardown first for most teams."
        sub={<>Positioning and messaging for outbound and the sales call: <strong>the claim, the proof and the offer</strong>, sharp enough to survive a cold inbox.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Buyer and problem", body: "The segment named in their words, the problem priced in pipeline, time or risk. No category poetry.", right: <Meta lines={["Segment", "Problem", "Cost"]} /> },
          { num: "02", title: "Claim and proof", body: "What you do differently, backed by numbers, teardowns or customer evidence a sceptical buyer can check.", right: <Meta lines={["Claim", "Proof", "Evidence"]} /> },
          { num: "03", title: "Offer and sequences", body: "The ask matched to intent: teardown, diagnostic, working session. Sequences written per tier, not blasted per list.", right: <Meta lines={["Offer", "Sequences", "Personalisation"]} /> },
        ]} />
      </section>
      <DarkClose title="A message aimed at nobody converts nobody." cta="Test my message" related={[{ label: "ICP and Segmentation", href: "/services/gtm-engineering/icp-segmentation" }, { label: "Competitive Pricing", href: "/services/gtm-engineering/competitive-pricing" }, { label: "Launch Studio", href: "/services/launch-studio" }]}
        sub={<>Right accounts bounce off copy that never names their problem. <strong>Positioning first, volume second.</strong></>} />
    </div>
  )
}
