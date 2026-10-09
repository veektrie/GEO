import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from './paradigm.module.css'

const LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'The Death of the Agency Model',
  description:
    'A systemic analysis of why manual editorial pipelines are structurally obsolete, why unverified AI volume is algorithmically toxic, and how protocols establish machine-readable authority at the database layer.',
  author: { '@type': 'Organization', 'name': 'Strata' },
  publisher: {
    '@type': 'Organization',
    'name': 'Strata',
    'url': 'https://aeostrata.com',
    'logo': 'https://aeostrata.com/logo-horizontal.jpeg',
  },
  datePublished: '2026-05-01',
  dateModified: '2026-05-27',
  url: 'https://aeostrata.com/paradigm',
  mainEntityOfPage: 'https://aeostrata.com/paradigm',
}


export const metadata: Metadata = {
  title: 'The Authority Paradigm | Strategic Foundation',
  description:
    'Dismantling the manual agency model. Explore the transition from traditional keyword-based SEO to machine-readable authority protocols. The infrastructure for onchain growth.',
  alternates: {
    canonical: 'https://aeostrata.com/paradigm',
  },
  openGraph: {
    title: 'The Authority Paradigm | Strategic Foundation',
    description: 'The infrastructure for onchain growth.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Paradigm Architecture' }],
  },
  twitter: {
    title: 'The Authority Paradigm | Strategic Foundation',
    description: 'Dismantling the manual agency model. Machine-readable authority protocols.',
  },
}

