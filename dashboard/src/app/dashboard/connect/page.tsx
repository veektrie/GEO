'use client'
import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Eye, EyeOff, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import styles from './connect.module.css'

const ENGINE_URL = process.env.NEXT_PUBLIC_ENGINE_URL || 'http://localhost:8000'
type CMSType = 'wordpress' | 'webflow' | 'sanity' | 'tina'

interface Tenant {
  id: string; business_name: string; site_url: string
  target_location: string; cms_type: string; gsc_connected: boolean; created_at: string; status: string
}

// SVG Logos for each CMS
const CMS_LOGOS: Record<CMSType, React.ReactNode> = {
  wordpress: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM3.5 12c0-1.232.254-2.404.706-3.469l3.891 10.665A8.5 8.5 0 013.5 12zm8.5 8.5a8.46 8.46 0 01-2.41-.351l2.56-7.44 2.623 7.188a.445.445 0 00.033.065A8.472 8.472 0 0112 20.5zm1.172-12.485c.512-.027.973-.08.973-.08.458-.054.405-.727-.054-.7 0 0-1.376.108-2.265.108-.835 0-2.238-.108-2.238-.108-.459-.027-.513.673-.054.7 0 0 .434.053.892.08l1.325 3.63-1.861 5.582-3.096-9.212c.513-.027.973-.08.973-.08.458-.054.405-.727-.054-.7 0 0-1.376.108-2.265.108a8.5 8.5 0 0111.596-2.647l-.057.003c-.835 0-1.427.73-1.427 1.514 0 .702.405 1.297.837 2 .325.568.702 1.297.702 2.35 0 .73-.28 1.576-.648 2.757l-.85 2.837-3.075-9.143zm3.655 10.174l2.607-7.532c.486-1.216.648-2.188.648-3.052 0-.314-.021-.606-.057-.879A8.503 8.503 0 0120.5 12a8.47 8.47 0 01-3.673 6.189z"/>
    </svg>
  ),
  webflow: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
      <path d="M17.8 2H23l-7.94 20H9.82l2.74-7.89H6.2L2 2h5.76l2.38 6.81L14.42 2h3.38z"/>
    </svg>
  ),
  sanity: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
      <path d="M7.67 7.7c0 1.46 1.12 2.46 3.35 3.06l2.35.61C15.83 12 17.14 13.5 17.14 15.5c0 1.25-.44 2.3-1.29 3.11A7.43 7.43 0 0112 20.42a9.16 9.16 0 01-5.53-1.75l1.12-1.72a7.32 7.32 0 004.41 1.5c1.72 0 2.88-.83 2.88-2.05 0-1.08-.77-1.9-2.67-2.42l-2.25-.6C7.7 12.7 6.5 11.29 6.5 9.23c0-1.2.43-2.2 1.24-3A6.9 6.9 0 0112 4.5c2.02 0 3.75.68 5.17 1.75l-1.12 1.72A6.06 6.06 0 0012 6.45c-1.68 0-2.68.9-2.68 1.87l.35-.62z"/>
    </svg>
  ),
  tina: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
      <path d="M11.5 2.5L3 14h7l-2 7.5 13-12h-7.5L11.5 2.5z"/>
    </svg>
  ),
}

const CMS_OPTIONS: { id: CMSType; label: string; color: string; desc: string }[] = [
  { id: 'wordpress', label: 'WordPress', color: '#0073aa', desc: 'Connect via Application Password. We push to Pending Drafts — you always approve before anything goes live.' },
  { id: 'webflow', label: 'Webflow', color: '#4353ff', desc: 'Connect your Webflow CMS Collection. Content is staged as a draft inside your Webflow Designer.' },
  { id: 'sanity', label: 'Sanity.io', color: '#f03e2f', desc: 'Connect via your Sanity project token. New documents are created in Draft state in your Studio.' },
  { id: 'tina', label: 'TinaCMS', color: '#ec4815', desc: 'Connect your Tina Cloud project. Content is committed as a draft Markdown file to your Git repo.' },
]

