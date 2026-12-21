import type { Metadata } from 'next'
import Script from 'next/script'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Positioning and Messaging",
  description: "Positioning and messaging for outbound and the sales call: the claim, the proof and the offer, sharp enough to survive a cold inbox.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/positioning-messaging" },
  openGraph: { title: "Positioning and Messaging | Strata", description: "One buyer. One claim. Proof attached.", url: "https://www.aeostrata.com/services/gtm-engineering/positioning-messaging", siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: "Strata Positioning and Messaging" }] },
  twitter: { title: "Positioning and Messaging | Strata", description: "One buyer. One claim. Proof attached.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Positioning and Messaging",
  description: "Positioning and messaging for outbound and the sales call: the claim, the proof and the offer, sharp enough to survive a cold inbox.",
  provider: { '@type': 'Organization', name: 'Strata', url: 'https://www.aeostrata.com' },
}

export default function PositioningMessagingPage() {
  return (
    <div className={styles.page}>
      <Script id="ld-positioning-messaging" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }} />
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
