import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: 'GTM Diagnostic',
  description: 'A deeper audit of accounts, data, sending, replies and CRM as one system. Diagnostic $3,000 one time, teardown first for most teams.',
  alternates: { canonical: 'https://www.aeostrata.com/services/gtm-engineering/diagnostic' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'GTM Diagnostic | Strata', description: 'One leak is a symptom. Find the system.', url: 'https://www.aeostrata.com/services/gtm-engineering/diagnostic', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'GTM Diagnostic | Strata', description: 'One leak is a symptom. Find the system.', card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: 'GTM Diagnostic', serviceType: 'Go-to-Market Audit',
  description: 'Audit of target accounts, enrichment and sending infrastructure, reply routing and CRM reporting as one system.',
  url: 'https://www.aeostrata.com/services/gtm-engineering/diagnostic',
  provider: { '@id': ORG_ID },
  offers: { '@type': 'Offer', price: '3000', priceCurrency: 'USD' },
}

export default function DiagnosticPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }, { name: 'GTM Diagnostic', path: '/services/gtm-engineering/diagnostic' }])) }} />
      <Hero title="One leak is a symptom." slab="Find the system." cta="Request the diagnostic" note="Diagnostic: $3,000 one time. Teardown first for most teams."
        sub={<>The diagnostic goes deeper than the teardown when several leaks compound. <strong>Accounts, data, sending, replies and CRM</strong>, audited as one system.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: '01', title: 'Accounts', body: 'Who you target, how tiers are set, which signals actually predict replies.', right: <Meta lines={['ICP','TAM','Signals']} /> },
          { num: '02', title: 'Data and sending', body: 'Enrichment quality, verification, domain health, authentication, sequencer setup.', right: <Meta lines={['Waterfalls','SPF DKIM DMARC','Mailboxes']} /> },
          { num: '03', title: 'Replies and CRM', body: 'Routing, ownership, lifecycle stages, attribution and where pipeline reporting breaks.', right: <Meta lines={['HubSpot','Salesforce','Routing']} /> },
        ]} />
      </section>
      <DarkClose title="Written findings. Your call next." cta="Get the leak map"
        sub={<>You get the leak map, the fix order and the build scope. <strong>Build with us, or take the plan in-house.</strong> Either way the findings are yours.</>} />
    </div>
  )
}
