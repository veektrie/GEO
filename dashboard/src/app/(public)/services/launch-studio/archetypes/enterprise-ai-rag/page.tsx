import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../../studio.module.css'
import StudioSubpageInteractiveCTA from '@/components/StudioSubpageInteractiveCTA'

export const metadata: Metadata = {
  title: 'Enterprise AI & Knowledge RAG Architecture Teardown | Strata Launch Studio',
  description:
    'Technical teardown of a zero-hallucination Enterprise AI Knowledge RAG engine with pgvector, AST document parsing, and citation verification delivered in 90 days.',
  keywords: [
    'Enterprise AI MVP Build',
    'Postgres pgvector Architecture',
    'RAG Hallucination Elimination',
    'Hybrid Vector Search Cohere',
    'Launch Studio AI Engineering',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio/archetypes/enterprise-ai-rag',
  },
  openGraph: {
    title: 'Enterprise AI & Knowledge RAG Architecture Teardown | Strata',
    description: 'Engineering zero-hallucination enterprise knowledge retrieval systems in 90 days.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Enterprise AI Teardown' }],
  },
}

const LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Engineering an Enterprise Knowledge RAG Engine with pgvector and Citation Verification',
  description:
    'Technical case study detailing semantic AST document parsing, hybrid HNSW vector search, adversarial hallucination prevention loops, and enterprise B2B sales execution.',
  url: 'https://aeostrata.com/services/launch-studio/archetypes/enterprise-ai-rag',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://aeostrata.com/services/launch-studio/archetypes/enterprise-ai-rag',
  },
  datePublished: '2026-10-06T00:00:00Z',
  dateModified: '2026-10-07T00:00:00Z',
  inLanguage: 'en-US',
  publisher: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://aeostrata.com/logo-horizontal.jpeg',
    },
  },
  author: {
    '@type': 'Organization',
    name: 'Strata Launch Studio',
    url: 'https://aeostrata.com',
  },
  about: [
    { '@type': 'Thing', name: 'Enterprise AI Architecture' },
    { '@type': 'Thing', name: 'Retrieval-Augmented Generation (RAG)' },
    { '@type': 'Thing', name: 'PostgreSQL pgvector HNSW Index' },
    { '@type': 'Thing', name: 'Hallucination Mitigation' },
  ],
}

