'use client'

import Link from 'next/link'
import Script from 'next/script'
import styles from '@/app/(public)/proof/case-studies/case-study.module.css'

export interface CaseStudyData {
  slug: string
  vertical: string
  title: string
  hook: string
  primaryMetric: string
  primaryMetricLabel: string
  heroStats: { val: string; label: string }[]

  act01: {
    competitorName: string
    competitorShare: number
    clientBeforeShare: number
    strataAfterShare: number
    gapStatement: string
    beforeEntities: { label: string; type: string }[]
    afterEntities:  { label: string; type: string }[]
  }

  act02: {
    headline: string
    assetCount: number
    timeframe: string
    uniqueIntents: number
    timelineItems: { hour: string; title: string; detail: string }[]
  }

  act03: {
    query: string
    engineType: 'google' | 'perplexity' | 'gemini'
    engineLabel: string
    aiAnswer: string
    sourceDomain: string
    deployedDay: string
    citedDay: string
    verdict: string
  }

  act04: {
    quote: string
    formulaLines: string[]
    roiNum: string
    roiLabel: string
  }

  next?: { slug: string; title: string }
}

export default function CaseStudyPage({ data }: { data: CaseStudyData }) {
  const { act01, act02, act03, act04 } = data

  const SITE_URL = 'https://aeostrata.com'
  const LD_ARTICLE = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': data.title.replace(/"/g, ''),
    'description': data.hook,
    'author': { '@type': 'Organization', 'name': 'Strata' },
    'publisher': {
      '@type': 'Organization',
      'name': 'Strata',
      'url': SITE_URL,
      'logo': `${SITE_URL}/logo-dark.jpeg`,
    },
    'url': `${SITE_URL}/proof/case-studies/${data.slug}`,
    'mainEntityOfPage': `${SITE_URL}/proof/case-studies/${data.slug}`,
  }

  return (
    <div className={styles.page}>
      {/* Dynamic Case Study Article Schema */}
      <Script
        id={`case-study-${data.slug}-jsonld`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_ARTICLE) }}
      />

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/proof">Proof</Link>
        <span>›</span>
        <Link href="/proof/case-studies">Case Studies</Link>
        <span>›</span>
        <span style={{ color: 'var(--text-secondary)' }}>{data.title}</span>
      </div>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroVertical}>{data.vertical}</div>
        <h1 className={styles.heroTitle}>{data.title}</h1>
        <p className={styles.heroHook}>{data.hook}</p>
        <div className={styles.heroStats}>
          {data.heroStats.map((s, i) => (
            <div key={i} className={styles.heroStat}>
              <span className={styles.heroStatVal}>{s.val}</span>
              <span className={styles.heroStatLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ACT 01 — VAMPIRE TEARDOWN */}
      <div className={styles.act}>
        <div className={styles.actNum}>ACT 01 · THE DISCOVERY</div>
        <h2 className={styles.actTitle}>The Vampire Teardown.</h2>
        <p className={styles.actDesc}>{act01.gapStatement}</p>

        {/* Market share bars */}
        <div className={styles.shareBar}>
          <div className={styles.shareBarRow}>
            <span className={styles.shareBarLabel}>Competitors</span>
            <div className={styles.shareTrack}>
              <div className={`${styles.shareBarFill} ${styles.competitor}`} style={{ width: `${act01.competitorShare}%` }} />
            </div>
            <span className={styles.shareBarPct}>{act01.competitorShare}%</span>
          </div>
          <div className={styles.shareBarRow}>
            <span className={styles.shareBarLabel}>Client (before Strata)</span>
            <div className={styles.shareTrack}>
              <div className={`${styles.shareBarFill} ${styles.client}`} style={{ width: `${act01.clientBeforeShare}%` }} />
            </div>
            <span className={styles.shareBarPct}>{act01.clientBeforeShare}%</span>
          </div>
          <div className={styles.shareBarRow}>
            <span className={styles.shareBarLabel}>Client (after Strata)</span>
            <div className={styles.shareTrack}>
              <div className={`${styles.shareBarFill} ${styles.strata}`} style={{ width: `${act01.strataAfterShare}%` }} />
            </div>
            <span className={styles.shareBarPct}>{act01.strataAfterShare}%</span>
          </div>
        </div>

        {/* Entity heatmap */}
        <div className={styles.heatmapWrap} style={{ marginTop: 28 }}>
          <div className={styles.heatmapPane}>
            <div className={styles.heatmapPaneHeader}>
              <span className={styles.heatmapPaneTitle}>BEFORE STRATA · ENTITY GRAPH</span>
              <span className={styles.heatmapPaneCount}>{act01.beforeEntities.length} entities</span>
            </div>
            <div className={styles.heatmapCells}>
              {act01.beforeEntities.map((e, i) => (
                <span key={i} className={`${styles.entityPill} ${styles.existing}`}>{e.label}</span>
              ))}
            </div>
          </div>
          <div className={styles.heatmapPane}>
            <div className={styles.heatmapPaneHeader}>
              <span className={styles.heatmapPaneTitle}>AFTER STRATA · ENTITY GRAPH</span>
              <span className={styles.heatmapPaneCount}>{act01.beforeEntities.length + act01.afterEntities.length} entities</span>
            </div>
            <div className={styles.heatmapCells}>
              {act01.beforeEntities.map((e, i) => (
                <span key={'b' + i} className={`${styles.entityPill} ${styles.existing}`}>{e.label}</span>
              ))}
              {act01.afterEntities.map((e, i) => (
                <span key={'a' + i} className={`${styles.entityPill} ${styles[e.type] || styles.added}`}>{e.label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ACT 02 — SEMANTIC DEPLOYMENT */}
      <div className={styles.act}>
        <div className={styles.actNum}>ACT 02 · THE BUILD</div>
        <h2 className={styles.actTitle}>{act02.headline}</h2>
        <p className={styles.actDesc}>
          {act02.assetCount} high-authority assets deployed in {act02.timeframe}. {act02.uniqueIntents} unique technical intents covered, none addressed by competitors.
        </p>
        <div className={styles.timeline}>
          {act02.timelineItems.map((item, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineHour}>{item.hour}</div>
              <div className={styles.timelineTitle}>{item.title}</div>
              <div className={styles.timelineDetail}>{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ACT 03 — AEO SNIPPET CONQUEST */}
      <div className={styles.act}>
        <div className={styles.actNum}>ACT 03 · THE VICTORY</div>
        <h2 className={styles.actTitle}>The Snippet Conquest.</h2>
        <p className={styles.actDesc}>{act03.verdict}</p>

        <div className={styles.snippetWrap}>
          <div className={styles.snippetHeader}>
            <span className={styles.conquestBadge}>✦ CONQUEST · VERIFIED</span>
            <span className={styles.engineLabel}>{act03.engineLabel}</span>
          </div>
          <div className={styles.snippetBody}>
            <div className={styles.snippetQuery}>Query: <em>"{act03.query}"</em></div>
            <div className={`${styles.aiBox} ${styles[act03.engineType]}`}>
              <div className={styles.aiBoxEng}>
                {act03.engineType === 'google' ? '◉' : act03.engineType === 'perplexity' ? '◈' : '✦'} {act03.engineLabel} · AI-generated answer
              </div>
              <p className={styles.aiBoxText}>{act03.aiAnswer}</p>
              <div className={styles.aiSourceChip}>
                <div className={styles.aiSourceDot} />
                {act03.sourceDomain}
              </div>
            </div>
            <div className={styles.snippetTimeline}>
              <div className={styles.snippetTimelineItem}>
                <span className={styles.snippetTimelineLabel}>DEPLOYED</span>
                <span className={styles.snippetTimelineVal}>{act03.deployedDay}</span>
              </div>
              <span className={styles.snippetTimelineArrow}>→</span>
              <div className={styles.snippetTimelineItem}>
                <span className={styles.snippetTimelineLabel}>CITED BY AI ENGINE</span>
                <span className={styles.snippetTimelineVal}>{act03.citedDay}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 04 — ROI */}
      <div className={styles.act}>
        <div className={styles.actNum}>ACT 04 · THE ROI</div>
        <h2 className={styles.actTitle}>The Money Slide.</h2>
        <div className={styles.roiCard}>
          <div>
            <div className={styles.roiQuote} dangerouslySetInnerHTML={{ __html: act04.quote }} />
            <div className={styles.roiFormula}>
              {act04.formulaLines.map((l, i) => <div key={i}>{l}</div>)}
            </div>
          </div>
          <div>
            <div className={styles.roiNum}>{act04.roiNum}</div>
            <div className={styles.roiNumLabel}>{act04.roiLabel}</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className={styles.caseNav}>
        <Link href="/proof/case-studies" className={styles.caseNavBack}>← All Case Studies</Link>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {data.next && (
            <Link href={`/proof/case-studies/${data.next.slug}`} className={styles.caseNavNext}>
              <span className={styles.caseNavNextLabel}>NEXT CASE STUDY</span>
              <span className={styles.caseNavNextTitle}>{data.next.title}</span>
            </Link>
          )}
          <Link href="/#executive-enquiry" className={styles.caseNavCta}>Commission Review ↗</Link>
        </div>
      </div>

    </div>
  )
}
