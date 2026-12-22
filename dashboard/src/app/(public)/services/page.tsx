import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Two practices, one pipeline. GTM Engineering for signal-based outbound, Launch Studio for offers going to market, plus diagnostic, teardowns and pricing.',
  alternates: { canonical: 'https://www.aeostrata.com/services' },
  openGraph: { title: 'Services | Strata', description: 'Two practices. One pipeline.', url: 'https://www.aeostrata.com/services', siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Services' }] },
  twitter: { title: 'Services | Strata', description: 'Two practices. One pipeline.', card: 'summary_large_image' },
}

export default function ServicesPage() {
  return (
    <div className={styles.page}>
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
          { num: '02', title: 'Teardowns', body: '37+ teardowns completed, 11 published reads of real funnels. Start there if you want proof before a call.', right: <Meta lines={['37+ completed','11 published']} /> },
          { num: '03', title: 'Pricing', body: 'Five ways in, one sensible order. Teardown first.', right: <Meta lines={['Teardown','Plan, build, run']} /> },
        ]} />
      </section>
    </div>
  )
}
