import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Client Access | Strata',
  description: 'Sign in to your agreed Strata client workspace.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
