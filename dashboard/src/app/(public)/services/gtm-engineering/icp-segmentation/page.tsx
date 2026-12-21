import type { Metadata } from 'next'
import Script from 'next/script'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "ICP and Segmentation",
  description: "ICP and segmentation built from buying signals, fit and timing, so outbound starts with accounts that can buy now, not everyone who looks similar.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/icp-segmentation" },
  openGraph: { title: "ICP and Segmentation | Strata", description: "Right accounts. Ranked, not listed.", url: "https://www.aeostrata.com/services/gtm-engineering/icp-segmentation", siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: "Strata ICP and Segmentation" }] },
  twitter: { title: "ICP and Segmentation | Strata", description: "Right accounts. Ranked, not listed.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "ICP and Segmentation",
  description: "ICP and segmentation built from buying signals, fit and timing, so outbound starts with accounts that can buy now, not everyone who looks similar.",
  provider: { '@type': 'Organization', name: 'Strata', url: 'https://www.aeostrata.com' },
}

export default function IcpSegmentationPage() {
  return (
    <div className={styles.page}>
      <Script id="ld-icp-segmentation" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }} />
      <Hero title="Right accounts." slab="Ranked, not listed." cta="Rank my accounts" note="Scoped after fit check. Teardown first for most teams."
        sub={<>ICP and segmentation built from <strong>buying signals, fit and timing</strong>, so outbound starts with accounts that can buy now, not everyone who looks similar.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "ICP from evidence", body: "Won deals, lost deals and reply data read back into firmographic, technographic and signal criteria your team can defend.", right: <Meta lines={["Won and lost", "Signals", "Criteria"]} /> },
          { num: "02", title: "TAM and tiers", body: "The full market sized, then tiered by fit and urgency. Tier one gets research and personalisation. The rest waits its turn.", right: <Meta lines={["TAM", "Tiering", "Urgency"]} /> },
          { num: "03", title: "Suppression rules", body: "Customers, open opportunities, competitors and bad-fit accounts removed before a single sequence loads.", right: <Meta lines={["Suppression", "Dedupe", "CRM sync"]} /> },
        ]} />
      </section>
      <DarkClose title="Volume cannot fix a wrong list." cta="Check my targeting" related={[{ label: "Acquisition Partnerships", href: "/services/gtm-engineering/acquisition-partnerships" }, { label: "Positioning and Messaging", href: "/services/gtm-engineering/positioning-messaging" }, { label: "GTM Engineering", href: "/services/gtm-engineering" }]}
        sub={<>Most outbound fails before the first email. <strong>Fix the accounts and every later layer gets cheaper.</strong></>} />
    </div>
  )
}
