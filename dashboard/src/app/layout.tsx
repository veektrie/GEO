import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Strata — Autonomous Content Authority Engine',
  description: 'Strata is an autonomous AI content engine that builds search authority, captures AI engine citations, and deploys self-healing content infrastructure for high-growth businesses.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

