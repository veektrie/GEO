import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './paradigm.module.css'

export const metadata: Metadata = {
  title: 'The Paradigm Shift | Strategic Foundation',
  description:
    'Dismantling the manual agency model. Explore the transition from traditional keyword-based SEO to machine-readable authority protocols. The new operating system for digital growth.',
  openGraph: {
    title: 'The Paradigm Shift | Strategic Foundation',
    description: 'The new operating system for digital growth.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata Paradigm Architecture' }],
  },
  twitter: {
    title: 'The Paradigm Shift | Strategic Foundation',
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
          A manifesto on why manual content agencies are structurally obsolete, why AI-generated spam is algorithmically worthless, and why the only path forward is autonomous, machine-readable authority.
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
          <h2 className={styles.chapterTitle}>The Agency Model Is Structurally Broken</h2>
          <div className={styles.prose}>
            <p>
              For fifteen years, the playbook was the same. A business hires a content marketing agency. The agency assigns a team of writers, an SEO strategist, and a project manager. Briefs are written, articles are drafted, approved, revised, and eventually published — six to eight weeks after the original keyword research was completed.
            </p>
            <p>
              By the time the content goes live, the competitive landscape has already shifted. A competitor published three new articles last week using a faster workflow. Google's algorithm updated and de-prioritised the keyword cluster the agency spent three months targeting. The client pays for a strategy that was accurate when it was commissioned and irrelevant by the time it was delivered.
            </p>

            <div className={styles.pullQuote}>
              <p>"The agency model optimises for process, not for search reality. Search reality changes faster than any human process can."</p>
            </div>

            <p>
              This is not a problem of agency quality. The best agencies in the world face the same structural constraint: <strong>human editorial pipelines are inherently slow</strong> relative to the speed at which search intent, competition, and algorithm signals evolve.
            </p>

            <div className={styles.contrastBox}>
              <div className={`${styles.contrastCell} ${styles.bad}`}>
                <div className={styles.contrastCellLabel}>THE OLD MODEL</div>
                <ul>
                  <li>4–8 weeks from brief to publish</li>
                  <li>Content based on last month's data</li>
                  <li>Articles not updated after publish</li>
                  <li>Schema added manually or skipped</li>
                  <li>Internal links decay as site grows</li>
                  <li>No connection between article and revenue</li>
                </ul>
              </div>
              <div className={`${styles.contrastCell} ${styles.good}`}>
                <div className={styles.contrastCellLabel}>THE STRATA MODEL</div>
                <ul>
                  <li>72 hours from extraction to publish</li>
                  <li>Competitor gap analysis runs weekly</li>
                  <li>Articles update as search trends shift</li>
                  <li>JSON-LD schema generated per article</li>
                  <li>Internal links repaired automatically</li>
                  <li>Revenue attributed per published article</li>
                </ul>
              </div>
            </div>

            <p>
              The comparison is not about effort. It is about architecture. A human agency is a service. Strata is an infrastructure layer — one that operates continuously, without sleep, without briefs, and without revision cycles.
            </p>
          </div>
        </div>

        {/* Chapter 2 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 02</div>
          <h2 className={styles.chapterTitle}>AI Spam Is Not the Answer Either</h2>
          <div className={styles.prose}>
            <p>
              When large language models became accessible, many businesses attempted a different shortcut: volume. Generate a thousand articles. Publish everything. Let the algorithm sort it out.
            </p>
            <p>
              Google sorted it out. Within eighteen months of the mass-automation era, Google's Helpful Content system and spam classification models learned to identify the signatures of bulk-generated content with remarkable precision. Not because the content was necessarily inaccurate — but because it was semantically shallow.
            </p>

            <div className={styles.statRow}>
              <div className={styles.statCell}>
                <div className={styles.statNum}>94%</div>
                <div className={styles.statLabel}>of bulk AI content produces zero first-page rankings within 6 months of publication</div>
              </div>
              <div className={styles.statCell}>
                <div className={styles.statNum}>3×</div>
                <div className={styles.statLabel}>more likely to be demoted after a Helpful Content update if published without structured data</div>
              </div>
              <div className={styles.statCell}>
                <div className={styles.statNum}>0</div>
                <div className={styles.statLabel}>AI Overview citations sourced from content without verified entity relationships</div>
              </div>
            </div>

            <p>
              The problem with generic AI content is not that it is AI-generated. Google has never penalised AI content per se. The problem is that <strong>it does not demonstrate expertise, authoritativeness, or trustworthiness at the entity level</strong>. It has no semantic anchor. It does not build relationships between concepts that Google's Knowledge Graph can recognise and reward.
            </p>

            <div className={styles.pullQuote}>
              <p>"Volume without authority is noise. Strata does not generate volume. It generates verified, schema-wrapped, semantically triangulated facts — the exact signal that earns citations."</p>
            </div>

            <p>
              Strata's multi-model verification layer exists precisely to solve this. Before any article is published, claims are cross-referenced across multiple models and verified against publicly corroborated sources. The output is not just readable content — it is defensible, citable, and structured for machine consumption.
            </p>
          </div>
        </div>

        {/* Chapter 3 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 03</div>
          <h2 className={styles.chapterTitle}>The Shift from SEO to AEO</h2>
          <div className={styles.prose}>
            <p>
              Traditional Search Engine Optimisation was built for a world where a human reads a list of ten blue links and clicks the most relevant one. That world is ending. Google's AI Overview now answers queries directly. Perplexity cites sources. ChatGPT with search retrieves pages. Claude Sonnet references primary documents.
            </p>
            <p>
              The optimisation target has changed. You are no longer writing for a human who clicks. <strong>You are writing for an AI that extracts, verifies, and cites.</strong> This is Answer Engine Optimisation (AEO).
            </p>

            <div className={styles.aeoTable}>
              <div className={styles.aeoTableHeader}>
                <div className={styles.aeoTableHeaderCell}>SIGNAL</div>
                <div className={styles.aeoTableHeaderCell}>OLD SEO TARGET</div>
                <div className={styles.aeoTableHeaderCell}>AEO TARGET (STRATA)</div>
              </div>
              {[
                ['Content structure',  'Readable paragraphs, H2/H3 hierarchy', 'JSON-LD schema + FAQPage markup'],
                ['Authority signal',   'Backlink count and domain rating',      'Entity relationships in Knowledge Graph'],
                ['Freshness',          'Publication date',                       'Verified, re-indexed fact timestamps'],
                ['Citation surface',   'Title tag + meta description',           'Structured data + corroborated claims'],
                ['Query match',        'Keyword density',                        'Semantic triplet alignment'],
                ['Conversion signal',  'Click-through rate',                     'Revenue attribution per article'],
              ].map(([signal, old, aeo]) => (
                <div key={signal} className={styles.aeoTableRow}>
                  <div className={styles.aeoTableCell}><strong>{signal}</strong></div>
                  <div className={styles.aeoTableCell}>{old}</div>
                  <div className={styles.aeoTableCell}>{aeo}</div>
                </div>
              ))}
            </div>

            <p>
              Every article Strata produces is built for the AEO paradigm from the ground up. The JSON-LD schema is not an afterthought — it is generated as part of the same pipeline that writes the article. The FAQPage markup is not manually added — it is extracted from the article's semantic structure and formatted for direct AI extraction.
            </p>
          </div>
        </div>

        {/* Chapter 4 */}
        <div className={styles.chapter}>
          <div className={styles.chapterNum}>CHAPTER 04</div>
          <h2 className={styles.chapterTitle}>The Strata Thesis: Machine-Readable Truth, Automatically Deployed</h2>
          <div className={styles.prose}>
            <p>
              If agencies are too slow and AI spam is algorithmically worthless, the answer is not a faster agency or better-prompted AI. The answer is a different architecture altogether — one that operates at the intersection of competitive intelligence, semantic verification, and automated deployment.
            </p>
            <p>
              That architecture has four properties:
            </p>

            <div className={styles.thesisList}>
              {[
                {
                  num: '01',
                  title: 'Semantic Triangulation',
                  desc: 'Every claim in every article is verified against at least three independent sources before being wrapped in structured data. This is not fact-checking — it is entity verification. The goal is to build content that search engines can treat as a primary source, not a secondary summary.',
                },
                {
                  num: '02',
                  title: 'Competitor Intelligence as Input',
                  desc: 'The content strategy is derived from what your competitors rank for — not from what a strategist guesses might work. Vampire Extraction identifies every topic cluster a competitor dominates that you do not. The engine then systematically fills those gaps with verified, superior content.',
                },
                {
                  num: '03',
                  title: 'Autonomous Deployment',
                  desc: 'Content that requires human approval is content that arrives too late. Strata publishes directly to your CMS on a continuous cycle. Operators review output, but do not gate it. The engine maintains momentum that human workflows cannot sustain.',
                },
                {
                  num: '04',
                  title: 'Revenue Attribution at the Article Level',
                  desc: 'Every article has a measurable purpose. Via Paystack webhook integration, Strata tracks which specific articles drive transactions — not just traffic. This transforms content from a brand exercise into a measurable revenue infrastructure.',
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
              <p>"Strata does not write content. It builds search infrastructure — the kind that compounds over time, improves with each cycle, and earns citations from the AI systems that are replacing the ten blue links."</p>
            </div>

            <p>
              This is the paradigm. It is not an iteration on the agency model. It is a replacement.
            </p>
          </div>
        </div>

      </div>

      {/* ── CTA ── */}
      <div className={styles.cta}>
        <div className={styles.ctaTitle}>Ready to operate the infrastructure?</div>
        <p className={styles.ctaSubtext}>
          See how the engine works end-to-end — from competitive intelligence to live deployment.
        </p>
        <div className={styles.ctaBtns}>
          <Link href="/pipeline" className={styles.ctaBtnPrimary}>See the Pipeline →</Link>
          <Link href="/onboarding" className={styles.ctaBtnGhost}>Initialize Engine</Link>
        </div>
      </div>

    </div>
  )
}
