import type { Metadata } from 'next'
import { DarkClose, Hero, Meta, Rows, trancheStyles as styles } from '@/components/TrancheOne'
import { trancheThreeStyles as t3 } from '@/components/TrancheThree'
export const metadata: Metadata = {
  title: 'Client Documentation', description: 'Documentation you actually keep: runbooks, field maps, sequence docs and handover records inside your own accounts.',
  alternates: { canonical: 'https://www.aeostrata.com/docs' },
  openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Client Documentation | Strata', description: 'Documentation you actually keep.', url: 'https://www.aeostrata.com/docs', siteName: 'Strata', type: 'website' },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: 'Client Documentation | Strata', description: 'Documentation you actually keep.', card: 'summary_large_image' },
}
const docs = [
  ['01', 'RUNBOOKS', 'How the system runs', 'Signal sources, tiering rules, refresh cadence, failure alerts and the weekly operating rhythm, step by step.'],
  ['02', 'FIELD MAPS', 'CRM records that agree', 'HubSpot and Salesforce field ownership, lifecycle definitions, sync conflict rules and routing clocks.'],
  ['03', 'SEQUENCE DOCS', 'What sends, and why', 'Per-tier messaging, personalisation rules, deliverability setup: domains, mailboxes, SPF, DKIM, DMARC.'],
  ['04', 'HANDOVER', 'Keys, training, fix order', 'Account inventory, access checklist, team training notes and the prioritised list of what to improve next.'],
]
export default function DocsPage() {
  return (
    <div className={styles.page}>
      <Hero title="Documentation" slab="you actually keep." cta="Start with the findings" note="Client documents live in client workspaces. This page is the public index of what gets handed over."
        sub={<>No platform to log into and no black box to rent. Every Strata build ships with <strong>runbooks, maps and records inside your own accounts</strong>, written so your team can run the system without us.</>} />
      <section className={styles.innerTight}><div className={t3.docgrid}>
        {docs.map(([n, k, h, p]) => <div className={t3.doc} key={n}><div className={t3.docK}><b>{n}</b>{k}</div><h3>{h}</h3><p>{p}</p></div>)}
      </div></section>
      <section className={styles.innerTight}>
        <Rows rows={[
          { num: '01', title: 'Written findings first', body: 'Teardown and diagnostic findings are documents your team keeps, whatever you decide next.', right: <Meta lines={['Teardown', 'Diagnostic', 'Fix order']} /> },
          { num: '02', title: 'Updated as it runs', body: 'Fractional engagements update the runbook with every experiment, so the record never drifts from reality.', right: <Meta lines={['Experiments', 'Results', 'Changelog']} /> },
        ]} />
      </section>
      <DarkClose title="Docs are part of the build." cta="Start with the findings" related={[{ label: 'Teardowns', href: '/teardowns' }, { label: 'Engagement Models', href: '/services/gtm-engineering/engagement-models' }, { label: 'FAQ', href: '/faq' }]}
        sub={<>If a system cannot be documented, it cannot be handed over. Ours can. <strong>Scoped after fit check.</strong></>} />
    </div>
  )
}
