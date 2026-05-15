'use client'
import React, { useState, useEffect } from 'react'
import styles from '../admin.module.css'
import GscTokenPanel from './GscTokenPanel'
import DeploymentLogStream from './DeploymentLogStream'
import BlockchainLog from './BlockchainLog'
import WorkerHealth from './WorkerHealth'
import VaultStatus from './VaultStatus'
import AlertRules from './AlertRules'

export default function InfrastructurePage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/infrastructure')
      .then(res => res.json())
      .then(d => {
        setData(d)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load infrastructure data', err)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <div className={styles.sectionHeader} style={{ marginBottom: 32 }}>
        <div>
          <div className={styles.sectionTitle}>Infrastructure & Security</div>
          <div className={styles.sectionSub}>THE BUNKER · EXTERNAL INTEGRATION TELEMETRY</div>
        </div>
        <button className="btn btn-ghost" onClick={() => window.location.reload()}>Refresh Telemetry</button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          <span className="spinner dark" /> CONNECTING TO TELEMETRY STREAM...
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          
          {/* Row 1: GSC Tokens & Worker Health */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16, color: 'var(--text-muted)' }}>GSC OAUTH TOKENS</div>
              <GscTokenPanel tokens={data?.gscTokens} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16, color: 'var(--text-muted)' }}>CELERY WORKER NODES</div>
              <WorkerHealth workers={data?.workers} />
            </div>
          </div>

          {/* Row 2: Deployment Stream & Vault Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16, color: 'var(--text-muted)' }}>DEPLOYMENT PIPELINE</div>
              <DeploymentLogStream logs={data?.deployments} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16, color: 'var(--text-muted)' }}>API KEY VAULT</div>
              <VaultStatus vault={data?.vault} />
            </div>
          </div>

          {/* Row 3: Blockchain Anchors */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16, color: 'var(--text-muted)' }}>BLOCKCHAIN ANCHORS (CONTENT INTEGRITY)</div>
            <BlockchainLog anchors={data?.anchors} />
          </div>

          {/* Row 4: Alert Rules */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16, color: 'var(--text-muted)' }}>NETWORK ALERT RULES</div>
            <AlertRules />
          </div>

        </div>
      )}
    </div>
  )
}
