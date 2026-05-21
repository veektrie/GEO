import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Protect /admin routes
  if (pathname.startsWith('/admin')) {
    // Check if any cookie starts with 'sb-' and contains '-auth-token'
    // This catches Supabase chunked auth cookies like 'sb-xxx-auth-token'
    const hasAuthCookie = req.cookies.getAll().some(cookie => 
      cookie.name.startsWith('sb-') && cookie.name.includes('-auth-token')
    )

    if (!hasAuthCookie) {
      // Redirect to login with bypass parameter if no auth token is found
      const url = req.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('bypass', 'true')
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
}
