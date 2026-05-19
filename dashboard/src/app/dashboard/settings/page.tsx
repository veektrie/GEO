'use client'
import { useState, useEffect } from 'react'
import { useDashboard } from '../DashboardContext'
import { supabase } from '@/lib/supabaseClient'
import styles from '../dashboard.module.css'

type Settings = {
  default_llm: string
  openai_api_key: string
  gemini_api_key: string
  groq_api_key: string
  cms_target: string
  vampire_depth: number
  auto_deploy: boolean
  min_accuracy_threshold: number
}

const defaultSettings: Settings = {
  default_llm: 'gemini',
  openai_api_key: '',
  gemini_api_key: '',
  groq_api_key: '',
  cms_target: 'wordpress',
  vampire_depth: 3,
  auto_deploy: false,
  min_accuracy_threshold: 85
}

export default function SettingsPage() {
  const { addLog, setArticles, articles } = useDashboard()
  const [config, setConfig] = useState<Settings>(defaultSettings)
  const [projectId, setProjectId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showKeys, setShowKeys] = useState<{ [key: string]: boolean }>({})

  useEffect(() => {
    async function loadSettings() {
      // 1. Get latest project ID
      const { data: project } = await supabase.from('projects').select('id').order('created_at', { ascending: false }).limit(1).single()
      if (!project) {
        setLoading(false)
        return
      }
      setProjectId(project.id)

      // 2. Fetch settings
      const { data: settings, error } = await supabase.from('project_settings').select('*').eq('project_id', project.id).single()
      
      if (!error && settings) {
        setConfig({
          default_llm: settings.default_llm || 'gemini',
          openai_api_key: settings.openai_api_key || '',
          gemini_api_key: settings.gemini_api_key || '',
          groq_api_key: settings.groq_api_key || '',
          cms_target: settings.cms_target || 'wordpress',
          vampire_depth: settings.vampire_depth || 3,
          auto_deploy: settings.auto_deploy || false,
          min_accuracy_threshold: settings.min_accuracy_threshold || 85
        })
      }
      setLoading(false)
    }
    loadSettings()
  }, [])

  function handleChange(key: keyof Settings, val: any) {
    setConfig(prev => ({ ...prev, [key]: val }))
  }

  async function handleSave() {
    if (!projectId) return
    setSaving(true)
    addLog('Saving engine preferences...', 'info')
    
    const { error } = await supabase
      .from('project_settings')
      .upsert({ project_id: projectId, ...config }, { onConflict: 'project_id' })
      
    if (error) {
      addLog('Failed to save settings to database. Missing table?', 'error')
    } else {
      addLog('Engine configuration securely saved. ✓', 'success')
    }
    setSaving(false)
  }

  async function handlePurgeQueue() {
    if (!confirm('Are you sure? This will permanently reject all pending drafts in your queue.')) return
    
    addLog('Purging content queue...', 'warning')
    // Optimistic UI update
    setArticles(articles.filter(a => a.status !== 'pending'))
    
    // DB Update
    const pendingIds = articles.filter(a => a.status === 'pending').map(a => a.id)
    if (pendingIds.length > 0) {
      const { error } = await supabase.from('content_briefs').update({ status: 'rejected' }).in('id', pendingIds)
      if (error) {
        addLog('Failed to purge queue from database.', 'error')
      } else {
        addLog(`Purged ${pendingIds.length} drafts from the queue.`, 'success')
      }
    }
  }

  function toggleShowKey(key: string) {
    setShowKeys(prev => ({ ...prev, [key]: !prev[key] }))
  }

  if (loading) return <div style={{ padding: 40, color: 'var(--text-secondary)' }}>Loading configuration...</div>

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 800, paddingBottom: 100 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Engine Settings</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Configure the autonomous logic, active integrations, and system rules.</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? <span className="spinner dark" /> : 'Save Changes'}
        </button>
      </div>

      {/* AUTONOMOUS RULES */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ AUTONOMOUS ENGINE RULES ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Vampire Depth</div>
              <div className={styles.configDesc}>How many top competitors to analyze per topic.</div>
            </div>
            <div className={styles.clinicalSwitch}>
              <button className={config.vampire_depth === 3 ? styles.active : ''} onClick={() => handleChange('vampire_depth', 3)}>TOP 3</button>
              <button className={config.vampire_depth === 5 ? styles.active : ''} onClick={() => handleChange('vampire_depth', 5)}>TOP 5</button>
              <button className={config.vampire_depth === 10 ? styles.active : ''} onClick={() => handleChange('vampire_depth', 10)}>TOP 10</button>
            </div>
          </div>

          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Auto-Deploy Mode</div>
              <div className={styles.configDesc}>Bypass human review for high-accuracy content.</div>
            </div>
            <div className={styles.clinicalSwitch}>
              <button className={config.auto_deploy ? styles.active : ''} onClick={() => handleChange('auto_deploy', true)}>ON</button>
              <button className={!config.auto_deploy ? styles.active : ''} onClick={() => handleChange('auto_deploy', false)}>OFF</button>
            </div>
          </div>

          {config.auto_deploy && (
            <div className={styles.configRow}>
              <div>
                <div className={styles.configLabel} style={{ color: 'var(--accent)' }}>Minimum Accuracy Threshold</div>
                <div className={styles.configDesc}>Only auto-deploy if the certainty score is above this %.</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <input 
                  type="range" 
                  min="50" max="99" 
                  value={config.min_accuracy_threshold} 
                  onChange={e => handleChange('min_accuracy_threshold', parseInt(e.target.value))}
                  style={{ accentColor: 'var(--accent)' }}
                />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-primary)', width: 40, textAlign: 'right' }}>
                  {config.min_accuracy_threshold}%
                </span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* INTEGRATIONS & KEYS */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ INTEGRATIONS & KEYS ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Primary LLM Provider</div>
              <div className={styles.configDesc}>The default model used for content generation.</div>
            </div>
            <select 
              className="input" 
              style={{ width: 200 }}
              value={config.default_llm}
              onChange={e => handleChange('default_llm', e.target.value)}
            >
              <option value="gemini">Google Gemini Pro</option>
              <option value="groq">Groq (Llama 3)</option>
              <option value="openai">OpenAI (GPT-4o)</option>
            </select>
          </div>

          <div className={styles.configRow}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>Gemini API Key</div>
              <div className={styles.configDesc}>Required if Gemini is selected as the primary provider.</div>
            </div>
            <div style={{ display: 'flex', gap: 8, flex: 1 }}>
              <input 
                type={showKeys['gemini'] ? "text" : "password"} 
                className="input" 
                style={{ flex: 1 }} 
                placeholder="AIzaSy..." 
                value={config.gemini_api_key}
                onChange={e => handleChange('gemini_api_key', e.target.value)}
              />
              <button className="btn btn-ghost" onClick={() => toggleShowKey('gemini')}>
                {showKeys['gemini'] ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className={styles.configRow}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>Groq API Key</div>
              <div className={styles.configDesc}>Required for ultra-fast Llama generation.</div>
            </div>
            <div style={{ display: 'flex', gap: 8, flex: 1 }}>
              <input 
                type={showKeys['groq'] ? "text" : "password"} 
                className="input" 
                style={{ flex: 1 }} 
                placeholder="gsk_..." 
                value={config.groq_api_key}
                onChange={e => handleChange('groq_api_key', e.target.value)}
              />
              <button className="btn btn-ghost" onClick={() => toggleShowKey('groq')}>
                {showKeys['groq'] ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>CMS Target Deployment</div>
              <div className={styles.configDesc}>Where should approved assets be published?</div>
            </div>
            <select 
              className="input" 
              style={{ width: 200 }}
              value={config.cms_target}
              onChange={e => handleChange('cms_target', e.target.value)}
            >
              <option value="wordpress">WordPress (REST API)</option>
              <option value="webflow">Webflow (CMS API)</option>
              <option value="shopify">Shopify (Storefront API)</option>
              <option value="custom">Custom Webhook</option>
            </select>
          </div>

        </div>
      </div>

      {/* DANGER ZONE */}
      <div className={styles.panel} style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
        <div className={styles.panelHeader} style={{ borderBottomColor: 'rgba(239, 68, 68, 0.3)' }}>
          <div className={styles.panelTitle} style={{ color: 'var(--red)' }}>[ DANGER ZONE ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Purge Content Queue</div>
              <div className={styles.configDesc}>Instantly reject and clear all pending briefs from the queue.</div>
            </div>
            <button 
              className="btn btn-ghost" 
              style={{ color: 'var(--red)', borderColor: 'rgba(239, 68, 68, 0.5)' }}
              onClick={handlePurgeQueue}
            >
              Purge Queue
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}
