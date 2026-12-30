import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Acquisition Partnerships",
  description: "Acquisition partnerships for B2B SaaS, fintech and payments: co-marketing, integration partners and channel motions built on shared accounts, not logo swaps.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/acquisition-partnerships" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Acquisition Partnerships | Strata", description: "Partners who already own the buyer.", url: "https://www.aeostrata.com/services/gtm-engineering/acquisition-partnerships", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Acquisition Partnerships | Strata", description: "Partners who already own the buyer.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Acquisition Partnerships",
  description: "Acquisition partnerships for B2B SaaS, fintech and payments: co-marketing, integration partners and channel motions built on shared accounts, not logo swaps.",
  url: 'https://www.aeostrata.com/services/gtm-engineering/acquisition-partnerships',
  provider: { '@id': ORG_ID },
}

export default function AcquisitionPartnershipsPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'Acquisition Partnerships', path: '/services/gtm-engineering/acquisition-partnerships' }])) }} />
      <Hero title="Partners who already" slab="own the buyer." cta="Map partner accounts" note="Scoped after fit check. Teardown first for most teams."
        sub={<>Acquisition partnerships for B2B SaaS, fintech and payments: <strong>co-marketing, integration partners and channel motions</strong> built on shared accounts, not logo swaps.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Partner fit", body: "Which partners share your buyer, your trigger events and a reason to introduce you. Scored before outreach, not after a webinar.", right: <Meta lines={["Shared accounts", "Triggers", "Fit score"]} /> },
          { num: "02", title: "Joint offer", body: "One claim both sides can sell. Proof, landing page and sequences written for the partner audience, not recycled cold copy.", right: <Meta lines={["Offer", "Page", "Sequences"]} /> },
          { num: "03", title: "Pipeline record", body: "Partner-sourced accounts tagged in HubSpot or Salesforce, so credit and follow-up never depend on memory.", right: <Meta lines={["HubSpot", "Salesforce", "Attribution"]} /> },
        ]} />
      </section>
      <DarkClose title="Borrowed trust still needs a system." cta="Start with partner fit" related={[{ label: "ICP and Segmentation", href: "/services/gtm-engineering/icp-segmentation" }, { label: "Revenue Systems", href: "/services/gtm-engineering/revenue-systems" }, { label: "GTM Engineering", href: "/services/gtm-engineering" }]}
        sub={<>A partner logo does not book meetings. <strong>Shared accounts, a joint offer and routed replies do.</strong></>} />
    </div>
  )
}
