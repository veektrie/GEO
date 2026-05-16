'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboard, Article } from '../DashboardContext'
import { generateStrategy, generateArticle, deployArticles, setBriefTone } from '@/lib/api'
import { ToneBadge, TONES } from '@/components/ToneBadge'
import styles from '../dashboard.module.css'

export default function QueuePage() {
  const { articles, setArticles, credits, setCredits, addLog } = useDashboard()
  const [previewArticle, setPreviewArticle] = useState<Article | null>(null)
  const [writerLoading, setWriterLoading] = useState<number | null>(null)
  
  const [location, setLocation] = useState('Lagos')
  const [strategyLoading, setStrategyLoading] = useState(false)
  const [toneFilter, setToneFilter] = useState<string>('all')

  async function handleToneChange(id: number, newTone: string) {
    try {
      await setBriefTone(id, newTone)
      setArticles(prev => prev.map(a => a.id === id ? { ...a, tone: newTone } : a))
      addLog(`Tone updated to ${newTone}`, 'success')
    } catch {
      addLog('Failed to update tone', 'error')
    }
  }

  const filteredArticles = articles.filter(a => toneFilter === 'all' || (a as any).tone === toneFilter)

  async function handleGenerateStrategy() {
    setStrategyLoading(true)
    addLog(`Finding content gaps for ${location}...`, 'info')
    try {
      await generateStrategy(location)
      addLog(`Done. Check the content queue for ${location}.`, 'success')
    } catch { addLog('Analysis failed. Using backup data.', 'warning') }
    setStrategyLoading(false)
  }

  async function handleApprove(id: number, title: string) {
    if (credits <= 0) { addLog('No credits left. Top up to continue.', 'error'); return }
    setWriterLoading(id)
    addLog(`Writing article: "${title.slice(0, 30)}…"`, 'info')
    try {
      await generateArticle('gemini')
      addLog('Article ready. Publishing now...', 'info')
      await deployArticles()
      addLog('Article published successfully. ✓', 'success')
      setArticles(prev => prev.map(a => a.id === id ? { ...a, status: 'deployed' } : a))
      setCredits(c => c - 1)
    } catch { addLog('Publish failed. Trying again...', 'warning') }
    setWriterLoading(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ FIND CONTENT GAPS ]</div>
        </div>
        <div className={styles.panelBody}>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 16 }}>Enter a city or region to find topics you should be writing about.</p>
          <div className={styles.inputRow} style={{ display: 'flex', gap: 12 }}>
            <input className="input" style={{ flex: 1 }} placeholder="City or region (e.g., Lagos)..." value={location} onChange={e => setLocation(e.target.value)} />
            <button className="btn btn-primary" onClick={handleGenerateStrategy} disabled={strategyLoading}>
              {strategyLoading ? <span className="spinner dark" /> : 'Find Gaps'}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ CONTENT QUEUE ]</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select 
              className="input" 
              style={{ padding: '4px 8px', fontSize: 12 }}
              value={toneFilter}
              onChange={e => setToneFilter(e.target.value)}
            >
              <option value="all">All Tones</option>
              {TONES.map(t => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
            </select>
            <div className="label-upper" style={{ color: 'var(--accent)' }}>{filteredArticles.filter(a => a.status === 'pending').length} PENDING</div>
          </div>
        </div>
        <div className={styles.panelBody}>
          <div className={styles.articleList}>
            {filteredArticles.map(article => {
              const scoreClass = article.certaintyScore >= 85
                ? styles.scoreHigh
                : article.certaintyScore >= 65
                ? styles.scoreMid
                : styles.scoreLow
              return (
                <div key={article.id} className={styles.articleCard}>
                  {/* Row 1: Status + Intent + Location */}
                  <div className={styles.articleMeta}>
                    <span className={`${styles.statusBadge} ${styles[article.status]}`}>
                      {article.status === 'deployed' ? 'DEPLOYED 200 OK' : 
                       article.status === 'approved' ? 'READY TO DEPLOY' : 
                       'PENDING (DRAFT)'}
                    </span>
                    <span className={styles.intentBadge}>{article.intent}</span>
                    <ToneBadge tone={(article as any).tone} />
                    <span className={styles.locMeta}>⌖ {article.location}</span>
                  </div>

                  {/* Row 2: Accuracy + Uniqueness badges */}
                  <div className={styles.truthMeter}>
                    <div className={`${styles.certaintyBadge} ${scoreClass}`}>
                      <span className={styles.certaintyLabel}>ACCURACY</span>
                      <span className={styles.certaintyValue}>{article.certaintyScore}%</span>
                    </div>
                    <div className={styles.infoGainBadge}>
                      <span className={styles.certaintyLabel}>UNIQUENESS</span>
                      <span className={styles.certaintyValue}>+{article.infoGain}%</span>
                    </div>
                    <div className={styles.verifyTag}>
                      Checked by {article.models} AIs · {article.sources} sources
                    </div>
                  </div>

                  {/* Row 3: Title */}
                  <p className={styles.articleTitle}>{article.title}</p>

                  {/* Row 4: Action */}
                  {(article.status === 'pending' || article.status === 'approved') && (
                    <>
                      {article.certaintyScore < 65 && (
                        <div className={styles.lowCertaintyWarn}>
                          ⚠ Still being verified. Check back soon.
                        </div>
                      )}
                      {article.status === 'pending' && (
                        <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Override Tone:</span>
                          <select 
                            className="input" 
                            style={{ flex: 1, padding: '4px 8px', fontSize: 12 }}
                            value={(article as any).tone || 'informational'}
                            onChange={e => handleToneChange(article.id, e.target.value)}
                          >
                            {TONES.map(t => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
                          </select>
                        </div>
                      )}
                      <button
                        className="btn btn-ghost btn-sm"
                        style={{ width: '100%', marginTop: 12, borderStyle: 'solid', borderColor: 'var(--border)' }}
                        onClick={() => setPreviewArticle(article)}
                      >
                        Preview Article
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        style={{ width: '100%', marginTop: 8, opacity: article.certaintyScore < 65 ? 0.5 : 1 }}
                        onClick={() => handleApprove(article.id, article.title)}
                        disabled={writerLoading === article.id || article.certaintyScore < 65}
                      >
                        {writerLoading === article.id
                          ? <><span className="spinner dark" /> Publishing...</>
                          : article.certaintyScore < 65
                          ? 'Being Verified'
                          : 'Publish (uses 1 credit)'}
                      </button>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Asset Preview Drawer */}
      <AnimatePresence>
        {previewArticle && (
          <div className={styles.modalOverlay} onClick={(e) => { if (e.target === e.currentTarget) setPreviewArticle(null) }}>
            <motion.div 
              className={styles.drawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className={styles.drawerHeader}>
                <div>
                  <div className="label-upper" style={{ color: 'var(--accent)', marginBottom: 8 }}>{previewArticle.intent} · {previewArticle.location}</div>
                  <h2 className={styles.drawerTitle}>{previewArticle.title}</h2>
                </div>
                <button className={styles.drawerClose} onClick={() => setPreviewArticle(null)}>×</button>
              </div>

              <div className={styles.drawerBody}>
                {/* Truth Meter Summary */}
                <div className={styles.truthMeter}>
                  <div className={`${styles.certaintyBadge} ${previewArticle.certaintyScore >= 85 ? styles.scoreHigh : previewArticle.certaintyScore >= 65 ? styles.scoreMid : styles.scoreLow}`}>
                    <span className={styles.certaintyLabel}>ACCURACY</span>
                    <span className={styles.certaintyValue}>{previewArticle.certaintyScore}%</span>
                  </div>
                  <div className={styles.infoGainBadge}>
                    <span className={styles.certaintyLabel}>UNIQUENESS</span>
                    <span className={styles.certaintyValue}>+{previewArticle.infoGain}%</span>
                  </div>
                  <div className={styles.verifyTag}>Checked by {previewArticle.models} AIs · {previewArticle.sources} sources</div>
                </div>

                {/* Prose Preview */}
                <div className={styles.proseBlock}>
                  <h3>Technical Prose (Markdown)</h3>
                  {previewArticle.markdownContent ? (
                    <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                      {previewArticle.markdownContent}
                    </div>
                  ) : (
                    <p>
                      <strong># {previewArticle.title}</strong><br/><br/>
                      <em>Drafted to satisfy "{previewArticle.intent}" search intent in {previewArticle.location}.</em><br/><br/>
                      The AI is currently generating the full technical prose for this asset. Once completed, the semantic structure will be visible here.
                    </p>
                  )}
                </div>

                {/* Schema Preview */}
                <div className={styles.schemaBlock}>
                  <h3 style={{ marginBottom: 12 }}>JSON-LD Architecture</h3>
                  <pre>{`{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "${previewArticle.title}",
  "about": {
    "@type": "Thing",
    "name": "Corporate Tailoring ${previewArticle.location}"
  },
  "author": {
    "@type": "Organization",
    "name": "Vee Clothing Co."
  }
}`}</pre>
                </div>
              </div>

              <div className={styles.drawerFooter}>
                <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setPreviewArticle(null)}>Cancel</button>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 2, justifyContent: 'center' }}
                  onClick={() => {
                    handleApprove(previewArticle.id, previewArticle.title);
                    setPreviewArticle(null);
                  }}
                  disabled={previewArticle.certaintyScore < 65 || writerLoading === previewArticle.id}
                >
                  {previewArticle.certaintyScore < 65 ? 'Needs Verification' : 'Publish (uses 1 credit)'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
