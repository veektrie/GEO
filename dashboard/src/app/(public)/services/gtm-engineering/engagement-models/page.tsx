import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Engagement Models",
  description: "How engagements run: written findings before any build is priced, scoped work in your accounts, and handover documented from day one.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/engagement-models" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Engagement Models | Strata", description: "Teardown first. Then plan, build, run.", url: "https://www.aeostrata.com/services/gtm-engineering/engagement-models", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Engagement Models | Strata", description: "Teardown first. Then plan, build, run.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Engagement Models",
  description: "How engagements run: written findings before any build is priced, scoped work in your accounts, and handover documented from day one.",
  url: 'https://www.aeostrata.com/services/gtm-engineering/engagement-models',
  provider: { '@id': ORG_ID },
}

export default function EngagementModelsPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'Engagement Models', path: '/services/gtm-engineering/engagement-models' }])) }} />
      <Hero title="Teardown first." slab="Then plan, build, run." cta="See how it runs" note="Engagements scoped after fit check. Diagnostic is the one fixed price: $3,000 one time."
        sub={<>How engagements run: <strong>written findings before any build is priced</strong>, scoped work in your accounts, and handover documented from day one.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Teardown and diagnostic", body: "The leak named in writing, fix order included. Diagnostic goes deeper when several leaks compound.", right: <Meta lines={["Teardown", "Diagnostic", "Written findings"]} /> },
          { num: "02", title: "Plan and build", body: "Architecture plan first, then the engine built in your Clay, sequencer and CRM accounts. You keep the keys.", right: <Meta lines={["Plan", "Build", "Your accounts"]} /> },
          { num: "03", title: "Run and handover", body: "Fractional GTM engineering to run experiments with your team, then documentation and training so it stays yours.", right: <Meta lines={["Fractional", "Experiments", "Handover"]} /> },
        ]} />
      </section>
      <DarkClose title="No rented activity. No black box." cta="Start with the teardown" related={[{ label: "Pricing", href: "/pricing" }, { label: "Diagnostic", href: "/services/gtm-engineering/diagnostic" }, { label: "GTM Engineering", href: "/services/gtm-engineering" }]}
        sub={<>Every model ends the same way: <strong>the system, the data and the documentation belong to your team.</strong></>} />
    </div>
  )
}
