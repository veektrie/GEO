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

const TITLE = 'Reference Architecture: Citation-Bound Enterprise Knowledge Retrieval | Strata'
const DESCRIPTION =
  'Reference architecture, not a client case study. A proposed design for structured parsing, hybrid retrieval, citation verification and refusal of unsupported answers, with a 90-day build plan.'
const URL = 'https://www.aeostrata.com/services/launch-studio/archetypes/enterprise-ai-rag'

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
  name: 'Reference Architecture: Citation-Bound Enterprise Knowledge Retrieval',
  description: DESCRIPTION,
  url: URL,
  about: ['Enterprise Knowledge Retrieval', 'Hybrid Search', 'Citation Verification', 'Access Control'],
})

export default function EnterpriseAiRagArchetypePage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LD_ARTICLE) }} />
      <ArchetypeHero
        title="Citation-bound retrieval,"
        slab="designed to refuse."
        cta="Scope a retrieval build"
        sub={
          <>
            A reference design for enterprise knowledge search:{' '}
            <strong>structured document parsing, hybrid retrieval and answers tied to sources</strong>, built to
            prevent unsupported claims rather than promise impossible certainty.
          </>
        }
      />
      <LayerFlow
        layers={[
          {
            num: '01 / PARSE',
            title: 'Structure preserved',
            body: 'Documents are parsed by heading, section and table, so a chunk keeps the context that gives it meaning.',
          },
          {
            num: '02 / RETRIEVE',
            title: 'Hybrid search',
            body: 'Vector similarity and keyword search run together, then results are fused and reranked against the question.',
          },
          {
            num: '03 / VERIFY',
            title: 'Citation check',
            body: 'Draft answers are checked claim by claim against retrieved passages. Unsupported claims are removed or refused.',
          },
          {
            num: '04 / GOVERN',
            title: 'Access and audit',
            body: 'Permissions filter retrieval before generation. Queries, sources and refusals are logged for review.',
          },
        ]}
      />
      <BuildPlan
        specify="Corpus, permissions and failure cases mapped. Evaluation questions written with the people who own the answers."
        build="Parsing, indexing, hybrid retrieval and citation-bound answering built against the evaluation set."
        harden="Adversarial tests, access reviews, latency tuning and refusal behaviour hardened before any wider rollout."
      />
      <section className={styles.innerTight}>
        <Rows
          rows={[
            {
              num: '01',
              title: 'No unsupported answer guarantee',
              body: 'Zero hallucination is not a claim any honest system should make. The design target is narrower: every factual claim cites a retrieved source, or the system says it cannot verify it.',
              right: <Meta lines={['Design target', 'Citations', 'Refusal path']} />,
            },
            {
              num: '02',
              title: 'Evaluation before demo',
              body: 'A polished chat box proves little. The reference plan starts with hard questions, expected sources and known traps.',
              right: <Meta lines={['Eval set', 'Source match', 'Failure log']} />,
            },
            {
              num: '03',
              title: 'Permissions at retrieval',
              body: 'If a user cannot read a document, its chunks never enter the prompt. Filtering after generation is too late.',
              right: <Meta lines={['ACL filters', 'Audit log', 'Review']} />,
            },
          ]}
        />
      </section>
      <ArchetypeClose
        title="Building an enterprise AI product?"
        cta="Test the design on us"
        sub={
          <>
            Bring the corpus and the hard questions. <strong>Scoped after fit check.</strong>
          </>
        }
        related={[
          {
            label: 'Cross-border settlement with a double-entry ledger.',
            href: '/services/launch-studio/archetypes/fintech-cross-border',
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
