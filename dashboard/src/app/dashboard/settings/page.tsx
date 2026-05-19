'use client'
import { useState, useEffect } from 'react'
import { useDashboard } from '../DashboardContext'
import { supabase } from '@/lib/supabaseClient'
import styles from '../dashboard.module.css'

export default function SettingsPage() {
  const { addLog } = useDashboard()
  const [projectId, setProjectId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showToken, setShowToken] = useState(false)
  
  const [config, setConfig] = useState({
    buyer_persona: '',
    brand_voice: '',
    negative_keywords: '',
    cms_type: 'wordpress',
    site_url: '',
    cms_token: '',
    competitors: ''
  })

  useEffect(() => {
    async function loadProjectSettings() {
      const { data: project } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()
        
      if (project) {
        setProjectId(project.id)
        setConfig({
          buyer_persona: project.buyer_persona || '',
          brand_voice: project.brand_voice || '',
          negative_keywords: project.negative_keywords || '',
          cms_type: project.cms_type || 'wordpress',
          site_url: project.site_url || '',
          cms_token: project.cms_token || '',
          competitors: Array.isArray(project.competitors) ? project.competitors.join(', ') : ''
        })
      }
      setLoading(false)
    }
    loadProjectSettings()
  }, [])

  function handleChange(key: keyof typeof config, val: any) {
    setConfig(prev => ({ ...prev, [key]: val }))
  }

  async function handleSave() {
    if (!projectId) return
    setSaving(true)
    addLog('Saving brand settings...', 'info')
    
    // Parse competitors to JSON array
    const competitorsArray = config.competitors.split(',').map(s => s.trim()).filter(Boolean)
    
    const { error } = await supabase
      .from('projects')
      .update({
        buyer_persona: config.buyer_persona,
        brand_voice: config.brand_voice,
        negative_keywords: config.negative_keywords,
        cms_type: config.cms_type,
        site_url: config.site_url,
        cms_token: config.cms_token,
        competitors: competitorsArray
      })
      .eq('id', projectId)
      
    if (error) {
      addLog('Failed to save settings. Check connection.', 'error')
    } else {
      addLog('Brand identity and integrations saved. ✓', 'success')
    }
    setSaving(false)
  }

  if (loading) return <div style={{ padding: 40, color: 'var(--text-secondary)' }}>Loading brand profile...</div>

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 800, paddingBottom: 100 }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Brand Settings</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Configure your target audience, content guardrails, and publishing integrations.</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? <span className="spinner dark" /> : 'Save Preferences'}
        </button>
      </div>

      {/* BRAND IDENTITY & GUARDRAILS */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ BRAND IDENTITY & GUARDRAILS ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow} style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>Ideal Customer Profile (ICP)</div>
              <div className={styles.configDesc}>Describe your target audience so the AI Strategist can match their search intent.</div>
            </div>
            <div style={{ flex: 1 }}>
              <textarea 
                className="input" 
                style={{ width: '100%', minHeight: 80, resize: 'vertical' }} 
                placeholder="e.g. Enterprise Chief Financial Officers at SaaS companies..."
                value={config.buyer_persona}
                onChange={e => handleChange('buyer_persona', e.target.value)}
              />
            </div>
          </div>

          <div className={styles.configRow} style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>Brand Voice Override</div>
              <div className={styles.configDesc}>Custom stylistic rules for the Writer agent to follow in every article.</div>
            </div>
            <div style={{ flex: 1 }}>
              <textarea 
                className="input" 
                style={{ width: '100%', minHeight: 80, resize: 'vertical' }} 
                placeholder="e.g. Keep it highly professional. Avoid marketing fluff or jargon..."
                value={config.brand_voice}
                onChange={e => handleChange('brand_voice', e.target.value)}
              />
            </div>
          </div>

          <div className={styles.configRow} style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>Negative Keywords</div>
              <div className={styles.configDesc}>Comma-separated list of words or competitor names the AI must absolutely avoid.</div>
            </div>
            <div style={{ flex: 1 }}>
              <textarea 
                className="input" 
                style={{ width: '100%', minHeight: 80, resize: 'vertical' }} 
                placeholder="e.g. cheap, budget, discount, competitorA, competitorB..."
                value={config.negative_keywords}
                onChange={e => handleChange('negative_keywords', e.target.value)}
              />
            </div>
          </div>

        </div>
      </div>

      {/* CMS INTEGRATION */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ PUBLISHING INTEGRATION ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Target CMS Platform</div>
              <div className={styles.configDesc}>Where should approved assets be published?</div>
            </div>
            <select 
              className="input" 
              style={{ width: 250 }}
              value={config.cms_type}
              onChange={e => handleChange('cms_type', e.target.value)}
            >
              <option value="wordpress">WordPress (REST API)</option>
              <option value="webflow">Webflow (CMS API)</option>
              <option value="shopify">Shopify (Storefront API)</option>
              <option value="custom">Custom Webhook</option>
            </select>
          </div>

          <div className={styles.configRow}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>CMS Site URL</div>
              <div className={styles.configDesc}>The root domain where the articles will be deployed.</div>
            </div>
            <div style={{ flex: 1 }}>
              <input 
                type="text" 
                className="input" 
                style={{ width: '100%' }} 
                placeholder="https://yourdomain.com" 
                value={config.site_url}
                onChange={e => handleChange('site_url', e.target.value)}
              />
            </div>
          </div>

          <div className={styles.configRow}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>API Token / App Password</div>
              <div className={styles.configDesc}>Secure token allowing Strata to write directly to your CMS.</div>
            </div>
            <div style={{ display: 'flex', gap: 8, flex: 1 }}>
              <input 
                type={showToken ? "text" : "password"} 
                className="input" 
                style={{ flex: 1 }} 
                placeholder="Required for autonomous publishing..." 
                value={config.cms_token}
                onChange={e => handleChange('cms_token', e.target.value)}
              />
              <button className="btn btn-ghost" onClick={() => setShowToken(!showToken)}>
                {showToken ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* COMPETITOR WATCHLIST */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ COMPETITOR WATCHLIST ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow} style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: 1, paddingRight: 40 }}>
              <div className={styles.configLabel}>Vampire Targets</div>
              <div className={styles.configDesc}>Comma-separated list of competitor URLs for the system to monitor and extract strategies from.</div>
            </div>
            <div style={{ flex: 1 }}>
              <textarea 
                className="input" 
                style={{ width: '100%', minHeight: 80, resize: 'vertical' }} 
                placeholder="https://competitor.com, https://another.com"
                value={config.competitors}
                onChange={e => handleChange('competitors', e.target.value)}
              />
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}
