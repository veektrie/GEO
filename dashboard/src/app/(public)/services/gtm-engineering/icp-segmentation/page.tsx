import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "ICP and Segmentation",
  description: "ICP and segmentation built from buying signals, fit and timing, so outbound starts with accounts that can buy now, not everyone who looks similar.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/icp-segmentation" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "ICP and Segmentation | Strata", description: "Right accounts. Ranked, not listed.", url: "https://www.aeostrata.com/services/gtm-engineering/icp-segmentation", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "ICP and Segmentation | Strata", description: "Right accounts. Ranked, not listed.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "ICP and Segmentation",
  description: "ICP and segmentation built from buying signals, fit and timing, so outbound starts with accounts that can buy now, not everyone who looks similar.",
  url: 'https://www.aeostrata.com/services/gtm-engineering/icp-segmentation',
  provider: { '@id': ORG_ID },
}

export default function IcpSegmentationPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'ICP and Segmentation', path: '/services/gtm-engineering/icp-segmentation' }])) }} />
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
