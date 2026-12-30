import type { Metadata } from 'next'
import { jsonLd } from '@/lib/jsonLd'
import {
  ArchetypeClose,
  ArchetypeHero,
  BuildPlan,
  LayerFlow,
  Meta,
  Rows,
  styles,
  techArticleSchema,
} from '@/components/Archetype'

const TITLE = 'Reference Architecture: Cross-Border Fintech Settlement and Ledger | Strata'
const DESCRIPTION =
  'Reference architecture, not a client case study. A proposed design for multi-currency settlement with a double-entry ledger, idempotent webhooks, tiered KYC and a 90-day build plan.'
const URL = 'https://www.aeostrata.com/services/launch-studio/archetypes/fintech-cross-border'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }],
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Strata',
    type: 'article',
  },
  twitter: { images: [{ url: '/twitter-image', width: 1200, height: 630, alt: 'Strata. Signal-based outbound, engineered. B2B SaaS, fintech and payments. aeostrata.com' }], title: TITLE, description: DESCRIPTION, card: 'summary_large_image' },
}

const LD_ARTICLE = techArticleSchema({
  name: 'Reference Architecture: Cross-Border Fintech Settlement and Ledger',
  description: DESCRIPTION,
  url: URL,
  about: ['Fintech Infrastructure', 'Double-Entry Bookkeeping Ledger', 'Payment Webhook Idempotency', 'Tiered KYC'],
})

export default function FintechCrossBorderArchetypePage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_ARTICLE) }} />
      <ArchetypeHero
        title="A reference design for"
        slab="cross-border settlement."
        cta="Scope a settlement build"
        sub={
          <>
            How Strata would architect a multi-currency payment platform for African corridors:{' '}
            <strong>double-entry ledger, idempotent webhooks, tiered KYC and reconciled rails</strong>, specified
            before a line is sold as production.
          </>
        }
      />
      <LayerFlow
        layers={[
          {
            num: '01 / INTAKE',
            title: 'Virtual accounts',
            body: 'Dedicated account references tied to a customer session, with provider callbacks treated as untrusted until verified.',
          },
          {
            num: '02 / LEDGER',
            title: 'Double entry first',
            body: 'Every movement posts balanced debit and credit entries. Balances are derived, never edited into place.',
          },
          {
            num: '03 / COMPLIANCE',
            title: 'Tiered KYC',
            body: 'Limits and checks rise with risk. Identity provider failure routes to review, not silent approval.',
          },
          {
            num: '04 / SETTLEMENT',
            title: 'Reconciled rails',
            body: 'Paystack, Flutterwave, bank transfer and stablecoin corridors reconciled against the ledger, exception by exception.',
          },
        ]}
      />
      <BuildPlan
        specify="Corridor, licence and partner constraints mapped. Ledger schema, account states and webhook contracts specified."
        build="Core ledger, virtual account intake, KYC tiers and one corridor built in a sandbox with replayable events."
        harden="Reconciliation, failure drills, audit trails and partner certification readiness. Production launch stays gated by approvals."
      />
      <section className={styles.innerTight}>
        <Rows
          rows={[
            {
              num: '01',
              title: 'Idempotency is the product',
              body: 'Duplicate callbacks, retries and out-of-order events must produce one financial truth. The reference design keys every external event and replays safely.',
              right: <Meta lines={['Webhook keys', 'Event log', 'Replay tests']} />,
            },
            {
              num: '02',
              title: 'No balance without entries',
              body: 'Cached balances can drift. The ledger is the record, projections are rebuildable, and variance is an incident, not a rounding choice.',
              right: <Meta lines={['PostgreSQL', 'Balanced postings', 'Projections']} />,
            },
            {
              num: '03',
              title: 'Compliance before corridors',
              body: 'A new corridor is a legal and partner problem before it is an API problem. The plan names those gates instead of hiding them.',
              right: <Meta lines={['KYC tiers', 'Partner review', 'Limits']} />,
            },
          ]}
        />
      </section>
      <ArchetypeClose
        title="Building a settlement product?"
        cta="Check build fit"
        sub={
          <>
            Start with the ledger and the gates, not the landing page. <strong>Scoped after fit check.</strong>
          </>
        }
        related={[
          {
            label: 'Enterprise knowledge retrieval, citation-bound by design.',
            href: '/services/launch-studio/archetypes/enterprise-ai-rag',
          },
          {
            label: 'Permissioned RWA protocol on Base L2, specified with compliance hooks.',
            href: '/services/launch-studio/archetypes/rwa-tokenization',
          },
        ]}
      />
    </div>
  )
}
