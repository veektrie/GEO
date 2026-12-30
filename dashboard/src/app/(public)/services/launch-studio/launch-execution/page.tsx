import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: "Launch Execution",
  description: "Launch execution for products and new motions: page, sequences, partner outreach and measurement run as one campaign with a fix order after.",
  alternates: { canonical: "https://www.aeostrata.com/services/launch-studio/launch-execution" },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Launch Execution | Strata Launch Studio", description: "Launch week is a system, not a post.", url: "https://www.aeostrata.com/services/launch-studio/launch-execution", siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: "Launch Execution | Strata Launch Studio", description: "Launch week is a system, not a post.", card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: "Launch Execution",
  description: "Launch execution for products and new motions: page, sequences, partner outreach and measurement run as one campaign with a fix order after.",
  url: 'https://www.aeostrata.com/services/launch-studio/launch-execution',
  provider: { '@id': ORG_ID },
}

export default function LaunchExecutionPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'Launch Studio', path: '/services/launch-studio' }, { name: 'Launch Execution', path: '/services/launch-studio/launch-execution' }])) }} />
      <Hero title="Launch week is" slab="a system, not a post." cta="Plan launch week" note="Launch engagements scoped after research."
        sub={<>Launch execution for products and new motions: <strong>page, sequences, partner outreach and measurement</strong> run as one campaign with a fix order after.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: "01", title: "Campaign build", body: "Accounts tiered by signal, data verified, sequences and page matched to one claim and one ask.", right: <Meta lines={["Accounts", "Sequences", "Page"]} /> },
          { num: "02", title: "Launch run", body: "Sends paced for deliverability, replies routed on a clock, daily read on what the market is actually saying.", right: <Meta lines={["Deliverability", "Routing", "Daily read"]} /> },
          { num: "03", title: "Fix order after", body: "What converted, what bounced and what to rebuild first, written down before the next campaign loads.", right: <Meta lines={["Results", "Leaks", "Fix order"]} /> },
        ]} />
      </section>
      <DarkClose title="A launch without measurement is a guess with confetti." cta="Run my launch" related={[{ label: "GTM Research", href: "/services/launch-studio/gtm-research" }, { label: "MVP Build", href: "/services/launch-studio/mvp-build" }, { label: "Launch Studio", href: "/services/launch-studio" }]}
        sub={<>We run the launch and report it like pipeline. <strong>Replies, meetings and leaks, named.</strong></>} />
    </div>
  )
}