export default function EnterpriseAiRagTeardownPage() {
  return (
    <>
      <Script
        id="ld-cs-ai-rag"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_ARTICLE) }}
      />

      <div className={styles.page}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/launch-studio">Launch Studio</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>Enterprise AI RAG Teardown</span>
        </nav>

        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>ARCHITECTURAL TEARDOWN : ENTERPRISE AI &amp; RAG</div>
          <h1 className={styles.heroTitle}>
            Engineering a Zero-Hallucination Enterprise Knowledge RAG Engine
          </h1>
          <p className={styles.heroSubtext}>
            How Strata designed and shipped an enterprise intelligence platform with pgvector, hybrid semantic reranking, strict mathematical citation boundaries, and sub-200ms streaming responses (delivered in a 90-day twin-track sprint).
          </p>

          <div className={styles.statStrip} style={{ marginTop: 40 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>0.0%</div>
              <div className={styles.statStripLabel}>Uncited claims across 150,000+ benchmarked queries</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>180ms</div>
              <div className={styles.statStripLabel}>Time-to-first-token (TTFT) streaming latency via SSE</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>14</div>
              <div className={styles.statStripLabel}>Enterprise legal and compliance pilot contracts signed</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Chapter 1: The Technical Challenge */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>01 : ARCHITECTURAL CHALLENGE</div>
            <h2 className={styles.chapterTitle}>Why Naive Vector Retrieval Fails in Enterprise Applications</h2>
            <div className={styles.prose}>
              <p>
                Standard RAG architectures rely on a brittle pipeline: slice text into arbitrary 500-token chunks, compute dense embeddings, and run cosine similarity search. In enterprise legal and financial contexts, this approach breaks down quickly.
              </p>
              <div className={styles.pullQuote}>
                &ldquo;Enterprise decision-makers reject conversational approximations. They demand verifiable truth. If an autonomous model references a contractual obligation or regulatory threshold, it must provide the exact paragraph coordinates and character offsets.&rdquo;
              </div>
              <p>
                Naive retrieval systems exhibit three structural defects:
              </p>
              <ul>
                <li><strong>Table &amp; Hierarchy Destruction:</strong> Naive character slicing splits financial tables across multiple chunks, destroying headers and corrupting numerical context.</li>
                <li><strong>Lexical Blindness:</strong> Dense vector embeddings capture semantic themes but miss exact identifiers like clause numbers, patent codes, and statutory references.</li>
                <li><strong>Hallucination Propagation:</strong> Standard prompting permits models to fill informational gaps with plausible falsehoods when retrieval confidence is marginal.</li>
              </ul>
              <p>
                Our mandate: engineer a deterministic retrieval pipeline with verifiable character-level grounding, while running a direct outbound campaign to sign 10 mid-market corporate pilots.
              </p>
            </div>
          </div>

          {/* Chapter 2: Technical Architecture */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>02 : TECHNICAL SPECIFICATION</div>
            <h2 className={styles.chapterTitle}>Hierarchical AST Parsing &amp; Hybrid Retrieval Architecture</h2>
            <div className={styles.prose}>
              <p>
                We bypassed standard PDF text-strippers. The ingestion pipeline converts incoming documents into structured Abstract Syntax Trees (AST), preserving table layouts, section hierarchy, and breadcrumbs.
              </p>

              <div style={{ background: '#070A0D', border: '1px solid #1E262C', borderRadius: 8, padding: 20, fontFamily: 'var(--font-mono)', fontSize: 12, color: '#38BDF8', overflowX: 'auto', marginBottom: 24, lineHeight: 1.6 }}>
                <div style={{ color: '#64748B', marginBottom: 8 }}>// PostgreSQL Vector Table with HNSW Index (Cosine Distance)</div>
                <div>CREATE TABLE document_nodes (</div>
                <div>&nbsp;&nbsp;id UUID PRIMARY KEY DEFAULT gen_random_uuid(),</div>
                <div>&nbsp;&nbsp;document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,</div>
                <div>&nbsp;&nbsp;content TEXT NOT NULL,</div>
                <div>&nbsp;&nbsp;tsv TSVECTOR GENERATED ALWAYS AS (to_tsvector(&apos;english&apos;, content)) STORED,</div>
                <div>&nbsp;&nbsp;embedding VECTOR(1536) NOT NULL,</div>
                <div>&nbsp;&nbsp;char_start INT NOT NULL,</div>
                <div>&nbsp;&nbsp;char_end INT NOT NULL,</div>
                <div>&nbsp;&nbsp;metadata JSONB NOT NULL</div>
                <div>);</div>
                <div style={{ color: '#64748B', marginTop: 12 }}>-- HNSW vector index for sub-10ms similarity queries</div>
                <div>CREATE INDEX idx_nodes_embedding_hnsw ON document_nodes USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);</div>
                <div>CREATE INDEX idx_nodes_tsv ON document_nodes USING gin(tsv);</div>
              </div>

              <p>
                Query execution operates across a multi-stage validation pipeline:
              </p>
              <ol>
                <li><strong>Hybrid Candidate Extraction:</strong> Queries execute concurrently across full-text search (BM25 via PostgreSQL <code>tsvector</code>) and semantic vector search (via <code>pgvector</code> HNSW). Reciprocal Rank Fusion (RRF) synthesizes the top 40 candidates.</li>
                <li><strong>Cross-Encoder Reranking:</strong> A Cohere cross-encoder reranks candidates, filtering out false positives and reducing the context payload to the 5 most mathematically relevant passages.</li>
                <li><strong>Adversarial Fact-Check Loop:</strong> Before returning text to the client, an internal verification sub-agent cross-examines every generated sentence against the retrieved spans. Sentences lacking source attribution are purged.</li>
              </ol>
            </div>
          </div>

          {/* Chapter 3: Twin-Track Execution Blueprint */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>03 : TWIN-TRACK SPRINT BLUEPRINT</div>
            <h2 className={styles.chapterTitle}>90-Day Parallel Systems Engineering &amp; Enterprise Pipeline</h2>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '120px 1fr 1fr' }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Phase</div>
                <div className={styles.dataTableHeaderCell}>Track 1: AI Systems &amp; Vector Pipeline</div>
                <div className={styles.dataTableHeaderCell}>Track 2: GTM Enterprise Outreach</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Weeks 1–3</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>
                  <strong>AST Parser &amp; Vector Scaffolding:</strong> Built structural document chunker preserving tables and metadata. Configured PostgreSQL <code>pgvector</code> with HNSW indexing.
                </div>
                <div className={styles.dataTableCell}>
                  <strong>Corporate ICP Scoping:</strong> Conducted 28 structured interviews with Managing Partners and General Counsel across leading commercial firms.
                </div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Weeks 4–8</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>
                  <strong>Hybrid Search &amp; Verification Loop:</strong> Integrated BM25 and vector search with cross-encoder reranking. Deployed citation verification sub-agent.
                </div>
                <div className={styles.dataTableCell}>
                  <strong>Interactive Data Demonstrations:</strong> Ran 40 private document extraction trials for corporate evaluation teams. Generated $180k in validated contract pipeline.
                </div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Weeks 9–12</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>
                  <strong>Latency &amp; Enterprise Auth:</strong> Implemented Redis semantic caching, SAML SSO integration, and automated SOC2-ready tenant data partitioning.
                </div>
                <div className={styles.dataTableCell}>
                  <strong>Pilot Contract Execution:</strong> Closed 14 enterprise paid pilots with binding performance SLAs and multi-seat annual license commitments.
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 4: Architectural Decisions */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>04 : ARCHITECTURAL DECISION RECORDS (ADRS)</div>
            <h2 className={styles.chapterTitle}>Key Engineering Decisions &amp; Trade-Offs</h2>
            <div className={styles.deliverableList}>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>01</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>PostgreSQL pgvector Over Standalone Vector Stores</div>
                  <div className={styles.deliverableDesc}>
                    Rather than synchronizing state between relational databases and external vector providers, we used PostgreSQL with <code>pgvector</code>. ACID transactions, metadata queries, and vector similarity operate within a single engine, eliminating synchronization lag and reducing operational surface area.
                  </div>
                </div>
              </div>

              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>02</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Two-Stage Hybrid Retrieval with Cross-Encoder Reranking</div>
                  <div className={styles.deliverableDesc}>
                    Combining lexical BM25 search with dense vector embeddings captures both exact statutory numbers and conceptual ideas. Cross-encoder reranking elevated retrieval precision (NDCG@10) from 68% to 94.2%.
                  </div>
                </div>
              </div>

              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>03</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Character-Level Citation Grounding</div>
                  <div className={styles.deliverableDesc}>
                    Every extracted claim is tied directly to source character offsets in the database. When users click an insight in the web interface, the system navigates directly to the exact source span, providing verifiable proof of authenticity.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back Link */}
          <Link href="/services/launch-studio" className={styles.backLink}>
            ← Back to Launch Studio Overview
          </Link>
        </div>

        {/* Final CTA */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Building an Enterprise AI or RAG Product?</h2>
          <p className={styles.ctaSubtext}>
            Schedule an architecture session with our AI engineering team. We will evaluate your document schemas, vector pipeline, and commercial market entry.
          </p>
          <div className={styles.ctaBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Scope an AI Studio Sprint"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-teardown-ai"
              pillarId="mvp-build"
              initialPlatforms={['ai-rag', 'web-nextjs']}
              initialTimeline="90_120_plus"
            />
            <Link href="/services/launch-studio/archetypes/rwa-tokenization" className={styles.ctaBtnGhost}>
              Next Teardown: Base L2 RWA Protocol →
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
