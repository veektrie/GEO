'use client'
import { useState, useEffect } from 'react'
import { useDashboard } from '../DashboardContext'
import styles from '../dashboard.module.css'

export default function SettingsPage() {
  const { addLog } = useDashboard()
  const [config, setConfig] = useState({
    edgePersonalization: false,
    blockchainNotary: false,
    autoRefresh: '60'
  })

  useEffect(() => {
    const saved = localStorage.getItem('strata_config')
    if (saved) setConfig(JSON.parse(saved))
  }, [])

  function updateConfig(key: keyof typeof config, val: any) {
    const next = { ...config, [key]: val }
    setConfig(next)
    localStorage.setItem('strata_config', JSON.stringify(next))
    addLog(`System config updated: ${key} = ${val}`, 'info')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 800 }}>
      {/* SYSTEM CONFIG */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>[ SYSTEM CONFIG ]</div>
        </div>
        <div className={styles.panelBody} style={{ padding: '0 24px' }}>
          
          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Edge Personalization</div>
              <div className={styles.configDesc}>Dynamic text rendering based on user's city.</div>
            </div>
            <div className={styles.clinicalSwitch}>
              <button className={config.edgePersonalization ? styles.active : ''} onClick={() => updateConfig('edgePersonalization', true)}>ON</button>
              <button className={!config.edgePersonalization ? styles.active : ''} onClick={() => updateConfig('edgePersonalization', false)}>OFF</button>
            </div>
          </div>

          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Blockchain Notary</div>
              <div className={styles.configDesc}>Stamp asset hashes to the chain on deployment.</div>
            </div>
            <div className={styles.clinicalSwitch}>
              <button className={config.blockchainNotary ? styles.active : ''} onClick={() => updateConfig('blockchainNotary', true)}>ON</button>
              <button className={!config.blockchainNotary ? styles.active : ''} onClick={() => updateConfig('blockchainNotary', false)}>OFF</button>
            </div>
          </div>

          <div className={styles.configRow}>
            <div>
              <div className={styles.configLabel}>Auto-Refresh Cycle</div>
              <div className={styles.configDesc}>Self-healing frequency for deployed content.</div>
            </div>
            <div className={styles.clinicalSwitch}>
              <button className={config.autoRefresh === '30' ? styles.active : ''} onClick={() => updateConfig('autoRefresh', '30')}>30</button>
              <button className={config.autoRefresh === '60' ? styles.active : ''} onClick={() => updateConfig('autoRefresh', '60')}>60</button>
              <button className={config.autoRefresh === '90' ? styles.active : ''} onClick={() => updateConfig('autoRefresh', '90')}>90</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
