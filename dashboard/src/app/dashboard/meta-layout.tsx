import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Command Center | System Telemetry',
  description:
    'Live operational telemetry for active authority graphs. Monitor graph saturation, pillar depth, and autonomous deployment queues in real-time.',
  openGraph: {
    title: 'Command Center | System Telemetry',
    description:
      'Live operational telemetry. Monitor graph saturation, pillar depth, and autonomous deployment queues.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Strata Command Center' }],
  },
  twitter: {
    title: 'Command Center | System Telemetry',
    description: 'Live telemetry for your active Strata authority graph.',
  },
  robots: { index: false, follow: false },
}

export default function DashboardMetaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
