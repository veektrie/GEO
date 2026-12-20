import type { Metadata } from 'next'
import Script from 'next/script'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "MVP Build | Strata Launch Studio",
  description: "MVP build inside Launch Studio: landing page, offer and first outbound system for a product or motion going to market, scoped after research.",
  alternates: { canonical: "https://aeostrata.com/services/launch-studio/mvp-build" },
  openGraph: { title: "MVP Build | Strata Launch Studio", description: "Build the smallest thing that can sell.", url: "https://aeostrata.com/services/launch-studio/mvp-build", siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: "Strata MVP Build" }] },
  twitter: { title: "MVP Build | Strata Launch Studio", description: "Build the smallest thing that can sell.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "MVP Build",
  description: "MVP build inside Launch Studio: landing page, offer and first outbound system for a product or motion going to market, scoped after research.",
  provider: { '@type': 'Organization', name: 'Strata', url: 'https://aeostrata.com' },
}

export default function MvpBuildPage() {
  return (
    <div className={styles.page}>
      <Script id="ld-mvp-build" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }} />
      <Hero title="Build the smallest" slab="thing that can sell." cta="Scope the MVP" note="Launch engagements scoped after research."
        sub={<>MVP build inside Launch Studio: <strong>landing page, offer and first outbound system</strong> for a product or motion going to market, scoped after research.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Offer before pages", body: "Buyer, problem and claim settled first, so the page and sequences argue the same point.", right: <Meta lines={["Buyer", "Claim", "Offer"]} /> },
          { num: "02", title: "Page and proof", body: "One landing page built to convert the target account, proof placed above the ask, analytics wired from day one.", right: <Meta lines={["Landing page", "Proof", "GA4"]} /> },
          { num: "03", title: "First campaigns", body: "Signal-ranked accounts, verified data and sequences in your sequencer, measured on replies, not sends.", right: <Meta lines={["Signals", "Sequences", "Replies"]} /> },
        ]} />
      </section>
      <DarkClose title="Not pre-product theatre." cta="Check launch fit" related={[{ label: "GTM Research", href: "/services/launch-studio/gtm-research" }, { label: "Launch Execution", href: "/services/launch-studio/launch-execution" }, { label: "Launch Studio", href: "/services/launch-studio" }]}
        sub={<>MVP here means minimum sellable system, not a demo. <strong>If the product is not ready for replies, we will say so.</strong></>} />
    </div>
  )
}
