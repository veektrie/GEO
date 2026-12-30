import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Competitive and Pricing",
  description: "Competitive and pricing work grounded in what buyers compare you against, including doing nothing, so the offer wins on value, not discount.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/competitive-pricing" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Competitive and Pricing | Strata", description: "Know the alternative. Price the outcome.", url: "https://www.aeostrata.com/services/gtm-engineering/competitive-pricing", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Competitive and Pricing | Strata", description: "Know the alternative. Price the outcome.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Competitive and Pricing",
  description: "Competitive and pricing work grounded in what buyers compare you against, including doing nothing, so the offer wins on value, not discount.",
  url: 'https://www.aeostrata.com/services/gtm-engineering/competitive-pricing',
  provider: { '@id': ORG_ID },
}

export default function CompetitivePricingPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'Competitive and Pricing', path: '/services/gtm-engineering/competitive-pricing' }])) }} />
      <Hero title="Know the alternative." slab="Price the outcome." cta="Map the alternatives" note="Scoped after fit check. Teardown first for most teams."
        sub={<>Competitive and pricing work grounded in <strong>what buyers compare you against</strong>, including doing nothing, so the offer wins on value, not discount.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Competitor read", body: "Positioning, pricing pages, proof and gaps read from public material, the same lens as our teardowns.", right: <Meta lines={["Public material", "Proof", "Gaps"]} /> },
          { num: "02", title: "Pricing architecture", body: "Packages, anchors and the scoped-versus-fixed line, set so sales can quote without inventing numbers.", right: <Meta lines={["Packages", "Anchors", "Scoping"]} /> },
          { num: "03", title: "Objection handling", body: "The three comparisons buyers actually make, answered in sequences, pages and sales material with evidence.", right: <Meta lines={["Objections", "Sequences", "Sales enablement"]} /> },
        ]} />
      </section>
      <DarkClose title="Discounting is a positioning leak." cta="Price the outcome" related={[{ label: "Positioning and Messaging", href: "/services/gtm-engineering/positioning-messaging" }, { label: "GTM Research", href: "/services/launch-studio/gtm-research" }, { label: "Pricing", href: "/pricing" }]}
        sub={<>When the alternative is clear and the outcome is priced, <strong>the conversation moves from cost to pipeline.</strong></>} />
    </div>
  )
}
