import type { Metadata } from 'next'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'
import { trancheThreeStyles as t3 } from '@/components/TrancheThree'
export const metadata: Metadata = {
  title: 'Pipeline', description: 'One pipeline, four owned stages: target, enrich, send, record. Where signal becomes meeting, and where it usually leaks.',
  alternates: { canonical: 'https://www.aeostrata.com/pipeline' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Pipeline | Strata', description: 'One pipeline. Four owned stages.', url: 'https://www.aeostrata.com/pipeline', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Pipeline | Strata', description: 'One pipeline. Four owned stages.', card: 'summary_large_image' },
}
const stages = [
  ['01 / TARGET', 'Signal-ranked accounts', 'ICP fit scored, urgency from live buying signals, suppression applied before anything loads.', '1,000', 'example accounts tiered'],
  ['02 / ENRICH', 'Verified contacts', 'Waterfall enrichment with verification and provenance. Bad data dies here, not in the inbox.', '820', 'example contacts verified'],
  ['03 / SEND', 'Sequences that land', 'Deliverability first: domains, mailboxes, authentication, pacing, per-tier personalisation.', '96', 'example replies routed'],
  ['04 / RECORD', 'Pipeline in the CRM', 'Owners assigned on a clock, lifecycle clean, source and signal on every opportunity.', '31', 'example meetings booked'],
]
export default function PipelinePage() {
  return (
    <div className={styles.page}>
      <Hero title="One pipeline." slab="Four owned stages." cta="Trace my pipeline" note="Numbers below are an illustrative example, labelled as such. Not client results."
        sub={<>How a signal becomes a meeting, and where it usually leaks on the way. <strong>Every stage has an owner, a clock and a record.</strong></>} />
      <section className={styles.dark}><div className={styles.inner}>
        <h2 className={styles.title2}>The flow, with example volumes</h2>
        <div className={t3.pipe}>{stages.map(([n, h, p, big, cap]) => (
          <div className={t3.stage} key={n}><div className={t3.stageNum}>{n}</div><h3>{h}</h3><p>{p}</p><div className={t3.big}>{big}</div><p>{cap}</p></div>
        ))}</div>
      </div></section>
      <section className={styles.inner}>
        <Rows rows={[
          { num: '01', title: 'Where it leaks', body: 'Wrong accounts, unverified data, broken sending, unowned replies, CRM records nobody trusts. Five leaks, each measurable.', right: <Meta lines={['Accounts', 'Data', 'Sending']} /> },
          { num: '02', title: 'How we measure', body: 'Reply quality and meetings per tier, not sends. Deliverability, routing time and stage conversion reported weekly.', right: <Meta lines={['Replies', 'Meetings', 'Routing time']} /> },
          { num: '03', title: 'What you own', body: 'The accounts, data, sequences and dashboards live in your stack from day one. Documentation handed over.', right: <Meta lines={['Your accounts', 'Your data', 'Your keys']} /> },
        ]} />
      </section>
      <DarkClose title="Find your stage zero." cta="Trace my pipeline" related={[{ label: 'Paradigm', href: '/paradigm' }, { label: 'Revenue Systems', href: '/services/gtm-engineering/revenue-systems' }, { label: 'Teardowns', href: '/teardowns' }]}
        sub={<>The teardown names the stage where your pipeline actually breaks, before anyone prices a build. <strong>Scoped after fit check.</strong></>} />
    </div>
  )
}
