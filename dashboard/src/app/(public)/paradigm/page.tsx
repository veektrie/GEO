import type { Metadata } from 'next'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'
import { trancheThreeStyles as t3 } from '@/components/TrancheThree'
export const metadata: Metadata = {
  title: 'Paradigm', description: 'The Strata thesis: outbound is an engineering problem. Pipeline leaks are system faults, not effort shortages.',
  alternates: { canonical: 'https://www.aeostrata.com/paradigm' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Paradigm | Strata', description: 'Outbound is an engineering problem.', url: 'https://www.aeostrata.com/paradigm', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Paradigm | Strata', description: 'Outbound is an engineering problem.', card: 'summary_large_image' },
}
export default function ParadigmPage() {
  return (
    <div className={styles.page}>
      <Hero title="Outbound is" slab="an engineering problem." cta="Test the thesis on us"
        sub={<>The thesis behind every Strata system: <strong>pipeline leaks are system faults, not effort shortages.</strong> More volume poured into a leaking system just leaks faster.</>} />
      <section className={styles.innerTight}><div className={t3.vs}>
        <div className={`${t3.vsCol} ${t3.vsOld}`}><h2>The old model</h2><ul>
          <li>Buy a list, blast a sequence, pray over reply rates</li>
          <li>Tools rented, data trapped, activity reported as progress</li>
          <li>Content hoping to be cited while pipeline waits</li>
          <li>Every quarter starts again from zero</li></ul></div>
        <div className={`${t3.vsCol} ${t3.vsNew}`}><h2>The engineered model</h2><ul>
          <li>Signals rank accounts, fit sets tiers, urgency sets order</li>
          <li>Data verified before sending, provenance on every record</li>
          <li>Replies routed on a clock, pipeline recorded in the CRM</li>
          <li>System documented, owned by your team, compounding</li></ul></div>
      </div></section>
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: '01', title: 'Systems over campaigns', body: 'A campaign ends. A system keeps ranking, verifying, sending and recording while your team sells.', right: <Meta lines={['Signals', 'Waterfalls', 'Routing']} /> },
          { num: '02', title: 'Evidence over claims', body: '150+ teardowns completed, written findings before any build is priced, dummy data labelled dummy.', right: <Meta lines={['Teardowns', 'Findings', 'Honest labels']} /> },
          { num: '03', title: 'Ownership over rental', body: 'Built in your Clay, sequencer and CRM accounts. Domains, data and documentation stay yours.', right: <Meta lines={['Your stack', 'Your data', 'Your keys']} /> },
        ]} />
      </section>
      <DarkClose title="Agree with the thesis?" cta="Test the thesis on us" related={[{ label: 'Pipeline', href: '/pipeline' }, { label: 'Insights', href: '/insights' }, { label: 'Teardowns', href: '/teardowns' }]}
        sub={<>Then start where every engagement starts: the leak, named in writing. <strong>Scoped after fit check.</strong></>} />
    </div>
  )
}
