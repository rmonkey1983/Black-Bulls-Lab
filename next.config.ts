import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
  async redirects() {
    return [
      // Dominio canonico: blackbullslab.it. Le pagine su .com (e www) vanno al .it con lo stesso path.
      // /api/* è escluso: webhook (es. Stripe) e client configurati sul .com non seguono i redirect.
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: '(?:www\\.)?blackbullslab\\.com' }],
        destination: 'https://blackbullslab.it/:path',
        permanent: true,
      },
      { source: '/esperimenti', destination: '/format', permanent: true },
      { source: '/esperimenti/:path*', destination: '/format/:path*', permanent: true },
      { source: '/events', destination: '/calendario', permanent: true },
      { source: '/events/:path*', destination: '/calendario/:path*', permanent: true },
      { source: '/artisti', destination: '/talents', permanent: true },
      { source: '/artisti/:path*', destination: '/talents/:path*', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), microphone=(), geolocation=()'
          }
        ],
      },
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'gsap'],
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
