'use client'
import React from 'react'
import styles from '../admin.module.css'

export default function VaultStatus({ vault }: { vault: any }) {
  if (!vault) return null

  const keys = [
    { label: 'Supabase URL', active: vault.supabase },
    { label: 'Paystack Secret', active: vault.paystack },
    { label: 'OpenAI API Key', active: vault.openai },
    { label: 'Anthropic API Key', active: vault.anthropic },
    { label: 'Cloudflare API Key', active: vault.cloudflare },
  ]

  return (
    <div className={styles.card}>
      <table className={styles.table} style={{ margin: 0 }}>
        <tbody>
          {keys.map((k) => (
            <tr key={k.label}>
              <td style={{ width: 40 }}>
                <div className={styles.liveDot} style={{ background: k.active ? 'var(--accent)' : 'var(--danger)', boxShadow: 'none', animation: 'none' }} />
              </td>
              <td style={{ fontWeight: 500 }}>{k.label}</td>
              <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {k.active ? '•••• •••• ••••' : 'MISSING'}
              </td>
              <td style={{ width: 100, textAlign: 'right' }}>
                <button className="btn btn-ghost btn-sm" disabled={!k.active}>Test</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