const CMS_FIELDS: Record<CMSType, { key: string; label: string; placeholder: string; hint: string; secret?: boolean }[]> = {
  wordpress: [
    { key: 'url', label: 'Your WordPress Site URL', placeholder: 'https://yourdomain.com', hint: 'Your live WordPress website address.' },
    { key: 'username', label: 'Your WordPress Username', placeholder: 'admin', hint: 'The username you log in to WordPress with.' },
    { key: 'app_password', label: 'Application Password', placeholder: 'xxxx xxxx xxxx xxxx xxxx xxxx', hint: 'Generate this in WordPress → Users → Profile → Application Passwords. This is NOT your login password.', secret: true },
  ],
  webflow: [
    { key: 'api_key', label: 'Webflow API Token', placeholder: 'your-bearer-token', hint: 'Found in Webflow → Account Settings → API Access.', secret: true },
    { key: 'collection_id', label: 'Blog Collection ID', placeholder: 'abc123def456', hint: 'The ID of the Webflow CMS collection where posts live. Found in the Collection settings.' },
    { key: 'body_field', label: 'Body Field Slug', placeholder: 'post-body', hint: 'The internal slug of the rich text field in your collection (e.g. "post-body", "content").' },
  ],
  sanity: [
    { key: 'project_id', label: 'Project ID', placeholder: 'abc123xy', hint: 'Found in sanity.io/manage → your project → Settings.' },
    { key: 'dataset', label: 'Dataset Name', placeholder: 'production', hint: 'Usually "production". Check your sanity.io/manage project.' },
    { key: 'token', label: 'API Token (Editor role)', placeholder: 'sk...', hint: 'Create a token with Editor permissions in sanity.io/manage → API → Tokens. Do not use a Viewer token.', secret: true },
    { key: 'document_type', label: 'Document Type', placeholder: 'post', hint: 'The schema type name in your Sanity Studio (e.g. "post", "article", "blogPost").' },
  ],
  tina: [
    { key: 'client_id', label: 'Tina Client ID', placeholder: 'your-client-id', hint: 'Found in app.tina.io → your project → Overview.' },
    { key: 'token', label: 'Content API Token', placeholder: 'your-token', hint: 'Generate in app.tina.io → your project → Tokens. Requires Read/Write access.', secret: true },
    { key: 'collection', label: 'Collection Name', placeholder: 'post', hint: 'The name of your Tina collection as defined in tina/config.ts.' },
    { key: 'branch', label: 'Target Git Branch', placeholder: 'main', hint: 'The branch Strata will commit new draft files to (e.g. "main", "content-staging").' },
  ],
}

function SecretInput({ field, value, onChange }: { field: { key: string; label: string; placeholder: string; hint: string; secret?: boolean }, value: string, onChange: (v: string) => void }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className={styles.secretWrapper}>
      <input
        className={`input ${styles.secretInput}`}
        type={visible ? 'text' : 'password'}
        placeholder={field.placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        autoComplete="new-password"
      />
      <button type="button" className={styles.visibilityToggle} onClick={() => setVisible(v => !v)} tabIndex={-1}>
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  )
}

