import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'GEO Engine — Authority Content Machine',
  description: 'Autonomous AI content engine that builds local search authority, kills competitors, and self-heals your link graph.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