export default function ParadigmPage() {
  return (
    <div className={styles.page}>

      {/* ── HERO ── */}
      <div className={styles.hero}>
        <div className={styles.heroLabel}>THE PARADIGM</div>
        <h1 className={styles.heroTitle}>
          The <em>Death</em> of the<br />Agency Model.
        </h1>
        <p className={styles.heroSubtext}>
          A systemic analysis of why manual editorial pipelines are structurally obsolete, why unverified AI volume is algorithmically toxic, and how protocols establish machine-readable authority at the database layer.
        </p>
        <div className={styles.heroMeta}>
          <span className={styles.heroMetaItem}>4 Chapters</span>
          <span className={styles.heroMetaSep}>·</span>
          <span className={styles.heroMetaItem}>~12 min read</span>
          <span className={styles.heroMetaSep}>·</span>
          <span className={styles.heroMetaItem}>Published: May 2026</span>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className={styles.body}>

        {/* Chapter 1 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 01</div>
          <h2 className={styles.chapterTitle}>The Agency Model is Structurally Obsolete</h2>
          <div className={styles.prose}>
            <p>
              For over a decade, the distribution playbook remained unchanged. A protocol retains a marketing agency. The agency coordinates a team of copywriters, SEO strategists, and project managers. Briefs are compiled, drafts are manually revised, and content is eventually published (typically six to eight weeks after the initial keyword extraction).
            </p>
            <p>
              By the time the assets are deployed, the competitive landscape has shifted. A competitor has occupied the target intent graph using automated pipelines. The search engine has updated its retrieval weights, deprioritizing the exact semantic entities the agency spent weeks writing. The client pays for a strategy that was accurate when drafted, but obsolete when deployed.
            </p>

            <div className={styles.pullQuote}>
              <p>"The agency model optimizes for human process. Algorithmic reality moves at the speed of compute."</p>
            </div>

            <p>
              This is not an operational failure of agency personnel. Even elite agencies face the same structural limitation: human editorial latency cannot match the velocity of algorithmic updates and automated competition.
            </p>

            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>LEGACY AGENCIES</div>
                <ul>
                  <li>4 to 8 weeks latency from strategy to deployment</li>
                  <li>Copy derived from static database snapshots</li>
                  <li>Decay-prone pages requiring manual updates</li>
                  <li>Inconsistent metadata and omitted schema</li>
                  <li>Fractured internal links and isolated pages</li>
                  <li>Disconnected from conversion and financial ledgers</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>THE STRATA PROTOCOL</div>
                <ul>
                  <li>Continuous, autonomous deployment cycles</li>
                  <li>Live competitor extraction and automated gap analysis</li>
                  <li>Self-optimizing pages that adapt to search intent</li>
                  <li>Complete JSON-LD schema generated per node</li>
                  <li>Self-healing semantic link topology</li>
                  <li>Precise revenue attribution integrated via API webhooks</li>
                </ul>
              </div>
            </div>

            <p>
              The distinction is architectural, not operational. A legacy agency represents a manual service layer. Strata operates as a permanent infrastructure protocol: running autonomously, bypassing manual briefs, and executing without human-induced latency.
            </p>
          </div>
        </div>

        {/* Chapter 2 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 02</div>
          <h2 className={styles.chapterTitle}>Algorithmic Noise is Not the Answer</h2>
          <div className={styles.prose}>
            <p>
              When large language models became commoditized, operators attempted a naive scaling vector: raw volume. Deploy thousands of generative text files. Overwhelm indexers. Force search engines to filter the noise.
            </p>
            <p>
              The response was swift. Retrieval systems and semantic spam classification models immediately identified the systemic signatures of bulk-generated text. The underlying issue was not factual inaccuracy: it was semantic shallowness.
            </p>

            <div className={styles.statRow}>
              <div className={styles.statCell}>
                <div className={styles.statNum}>94%</div>
                <div className={styles.statLabel}>of commoditized AI content fails to secure first-page rankings within six months of deployment</div>
              </div>
              <div className={styles.statCell}>
                <div className={styles.statNum}>3×</div>
                <div className={styles.statLabel}>increase in index demotion risk during major algorithmic updates when published without structured schema</div>
              </div>
              <div className={styles.statCell}>
                <div className={styles.statNum}>0</div>
                <div className={styles.statLabel}>AI Overview citations generated from documentation lacking verified cryptographic and entity relationships</div>
              </div>
            </div>

            <p>
              Algorithmic retrieval systems do not penalize synthetic text based on its origin. They penalize it due to lack of demonstrated authority. Generic generative text fails to establish verified relationships at the entity level. It lacks a semantic anchor: the cryptographic and factual relationships that search indexers require to validate authority.
            </p>

            <div className={styles.pullQuote}>
              <p>"Volume without authority is noise. Strata does not generate volume: it deploys verified, schema-anchored, semantically triangulated data structured specifically for algorithmic citation."</p>
            </div>

            <p>
              Strata's adversarial verification layer is engineered to resolve this latency. Prior to deployment, every claim is programmatically cross-referenced across isolated model clusters and validated against corroborated data endpoints. The resulting asset is not merely legible prose: it is a structured, defensible node optimized for machine indexing.
            </p>
          </div>
        </div>

        {/* Chapter 3 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 03</div>
          <h2 className={styles.chapterTitle}>The Shift from SEO to Answer Engine Optimization</h2>
          <div className={styles.prose}>
            <p>
              Legacy search engine optimization was designed for a primitive interface: ten blue links presented to a human reader. That interface is obsolete. Algorithmic search layers resolve user queries directly. Answer engines retrieve, synthesize, and cite. Large language models query primary source documents.
            </p>
            <p>
              The strategic objective has inverted. Protocols no longer optimize for human click-through rates. They optimize for algorithmic retrieval, verification, and citation. This is Answer Engine Optimization (AEO).
            </p>

            <div className={styles.aeoTable}>
              <div className={styles.aeoTableHeader}>
                <div className={styles.aeoTableHeaderCell}>VECTOR</div>
                <div className={styles.aeoTableHeaderCell}>LEGACY SEO TARGET</div>
                <div className={styles.aeoTableHeaderCell}>STRATA AEO PROTOCOL</div>
              </div>
              {[
                ['Structure', 'Paragraph hierarchy and styling', 'JSON-LD schema + metadata nesting'],
                ['Authority Signal', 'Backlink counts and domain metrics', 'Entity coordinates in global knowledge graphs'],
                ['Validity', 'Static publication timestamps', 'Cryptographic onchain proof and real-time re-indexing'],
                ['Surface Area', 'Static title and description tags', 'Structured database nodes and verified claims'],
                ['Retrieval Match', 'Keyword repetition density', 'Semantic triplet alignment (subject, predicate, object)'],
                ['Attribution', 'Unreliable traffic estimates', 'Ledger-integrated revenue tracking via API webhooks'],
              ].map(([signal, old, aeo]) => (
                <div key={signal} className={styles.aeoTableRow}>
                  <div className={styles.aeoTableCell}><strong>{signal}</strong></div>
                  <div className={styles.aeoTableCell}>{old}</div>
                  <div className={styles.aeoTableCell}>{aeo}</div>
                </div>
              ))}
            </div>

            <p>
              Every asset generated by Strata is built specifically for machine extraction. Complete JSON-LD schema is synthesized inline with the core technical copywriting. Semantic metadata is extracted programmatically, structuring your documentation for direct index ingestion.
            </p>
          </div>
        </div>

        {/* Chapter 4 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 04</div>
          <h2 className={styles.chapterTitle}>The Strata Thesis: Machine-Readable Authority, Programmatically Deployed</h2>
          <div className={styles.prose}>
            <p>
              When human agencies are structurally constrained by latency and bulk AI content is flagged as noise, scaling requires a new technical architecture: a system operating at the intersection of automated competitive intelligence, adversarial verification, and headless programmatic deployment.
            </p>
            <p>
              The Strata architecture is built on four core operational primitives:
            </p>

            <div className={styles.thesisList}>
              {[
                {
                  num: '01',
                  title: 'Semantic Triangulation',
                  desc: 'Every technical claim is validated across isolated models and authenticated via external datasets. This process establishes verified entity coordinates. Search engines ingest your assets as high-authority primary source documents rather than derivative summaries.',
                },
                {
                  num: '02',
                  title: 'Competitor Vampire Mode',
                  desc: "Distribution strategy is derived programmatically from your competitors' active footprint. Vampire Mode extracts competitor intent maps, identifies semantic deficiencies, and queues highly optimized counter-assets.",
                },
                {
                  num: '03',
                  title: 'Autonomous Headless Deployment',
                  desc: 'Assets that require manual human gating arrive too late to capture transient search intent. Strata deploys verified documentation directly to your headless CMS. Operators audit the pipeline, but the execution momentum remains continuous.',
                },
                {
                  num: '04',
                  title: 'Onchain Attribution',
                  desc: 'Every deployed node serves a verified financial purpose. By integrating billing webhooks, Strata monitors which technical documents directly influence customer signups and transactions. This converts distribution from a speculative cost center into a citable, measurable growth ledger.',
                },
              ].map(item => (
                <div key={item.num} className={styles.thesisItem}>
                  <div className={styles.thesisItemNum}>{item.num}</div>
                  <div className={styles.thesisItemBody}>
                    <div className={styles.thesisItemTitle}>{item.title}</div>
                    <div className={styles.thesisItemDesc}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.pullQuote}>
              <p>"Strata does not write speculative copy. It constructs digital authority pipelines: assets that compound in value, self-heal, and earn premium citations from conversational search models."</p>
            </div>

            <p>
              This is the transition of modern distribution: a complete replacement of legacy agency retainers with deterministic software infrastructure.
            </p>
          </div>
        </div>

      </div>

      {/* ── CTA ── */}
      <div className={styles.cta}>
        <div className={styles.ctaTitle}>Deploy the authority engine.</div>
        <p className={styles.ctaSubtext}>
          Initialize your autonomous pipeline and capture uncontested machine-readable authority.
        </p>
        <div className={styles.ctaBtns}>
          <Link href="/pipeline" className={styles.ctaBtnPrimary}>See the Pipeline →</Link>
          <Link href="/#executive-enquiry" className={styles.ctaBtnGhost}>Commission Review</Link>
        </div>
      </div>

      {/* Structured Data / Article JSON-LD */}
      <Script
        id="paradigm-article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_ARTICLE) }}
      />

    </div>
  )
}