function ConnectPageContent() {
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'tenants' | 'onboard'>('tenants')
  const [businessName, setBusinessName] = useState('')
  const [siteUrl, setSiteUrl] = useState('')
  const [projectId, setProjectId] = useState<string | null>(null)
  const [location, setLocation] = useState('')
  const [selectedCMS, setSelectedCMS] = useState<CMSType>('wordpress')
  const [cmsFields, setCmsFields] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<{ status: string; message: string } | null>(null)
  const [updatingTenant, setUpdatingTenant] = useState<string | null>(null)
  const [updateCMS, setUpdateCMS] = useState<CMSType>('wordpress')
  const [updateFields, setUpdateFields] = useState<Record<string, string>>({})
  
  // Progress Stream State
  const [streamData, setStreamData] = useState<{ status: string; layers_hit: any; triplets: number; msg: string } | null>(null)
  const [eventSource, setEventSource] = useState<EventSource | null>(null)
  
  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    fetchTenants()
    fetchLatestProject()
    
    // Check for GSC OAuth redirects
    if (searchParams.has('gsc_success')) {
      toast.success('Intelligence Link Established. Search Console Connected.', {
        style: { background: '#111', color: '#fff', border: '1px solid rgba(212,255,0,0.5)' },
        iconTheme: { primary: '#d4ff00', secondary: '#000' }
      })
      router.replace('/dashboard/connect')
    } else if (searchParams.has('gsc_error')) {
      toast.error('Search Console connection failed or was denied.', {
        style: { background: '#111', color: '#fff', border: '1px solid #ff4444' }
      })
      router.replace('/dashboard/connect')
    }
  }, [searchParams, router])

  async function fetchTenants() {
    try {
      const res = await fetch(`${ENGINE_URL}/api/tenants`)
      setTenants((await res.json()).tenants || [])
    } catch { setTenants([]) } finally { setLoading(false) }
  }

  async function fetchLatestProject() {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    
    if (data) {
      setProjectId(data.id)
      setBusinessName(data.name || '')
      setSiteUrl(data.site_url || data.name || '')
      setLocation(data.target_location || '')
      if (data.cms_type) setSelectedCMS(data.cms_type as CMSType)
    }
  }

  async function handleOnboard(e: React.FormEvent) {
    e.preventDefault(); setSubmitting(true); setResult(null); setStreamData({ status: 'starting', layers_hit: {}, triplets: 0, msg: 'Initializing research engine...' });
    
    // Start polling for tenant_id so we can connect to the stream
    let foundTenantId: string | null = null;
    const pollInterval = setInterval(async () => {
      if (foundTenantId) return;
      try {
        const res = await fetch(`${ENGINE_URL}/api/tenants`);
        const data = await res.json();
        const tenant = data.tenants?.find((t: any) => t.site_url === siteUrl && (t.status === 'researching' || t.status === 'ready'));
        if (tenant) {
          foundTenantId = tenant.id;
          clearInterval(pollInterval);
          
          // Connect to SSE stream
          const es = new EventSource(`${ENGINE_URL}/api/tenants/${tenant.id}/research/stream`);
          setEventSource(es);
          
          es.onmessage = (event) => {
            try {
              const parsed = JSON.parse(event.data);
              setStreamData({
                status: parsed.status,
                layers_hit: parsed.layers_hit || {},
                triplets: parsed.triplets_inserted || 0,
                msg: parsed.message || 'Gathering market intelligence...'
              });
              if (parsed.status === 'complete' || parsed.status === 'failed') {
                es.close();
              }
            } catch (e) {}
          };
          
          es.onerror = () => {
            es.close();
          };
        }
      } catch (err) {}
    }, 1000);

    try {
      const res = await fetch(`${ENGINE_URL}/api/tenants/onboard`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project_id: projectId, business_name: businessName, site_url: siteUrl, target_location: location, cms_type: selectedCMS, cms_credentials: cmsFields, provider: 'groq' }),
      })
      const data = await res.json(); setResult(data)
      if (data.status === 'ready') { 
        setBusinessName(''); setSiteUrl(''); setLocation(''); setCmsFields({}); fetchTenants(); 
        setTimeout(() => { setActiveTab('tenants'); setStreamData(null); }, 2000);
      }
    } catch (err: any) { setResult({ status: 'error', message: err.message }) }
    finally { 
      setSubmitting(false);
      clearInterval(pollInterval);
      if (eventSource) {
        eventSource.close();
        setEventSource(null);
      }
    }
  }

  async function handleUpdateCMS(tenantId: string) {
    const res = await fetch(`${ENGINE_URL}/api/tenants/${tenantId}/cms`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tenant_id: tenantId, cms_type: updateCMS, cms_credentials: updateFields }),
    })
    if ((await res.json()).status === 'success') { setUpdatingTenant(null); fetchTenants() }
  }

  async function handleConnectGSC(tenantId: string) {
    try {
      const res = await fetch(`${ENGINE_URL}/api/tenants/${tenantId}/gsc/auth`)
      const data = await res.json()
      if (data.auth_url) window.location.href = data.auth_url
    } catch (err) {
      console.error(err)
    }
  }

  async function handleTriggerHeal(tenantId: string) {
    setSubmitting(true)
    try {
      const res = await fetch(`${ENGINE_URL}/api/tenants/${tenantId}/heal`, { method: 'POST' })
      const data = await res.json()
      alert(data.message || 'Self-healing triggered.')
    } catch (err) {
      console.error(err)
      alert('Failed to trigger healing loop.')
    } finally {
      setSubmitting(false)
    }
  }

  const cmsColor: Record<CMSType, string> = { wordpress: '#0073aa', webflow: '#4353ff', sanity: '#f03e2f', tina: '#ec4815' }

  return (
    <div className={styles.page}>
      <Toaster position="top-right" />
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Connect Your Website</h1>
          <p className={styles.subtitle}>Tell Strata about your business. We will crawl your site, learn your voice, and start deploying authority content — directly to your CMS as drafts for your review.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setActiveTab(activeTab === 'onboard' ? 'tenants' : 'onboard')}>
          {activeTab === 'onboard' ? '← Back to My Sites' : '+ Connect a New Site'}
        </button>
      </div>

      {/* How it works */}
      <div className={styles.protocolSteps}>
        {[
          { num: '01', label: 'We learn your business', desc: 'Strata crawls your site and builds a private knowledge graph of your services, location, and differentiators.' },
          { num: '02', label: 'We write. You approve.', desc: 'Authority articles are sent to your CMS as drafts. Nothing publishes without your explicit approval.' },
          { num: '03', label: 'We self-optimize', desc: 'Connect Google Search Console and Strata autonomously rewrites underperforming meta descriptions.' },
        ].map((step, i) => (
          <div key={i} className={styles.protocolStep}>
            <div className={styles.stepNum}>{step.num}</div>
            <div className={styles.stepLabel}>{step.label}</div>
            <div className={styles.stepDesc}>{step.desc}</div>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'tenants' ? (
          <motion.div key="tenants" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {loading ? (
              <div className={styles.emptyState}>Loading your connected sites...</div>
            ) : tenants.length === 0 ? (
              <div className={styles.emptyState}>
                <ShieldCheck size={40} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                <p>We're ready to initialize <strong>{siteUrl || 'your site'}</strong>. Just provide your deployment keys to begin.</p>
                <button className="btn btn-primary" onClick={() => setActiveTab('onboard')}>Connect Keys</button>
              </div>
            ) : (
              <div className={styles.tenantGrid}>
                {tenants.map(t => (
                  <div key={t.id} className={styles.tenantCard}>
                    <div className={styles.tenantHeader}>
                      <div>
                        <div className={styles.tenantName}>{t.business_name}</div>
                        <div className={styles.tenantUrl}>{t.site_url}</div>
                      </div>
                      <div className={styles.cmsBadge} style={{ background: cmsColor[t.cms_type as CMSType] || '#333' }}>
                        {CMS_LOGOS[t.cms_type as CMSType]}
                        <span>{t.cms_type}</span>
                      </div>
                    </div>
                    <div className={styles.tenantMeta}>
                      <span className={styles.metaItem}>📍 {t.target_location}</span>
                      <span className={`${styles.metaItem} ${t.status === 'ready' ? styles.metaGreen : styles.metaGray}`} style={t.status === 'extracting' ? {color: '#f0e68c'} : t.status === 'failed' ? {color: '#ff4444'} : {}}>
                        {t.status === 'extracting' ? '🔄 Building Knowledge Graph...' : t.status === 'failed' ? '❌ Extraction Failed' : '✓ Knowledge Graph Armed'}
                      </span>
                      <span className={`${styles.metaItem} ${t.gsc_connected ? styles.metaGreen : styles.metaGray}`}>
                        {t.gsc_connected ? '✓ Search Console Connected' : '○ Search Console Not Connected'}
                      </span>
                    </div>
                    <div className={styles.tenantActions}>
                      <button className="btn btn-ghost btn-sm" onClick={() => { setUpdatingTenant(updatingTenant === t.id ? null : t.id); setUpdateCMS(t.cms_type as CMSType); setUpdateFields({}) }}>
                        <Lock size={14} /> {updatingTenant === t.id ? 'Cancel' : 'Update CMS Credentials'}
                      </button>
                      
                      {!t.gsc_connected ? (
                        <button className="btn btn-outline btn-sm" style={{borderColor: 'var(--green)', color: 'var(--green)'}} onClick={() => handleConnectGSC(t.id)}>
                           Connect Search Console
                        </button>
                      ) : (
                        <button className="btn btn-primary btn-sm" onClick={() => handleTriggerHeal(t.id)} disabled={submitting}>
                           Trigger Self-Healing Loop
                        </button>
                      )}
                    </div>
                    {updatingTenant === t.id && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className={styles.updatePanel}>
                        <div className={styles.securityBanner}>
                          <ShieldCheck size={16} /> Your credentials are encrypted at rest and never exposed in our interface or logs.
                        </div>
                        <div className={styles.fieldGroup}>
                          <label className={styles.fieldLabel}>CMS Platform</label>
                          <select className="input" value={updateCMS} onChange={e => { setUpdateCMS(e.target.value as CMSType); setUpdateFields({}) }}>
                            {CMS_OPTIONS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                          </select>
                        </div>
                        {CMS_FIELDS[updateCMS].map(f => (
                          <div key={f.key} className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>{f.key === 'app_password' || f.key === 'token' || f.key === 'api_key' ? <><Lock size={12} style={{ color: 'var(--accent)' }} /> {f.label}</> : f.label}</label>
                            {f.secret
                              ? <SecretInput field={f} value={updateFields[f.key] || ''} onChange={v => setUpdateFields({ ...updateFields, [f.key]: v })} />
                              : <input className="input" type="text" placeholder={f.placeholder} value={updateFields[f.key] || ''} onChange={e => setUpdateFields({ ...updateFields, [f.key]: e.target.value })} />}
                            <span className={styles.fieldHint}>{f.hint}</span>
                          </div>
                        ))}
                        <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={() => handleUpdateCMS(t.id)}>Save Credentials Securely</button>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="onboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <form onSubmit={handleOnboard} className={styles.onboardForm}>

              {/* Step 1 */}
              <div className={styles.formSection}>
                <h2 className={styles.formSectionTitle}><span className={styles.stepPill}>01</span> Tell us about your business</h2>
                <p className={styles.formSectionDesc}>
                  We will crawl your website to understand your services, market, and unique position. This builds the private knowledge graph that powers all future content — no templates, no guesswork.
                </p>
                <div className={styles.formGrid}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Your Business Name *</label>
                    <input className="input" required value={businessName} onChange={e => setBusinessName(e.target.value)} placeholder="e.g. Sovereign Freights Ltd" />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Your Primary Market / Location *</label>
                    <input className="input" required value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Lagos, Nigeria" />
                  </div>
                  <div className={styles.fieldGroup} style={{ gridColumn: '1 / -1' }}>
                    <label className={styles.fieldLabel}>Your Website URL *</label>
                    <input className="input" required type="url" value={siteUrl} onChange={e => setSiteUrl(e.target.value)} placeholder="https://yoursite.com" />
                    <span className={styles.fieldHint}>We will read your site structure — we do not modify or access anything without your permission.</span>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className={styles.formSection}>
                <h2 className={styles.formSectionTitle}><span className={styles.stepPill}>02</span> Where should we deliver your content?</h2>
                <p className={styles.formSectionDesc}>
                  Select your CMS. Every article we create will arrive there as a <strong>draft</strong> — waiting for your review. Nothing goes live without your approval.
                </p>
                <div className={styles.cmsGrid}>
                  {CMS_OPTIONS.map(cms => (
                    <div key={cms.id} className={`${styles.cmsOption} ${selectedCMS === cms.id ? styles.cmsOptionSelected : ''}`} onClick={() => { setSelectedCMS(cms.id); setCmsFields({}) }}>
                      <div className={styles.cmsLogo} style={{ background: cms.color }}>{CMS_LOGOS[cms.id]}</div>
                      <div className={styles.cmsLabel}>{cms.label}</div>
                      <div className={styles.cmsDesc}>{cms.desc}</div>
                      {selectedCMS === cms.id && <CheckCircle2 size={16} className={styles.cmsCheck} />}
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div key={selectedCMS} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={styles.credentialFields}>
                    <div className={styles.securityBanner}>
                      <ShieldCheck size={16} />
                      <div>
                        <strong>Your credentials are encrypted.</strong> We use read-limited API tokens — the same security model used by Zapier and Notion integrations. We never store your main login password and we only write to your CMS, never read personal data.
                      </div>
                    </div>
                    <div className={styles.formGrid}>
                      {CMS_FIELDS[selectedCMS].map(f => (
                        <div key={f.key} className={styles.fieldGroup}>
                          <label className={styles.fieldLabel}>
                            {f.secret ? <><Lock size={12} style={{ color: 'var(--accent)', marginRight: 4 }} />{f.label}</> : f.label}
                          </label>
                          {f.secret
                            ? <SecretInput field={f} value={cmsFields[f.key] || ''} onChange={v => setCmsFields({ ...cmsFields, [f.key]: v })} />
                            : <input className="input" type="text" placeholder={f.placeholder} value={cmsFields[f.key] || ''} onChange={e => setCmsFields({ ...cmsFields, [f.key]: e.target.value })} />}
                          <span className={styles.fieldHint}>{f.hint}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Step 3 Notice */}
              <div className={styles.gscNotice}>
                <div className={styles.gscNoticeIcon}>03</div>
                <div>
                  <div className={styles.gscNoticeTitle}>Search Console: Coming After Setup</div>
                  <div className={styles.gscNoticeDesc}>
                    Once your site is connected, you can link Google Search Console from your site dashboard. This activates the Self-Healing loop — Strata will automatically improve articles that are ranking but not getting clicked.
                  </div>
                </div>
              </div>

              {result && (
                <div className={result.status === 'ready' ? styles.successBanner : styles.errorBanner}>
                  {result.status === 'ready' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                  {result.message}
                </div>
              )}

              {submitting && streamData && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className={styles.streamContainer}>
                  <div className={styles.streamHeader}>
                    <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)' }}>
                      Autonomous Research in Progress...
                    </span>
                  </div>
                  
                  <div className={styles.streamProgress}>
                    <div className={styles.streamLayer}>
                      <span>1. Site Crawl & Extraction</span>
                      {streamData.layers_hit?.site_crawl ? <CheckCircle2 size={14} color="var(--green)" /> : <span className={styles.pendingDot} />}
                    </div>
                    <div className={styles.streamLayer}>
                      <span>2. Market Perception (Google/DDG)</span>
                      {streamData.layers_hit?.search_expansion ? <CheckCircle2 size={14} color="var(--green)" /> : <span className={styles.pendingDot} />}
                    </div>
                    <div className={styles.streamLayer}>
                      <span>3. Registry Data (OpenCorporates)</span>
                      {streamData.layers_hit?.registry ? <CheckCircle2 size={14} color="var(--green)" /> : <span className={styles.pendingDot} />}
                    </div>
                    <div className={styles.streamLayer}>
                      <span>4. Founder Voice (Twitter/X)</span>
                      {streamData.layers_hit?.founder_voice ? <CheckCircle2 size={14} color="var(--green)" /> : <span className={styles.pendingDot} />}
                    </div>
                  </div>
                  
                  <div className={styles.streamStats}>
                    <div>Knowledge Graph Entities Extracted: <strong>{streamData.triplets}</strong></div>
                    <div style={{ color: 'var(--text-muted)' }}>{streamData.status === 'complete' ? 'Synthesis Complete.' : streamData.msg}</div>
                  </div>
                </motion.div>
              )}

              <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                {submitting ? 'Connecting and Researching...' : 'Connect My Site'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ConnectPage() {
  return (
    <Suspense fallback={
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px', background: '#050505', color: '#fff' }}>
        <span className="spinner" />
      </div>
    }>
      <ConnectPageContent />
    </Suspense>
  )
}
