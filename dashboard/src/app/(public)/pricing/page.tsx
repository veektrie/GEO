import type { Metadata } from 'next'
import { DarkClose, Hero, Price, Rows, trancheStyles as styles } from '@/components/TrancheOne'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'GTM Engineering Pricing',
  description: 'Five ways in, one sensible order. GTM Teardown scoped first, Diagnostic $3,000 one time, architecture plan, build and fractional GTM engineering scoped after fit check.',
  alternates: { canonical: 'https://www.aeostrata.com/pricing' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Pricing | Strata', description: 'Start with the leak. Pay for the system.', url: 'https://www.aeostrata.com/pricing', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Pricing | Strata', description: 'Start with the leak. Pay for the system.', card: 'summary_large_image' },
}

// Only the Diagnostic carries a numeric price. Every other offering is
// scoped after a fit check, so no price is stated for them here either.
const LD_PRICING = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Strata engagement models',
  url: `${SITE_URL}/pricing`,
  provider: { '@id': ORG_ID },
  itemListElement: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Teardown', url: `${SITE_URL}/#diagnostic-form` } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Architecture Plan' } },
    {
      '@type': 'Offer',
      price: '3000',
      priceCurrency: 'USD',
      itemOffered: { '@type': 'Service', name: 'Diagnostic', url: `${SITE_URL}/services/gtm-engineering/diagnostic` },
    },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Build' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fractional GTM Engineering' } },
  ],
}

export default function PricingPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_PRICING) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Pricing', path: '/pricing' }])) }} />
      <Hero title="Start with the leak." slab="Pay for the system." cta="Start with the teardown"
        sub={<>Five ways in, one order that makes sense. <strong>150+ teardowns</strong> come first, because pricing a build before naming the leak is guessing with a bigger invoice.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: '01', title: 'GTM Teardown', body: 'Written findings on where pipeline leaks: accounts, data, sending, replies, CRM. The entry point for every engagement.', right: <Price value="Scoped first" sub="after fit check" /> },
          { num: '02', title: 'GTM Architecture Plan', body: 'The blueprint before the build. ICP, signals, stack, sequences and measurement, mapped to your accounts.', right: <Price value="Scoped" sub="fixed plan, priced after fit check" /> },
          { num: '03', title: 'Diagnostic', body: 'A deeper audit of the current system when the teardown finds more than one leak worth fixing.', right: <Price value="$3,000" sub="one time" /> },
          { num: '04', title: 'Build', body: 'The outbound engine built in your accounts. Clay, Apollo, Smartlead, Instantly, HubSpot or Salesforce, wired and documented.', right: <Price value="Scoped" sub="priced after the plan" /> },
          { num: '05', title: 'Fractional GTM Engineering', body: 'The system run and improved with your team, experiments shipped, replies routed, pipeline reported.', right: <Price value="Scoped" sub="monthly engagement" /> },
        ]} />
      </section>
      <DarkClose title="You keep the keys." cta="Get the written review"
        sub={<>Domains, mailboxes, CRM, data and workflows stay in <strong>your accounts</strong>. No rented activity, no black box, no lock-in dressed as a platform.</>}
        ledger={[['Accounts and data','Yours'],['Documentation','Handed over'],['Next step after teardown','Your call']]} />
    </div>
  )
}
