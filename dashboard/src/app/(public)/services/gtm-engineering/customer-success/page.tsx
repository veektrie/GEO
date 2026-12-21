import type { Metadata } from 'next'
import Script from 'next/script'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Customer Success Handoff",
  description: "Customer success handoff systems: closed-won context, onboarding signals and expansion triggers passed from sales to success without the thread going cold.",
  alternates: { canonical: "https://www.aeostrata.com/services/gtm-engineering/customer-success" },
  openGraph: { title: "Customer Success Handoff | Strata", description: "Closed won is a handoff, not a finish.", url: "https://www.aeostrata.com/services/gtm-engineering/customer-success", siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: "Strata Customer Success Handoff" }] },
  twitter: { title: "Customer Success Handoff | Strata", description: "Closed won is a handoff, not a finish.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Customer Success Handoff",
  description: "Customer success handoff systems: closed-won context, onboarding signals and expansion triggers passed from sales to success without the thread going cold.",
  provider: { '@type': 'Organization', name: 'Strata', url: 'https://www.aeostrata.com' },
}

export default function CustomerSuccessPage() {
  return (
    <div className={styles.page}>
      <Script id="ld-customer-success" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_SERVICE) }} />
      <Hero title="Closed won is" slab="a handoff, not a finish." cta="Fix the handoff" note="Scoped after fit check. Teardown first for most teams."
        sub={<>Customer success handoff systems: <strong>closed-won context, onboarding signals and expansion triggers</strong> passed from sales to success without the thread going cold.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Closed-won packet", body: "Why they bought, what was promised, who owns what. Written into the CRM at signature, not reconstructed later.", right: <Meta lines={["Context", "Promises", "Owners"]} /> },
          { num: "02", title: "Onboarding signals", body: "Activation milestones tracked as signals, with alerts when an account stalls before value lands.", right: <Meta lines={["Activation", "Alerts", "Milestones"]} /> },
          { num: "03", title: "Expansion triggers", body: "Usage, headcount and new-team signals routed back to sales as qualified expansion, not hopeful check-ins.", right: <Meta lines={["Usage signals", "Expansion", "Routing"]} /> },
        ]} />
      </section>
      <DarkClose title="Pipeline leaks after the signature too." cta="Check the handoff" related={[{ label: "Revenue Systems", href: "/services/gtm-engineering/revenue-systems" }, { label: "Engagement Models", href: "/services/gtm-engineering/engagement-models" }, { label: "GTM Engineering", href: "/services/gtm-engineering" }]}
        sub={<>A cold handoff burns the trust outbound worked to earn. <strong>Same system thinking, applied past closed won.</strong></>} />
    </div>
  )
}
