import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Revenue Systems",
  description: "Revenue systems that connect outbound to revenue: routing, lifecycle, attribution and reporting in HubSpot or Salesforce, built so sales trusts the numbers.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/revenue-systems" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Revenue Systems | Strata", description: "Replies in. Pipeline recorded.", url: "https://www.aeostrata.com/services/gtm-engineering/revenue-systems", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Revenue Systems | Strata", description: "Replies in. Pipeline recorded.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Revenue Systems",
  description: "Revenue systems that connect outbound to revenue: routing, lifecycle, attribution and reporting in HubSpot or Salesforce, built so sales trusts the numbers.",
  url: 'https://www.aeostrata.com/services/gtm-engineering/revenue-systems',
  provider: { '@id': ORG_ID },
}

export default function RevenueSystemsPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'Revenue Systems', path: '/services/gtm-engineering/revenue-systems' }])) }} />
      <Hero title="Replies in." slab="Pipeline recorded." cta="Audit my revenue system" note="Scoped after fit check. Teardown first for most teams."
        sub={<>Revenue systems that connect outbound to revenue: <strong>routing, lifecycle, attribution and reporting</strong> in HubSpot or Salesforce, built so sales trusts the numbers.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Routing on a clock", body: "Every reply and inbound lead owned within minutes, with fallback when an owner is away. No lead waits for a Monday meeting.", right: <Meta lines={["Owner clock", "Fallback", "SLA"]} /> },
          { num: "02", title: "Lifecycle that means something", body: "Stages defined by buyer actions, synced between sequencer and CRM, with conflict rules written down.", right: <Meta lines={["Lifecycle", "Field map", "Sync rules"]} /> },
          { num: "03", title: "Attribution you can report", body: "Source, campaign and signal on every opportunity, so pipeline reviews argue about deals, not data.", right: <Meta lines={["Attribution", "Reporting", "GA4"]} /> },
        ]} />
      </section>
      <DarkClose title="A CRM mess is a pipeline leak." cta="Find the CRM leak" related={[{ label: "Customer Success Handoff", href: "/services/gtm-engineering/customer-success" }, { label: "Engagement Models", href: "/services/gtm-engineering/engagement-models" }, { label: "Diagnostic", href: "/services/gtm-engineering/diagnostic" }]}
        sub={<>Replies that sit unowned and stages nobody trusts cost more than any tool. <strong>We rebuild the record layer in your CRM.</strong></>} />
    </div>
  )
}
