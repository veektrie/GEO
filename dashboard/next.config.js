/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/services/launch-studio/web-presence',
        destination: '/pricing',
        statusCode: 301,
      },
      {
        source: '/proof',
        destination: '/teardowns',
        statusCode: 301,
      },
      {
        source: '/proof/case-studies',
        destination: '/teardowns',
        statusCode: 301,
      },
      {
        source: '/proof/case-studies/:slug*',
        destination: '/teardowns',
        statusCode: 301,
      },
      {
        source: '/services/gtm-engineering/case-studies/:slug*',
        destination: '/teardowns',
        statusCode: 301,
      },
    ]
  },
}

module.exports = nextConfig
