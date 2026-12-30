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

const TITLE = 'Reference Architecture: Permissioned RWA Tokenization on Base L2 | Strata'
const DESCRIPTION =
  'Reference architecture, not a client case study. A proposed design for ERC-3643 style compliance hooks, investor eligibility, reserve evidence and a 90-day build plan.'
const URL = 'https://www.aeostrata.com/services/launch-studio/archetypes/rwa-tokenization'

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
  name: 'Reference Architecture: Permissioned RWA Tokenization on Base L2',
  description: DESCRIPTION,
  url: URL,
  about: ['Real-World Asset Tokenization', 'ERC-3643 Compliance', 'Investor Eligibility', 'Reserve Evidence'],
})

export default function RwaTokenizationArchetypePage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_ARTICLE) }} />
      <ArchetypeHero
        title="A permissioned RWA protocol,"
        slab="specified on Base L2."
        cta="Scope a protocol build"
        sub={
          <>
            A reference design for tokenising real-world assets with{' '}
            <strong>compliance hooks, investor eligibility checks and reserve evidence</strong>. No audit,
            deployment or client result is claimed.
          </>
        }
      />
      <LayerFlow
        layers={[
          {
            num: '01 / ASSET',
            title: 'Legal wrapper first',
            body: 'The off-chain asset, custodian and investor rights are specified before token mechanics are chosen.',
          },
          {
            num: '02 / TOKEN',
            title: 'Permissioned transfers',
            body: 'ERC-3643 style identity and compliance modules gate minting, holding and transfer by eligibility.',
          },
          {
            num: '03 / EVIDENCE',
            title: 'Reserve signals',
            body: 'Oracle and attestation feeds expose reserve state, with stale or missing evidence pausing sensitive actions.',
          },
          {
            num: '04 / OPERATE',
            title: 'Admin with limits',
            body: 'Roles, pauses and upgrades are explicit, logged and separated, so no single key quietly controls the system.',
          },
        ]}
      />
      <BuildPlan
        specify="Asset, jurisdiction and investor eligibility mapped with counsel. Token, identity and reserve requirements specified."
        build="Contracts, compliance modules and investor onboarding built on testnet with invariant and access-control tests."
        harden="Independent security review, oracle failure drills and launch gates. Mainnet stays conditional on legal and audit outcomes."
      />
      <section className={styles.innerTight}>
        <Rows
          rows={[
            {
              num: '01',
              title: 'Compliance in the transfer path',
              body: 'Eligibility is checked when tokens move, not only when an account opens. The reference design treats every transfer as a regulated event.',
              right: <Meta lines={['ERC-3643', 'Identity registry', 'Transfer rules']} />,
            },
            {
              num: '02',
              title: 'Evidence, not promises',
              body: 'Reserve claims need named evidence, refresh cadence and a failure mode. A stale feed should stop the system, not decorate it.',
              right: <Meta lines={['Oracles', 'Attestations', 'Stale-feed pause']} />,
            },
            {
              num: '03',
              title: 'Audit is a gate, not copy',
              body: 'This page does not claim an audit. A real build earns that word only when an independent report exists and can be named.',
              right: <Meta lines={['Testnet first', 'Security review', 'Named report']} />,
            },
          ]}
        />
      </section>
      <ArchetypeClose
        title="Building a tokenised asset product?"
        cta="Check protocol fit"
        sub={
          <>
            Start with the legal wrapper and the evidence trail. <strong>Scoped after fit check.</strong>
          </>
        }
        related={[
          {
            label: 'Cross-border settlement with a double-entry ledger.',
            href: '/services/launch-studio/archetypes/fintech-cross-border',
          },
          {
            label: 'Enterprise knowledge retrieval, citation-bound by design.',
            href: '/services/launch-studio/archetypes/enterprise-ai-rag',
          },
        ]}
      />
    </div>
  )
}
