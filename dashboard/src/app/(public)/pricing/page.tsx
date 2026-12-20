import type { Metadata } from 'next'
import { DarkClose, Hero, Price, Rows, trancheStyles as styles } from '@/components/TrancheOne'

export const metadata: Metadata = {
  title: 'Pricing | Strata',
  description: 'Five ways in, one sensible order. GTM Teardown scoped first, Diagnostic $3,000 one time, architecture plan, build and fractional GTM engineering scoped after fit check.',
  alternates: { canonical: 'https://aeostrata.com/pricing' },
  openGraph: { title: 'Pricing | Strata', description: 'Start with the leak. Pay for the system.', url: 'https://aeostrata.com/pricing', siteName: 'Strata', type: 'website', images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Pricing' }] },
  twitter: { title: 'Pricing | Strata', description: 'Start with the leak. Pay for the system.', card: 'summary_large_image' },
}

export default function PricingPage() {
  return (
    <div className={styles.page}>
      <Hero title="Start with the leak." slab="Pay for the system." cta="Start with the teardown"
        sub={<>Five ways in, one order that makes sense. <strong>37+ teardowns</strong> come first, because pricing a build before naming the leak is guessing with a bigger invoice.</>} />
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
