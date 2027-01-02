import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'
import { jsonLd } from '@/lib/jsonLd'
import { breadcrumbLd, ORG_ID, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'GTM Engineering Services',
  description: 'Two practices, one pipeline. GTM Engineering for signal-based outbound, Launch Studio for offers going to market, plus diagnostic, teardowns and pricing.',
  alternates: { canonical: 'https://www.aeostrata.com/services' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Services | Strata', description: 'Two practices. One pipeline.', url: 'https://www.aeostrata.com/services', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Services | Strata', description: 'Two practices. One pipeline.', card: 'summary_large_image' },
}

const LD_SERVICES = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Strata services',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'GTM Engineering', url: `${SITE_URL}/services/gtm-engineering` },
    { '@type': 'ListItem', position: 2, name: 'Launch Studio', url: `${SITE_URL}/services/launch-studio` },
    { '@type': 'ListItem', position: 3, name: 'GTM Diagnostic', url: `${SITE_URL}/services/gtm-engineering/diagnostic` },
  ],
  provider: { '@id': ORG_ID },
}

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_SERVICES) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: 'Services', path: '/services' }])) }} />
      <Hero title="Two practices." slab="One pipeline."
        sub={<>GTM Engineering for teams with a product that works. Launch Studio for teams taking an offer to market. <strong>Both start with the leak.</strong></>} />
      <section className={styles.innerTight}>
        <div className={styles.grid2}>
          <div className={styles.card}>
            <p className={styles.cardLabel}>01 / GTM ENGINEERING</p>
            <h3>Signal-based outbound, engineered to pipeline.</h3>
            <p>Target, enrich, send, record. Clay, Apollo, Smartlead, Instantly, HubSpot, Salesforce.</p>
            <Link href="/services/gtm-engineering" className={styles.cardCta}>Explore GTM Engineering</Link>
          </div>
          <div className={styles.card}>
            <p className={styles.cardLabel}>02 / LAUNCH STUDIO</p>
            <h3>Research, positioning, first campaigns.</h3>
            <p>The offer and the first outbound system for a product or motion going to market.</p>
            <Link href="/services/launch-studio" className={styles.cardCta}>Explore Launch Studio</Link>
          </div>
        </div>
      </section>
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: '01', title: 'Diagnostic', body: 'The deep audit when several leaks compound.', right: <Meta lines={['$3,000','One time']} /> },
          { num: '02', title: 'Teardowns', body: '150+ teardowns completed, 10 published reads of real funnels. Start there if you want proof before a call.', right: <Meta lines={['150+ completed','10 published']} /> },
          { num: '03', title: 'Pricing', body: 'Five ways in, one sensible order. Teardown first.', right: <Meta lines={['Teardown','Plan, build, run']} /> },
        ]} />
      </section>
    </div>
  )
}
