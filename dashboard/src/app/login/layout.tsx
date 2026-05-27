import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign In | Strata Engine',
  description: 'Sign in to your Strata Engine dashboard.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
