import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID } from '@/lib/seo'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: 'Launch Studio',
  description: 'Launch the offer, then the pipeline. GTM research, positioning and launch execution for teams taking a product or a new motion to market. Engagements scoped after research.',
  alternates: { canonical: 'https://www.aeostrata.com/services/launch-studio' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Launch Studio | Strata', description: 'Launch the offer. Then the pipeline.', url: 'https://www.aeostrata.com/services/launch-studio', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Launch Studio | Strata', description: 'Launch the offer. Then the pipeline.', card: 'summary_large_image' },
}

const LD_SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: 'Strata Launch Studio', serviceType: 'GTM Launch',
  url: 'https://www.aeostrata.com/services/launch-studio',
  description: 'GTM research, positioning and messaging, and launch execution for teams taking a product or a new motion to market. Engagements scoped after research.',
  provider: { '@id': ORG_ID },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Launch Studio Components', itemListElement: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GTM Research', url: 'https://www.aeostrata.com/services/launch-studio/gtm-research' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Launch Execution', url: 'https://www.aeostrata.com/services/launch-studio/launch-execution' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP Build', url: 'https://www.aeostrata.com/services/launch-studio/mvp-build' } },
  ] },
}

export default function LaunchStudioPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }, { name: 'Launch Studio', path: '/services/launch-studio' }])) }} />
      <Hero title="Launch the offer." slab="Then the pipeline." cta="Plan the launch" note="Launch engagements scoped after research."
        sub={<>For teams taking a product or a new motion to market. Research, positioning and the first outbound system, <strong>built in that order</strong>.</>} />
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: '01', title: 'GTM Research', body: 'Buyers, competitors and the words the market already uses, before a page or sequence is written.', right: <Meta lines={['Research','Interviews','Market map']} /> },
          { num: '02', title: 'Positioning and Messaging', body: 'The claim, the proof and the offer, sharp enough for a cold inbox and a sales call.', right: <Meta lines={['Positioning','Offer','Messaging']} /> },
          { num: '03', title: 'Launch Execution', body: 'Landing page, sequences and the first signal-based campaigns, measured from day one.', right: <Meta lines={['Page','Sequences','Signals']} /> },
        ]} />
      </section>
      <DarkClose title="Not pre-product theatre." cta="Check launch fit"
        sub={<>Launch Studio fits teams with something real to sell and a sales motion ready for replies. <strong>If the product is not ready, we will say so.</strong></>} />
    </div>
  )
}
