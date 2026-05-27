import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Onboarding | Strata Engine',
  description: 'Initialize your enterprise presence on the Strata autonomous authority engine.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
