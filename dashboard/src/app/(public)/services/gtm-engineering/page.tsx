import type { Metadata } from 'next'
import Link from 'next/link'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: 'GTM Engineering Services',
  description: 'Signal-based outbound, engineered. Target, enrich, send and record layers built in Clay, Apollo, Smartlead, Instantly, HubSpot and Salesforce for B2B SaaS, fintech and payments teams.',
  keywords: ['GTM Engineering','signal-based outbound','Clay enrichment','HubSpot RevOps','Salesforce','cold email deliverability'],
  alternates: { canonical: 'https://www.aeostrata.com/services/gtm-engineering' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'GTM Engineering Services | Strata', description: 'Signal-based outbound, engineered.', url: 'https://www.aeostrata.com/services/gtm-engineering', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'GTM Engineering Services | Strata', description: 'Signal-based outbound, engineered.', card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: 'GTM Engineering', serviceType: 'Go-to-Market Engineering',
  description: 'Signal-based outbound systems for B2B SaaS, fintech and payments teams: target accounts, enrichment waterfalls, deliverability, sequencing and CRM recording.',
  url: 'https://www.aeostrata.com/services/gtm-engineering',
  provider: { '@id': ORG_ID },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'GTM Engineering Services', itemListElement: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Diagnostic', url: 'https://www.aeostrata.com/services/gtm-engineering/diagnostic' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'ICP and Segmentation', url: 'https://www.aeostrata.com/services/gtm-engineering/icp-segmentation' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Positioning and Messaging', url: 'https://www.aeostrata.com/services/gtm-engineering/positioning-messaging' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Revenue Systems', url: 'https://www.aeostrata.com/services/gtm-engineering/revenue-systems' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Acquisition Partnerships', url: 'https://www.aeostrata.com/services/gtm-engineering/acquisition-partnerships' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Engagement Models', url: 'https://www.aeostrata.com/services/gtm-engineering/engagement-models' } },
  ] },
}

export default function GtmEngineeringPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'GTM Engineering', path: '/services/gtm-engineering' }])) }} />
      <Hero title="Signal-based outbound," slab="engineered." cta="Map the break"
        sub={<>For B2B SaaS, fintech and payments teams past product-market fit. <strong>Product works. Pipeline leaks.</strong> We find the leak, build the system, hand over the keys.</>} />
      <section className={styles.dark}>
        <div className={styles.inner}>
          <h2 className={styles.title2}>Four layers. One pipeline.</h2>
          <div style={{ marginTop: 48 }}>
            <Rows dark rows={[
              { num: '01', title: 'Target', body: 'ICP, TAM and tiering built from buying signals, not firmographic guesswork.', right: <Meta lines={['Clay','Apollo','Sales Navigator']} /> },
              { num: '02', title: 'Enrich', body: 'Waterfalls with verification, catch-all handling and provenance on every record.', right: <Meta lines={['Clay','Apollo','Verification']} /> },
              { num: '03', title: 'Send', body: 'Deliverability first. Domains, mailboxes, SPF, DKIM, DMARC, sequenced in Smartlead or Instantly.', right: <Meta lines={['Smartlead','Instantly','SPF to DMARC']} /> },
              { num: '04', title: 'Record', body: 'Replies routed, lifecycle clean, attribution in HubSpot or Salesforce. Pipeline you can report.', right: <Meta lines={['HubSpot','Salesforce','GA4']} /> },
            ]} />
          </div>
        </div>
      </section>
      <section className={styles.inner}>
        <div className={styles.grid2}>
          <div>
            <div className={styles.rule} />
            <h2 className={styles.title2}>Start where it breaks.</h2>
            <p className={styles.sub}>Most teams do not need more volume. They need the right accounts, verified data and sending that lands.</p>
          </div>
          <div>
            <ul className={styles.ticks}>
              <li>Wrong accounts replaced with signal-ranked tiers</li>
              <li>Unverified data cleaned before it burns domains</li>
              <li>Replies routed to owners on a clock</li>
              <li>CRM records your team can trust</li>
            </ul>
            <Link href="/#diagnostic-form" className={styles.cta}>See where you leak</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
