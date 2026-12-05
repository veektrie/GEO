import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Strata | GTM Engineering, Outbound & Answer Engine Optimization',
  description:
    'Go-To-Market Engineered from First Principles. Strata builds signal-driven revenue architectures. I wire your positioning, CRM data waterfalls, automated outbound, and Answer Engine Optimization (AEO) into a single, high-leverage machine your team runs.',
  openGraph: {
    title: 'Strata | GTM Engineering, Outbound & Answer Engine Optimization',
    description:
      'Go-To-Market Engineered from First Principles. Strata builds signal-driven revenue architectures. I wire your positioning, CRM data waterfalls, automated outbound, and Answer Engine Optimization (AEO) into a single, high-leverage machine your team runs.',
  },
  twitter: {
    title: 'Strata | GTM Engineering, Outbound & Answer Engine Optimization',
    description:
      'Go-To-Market Engineered from First Principles. Strata builds signal-driven revenue architectures. I wire your positioning, CRM data waterfalls, automated outbound, and Answer Engine Optimization (AEO) into a single, high-leverage machine your team runs.',
  },
}

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
