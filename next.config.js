/** @type {import('next').NextConfig} */

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://*.supabase.co https://api.stripe.com https://silvester-api.vercel.app https://api.tradesilvester.com https://*.google-analytics.com https://*.analytics.google.com https://select-admin-teal.vercel.app https://www.googleapis.com",
      "frame-src 'self' https://js.stripe.com https://sgi-analytics.vercel.app https://thegoldwindow.ai https://www.youtube.com",
    ].join('; ')
  }
];

const nextConfig = {
  // Next 15 runs src/instrumentation.ts (Node.js CVE-2026-111497 fetch guard) without a flag.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        // Only cache the static JS file; config.js is served by the API route
        source: '/js/youtube-feed.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=3600' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Consolidated: what-is-junk-silver never had content; junk-silver-premiums-explained covers the topic
      {
        source: '/blog/what-is-junk-silver',
        destination: '/blog/junk-silver-premiums-explained',
        permanent: true,
      },
      // Consolidated 2026-12 (monthly content audit): older near-duplicate posts 301 to the newer post in each pair
      { source: '/blog/storing-gold-silver-safely', destination: '/blog/where-to-store-gold-home-bank-depository', permanent: true },
      { source: '/blog/gold-silver-ratio-explained', destination: '/blog/gold-silver-ratio-buyers-guide', permanent: true },
      { source: '/blog/start-buying-precious-metals-500', destination: '/blog/how-to-start-buying-gold-silver-2026', permanent: true },
      { source: '/blog/cash-for-gold-ripoff', destination: '/blog/what-do-cash-for-gold-shops-actually-pay', permanent: true },
      // Consolidated 2026-10 (monthly content audit): near-duplicate posts 301 to the newest in each cluster
      {
        source: '/blog/gold-ira-scams',
        destination: '/blog/gold-ira-scams-red-flags-federal',
        permanent: true,
      },
      {
        source: '/blog/spot-price-vs-what-you-pay',
        destination: '/blog/how-much-over-spot-should-i-pay-for-gold-2026',
        permanent: true,
      },
      {
        source: '/blog/spot-price-vs-what-you-actually-pay',
        destination: '/blog/how-much-over-spot-should-i-pay-for-gold-2026',
        permanent: true,
      },
      {
        source: '/blog/what-should-i-truly-pay-for-gold-and-silver',
        destination: '/blog/how-much-over-spot-should-i-pay-for-gold-2026',
        permanent: true,
      },
      {
        source: '/blog/central-bank-gold-buying-reshaping-the-market',
        destination: '/blog/central-bank-gold-buying',
        permanent: true,
      },
      {
        source: '/blog/silver-industrial-demand-2026',
        destination: '/blog/silver-industrial-demand',
        permanent: true,
      },
      // silvergoldinsights.com: www → non-www canonical redirect
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www\\.silvergoldinsights\\.com' }],
        destination: 'https://silvergoldinsights.com/:path*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // silvergoldinsights.com — serve static files from public/preview/sgi/
        {
          source: '/',
          destination: '/preview/sgi/index.html',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/education',
          destination: '/preview/sgi/education/index.html',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/education/',
          destination: '/preview/sgi/education/index.html',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/research',
          destination: '/preview/sgi/research/index.html',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/research/',
          destination: '/preview/sgi/research/index.html',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          // config.js served from API route so the key comes from env, not a static file
          source: '/js/config.js',
          destination: '/api/sgi-config',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/js/:path*',
          destination: '/preview/sgi/js/:path*',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/sitemap.xml',
          destination: '/preview/sgi/sitemap.xml',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        {
          source: '/robots.txt',
          destination: '/preview/sgi/robots.txt',
          has: [{ type: 'host', value: '(www\\.)?silvergoldinsights\\.com' }],
        },
        // tradesilvester.com — serve static files from public/tradesilvester/
        {
          source: '/',
          destination: '/tradesilvester/index.html',
          has: [{ type: 'host', value: '(www\\.)?tradesilvester\\.com' }],
        },
        {
          source: '/app.html',
          destination: '/tradesilvester/app.html',
          has: [{ type: 'host', value: '(www\\.)?tradesilvester\\.com' }],
        },
        {
          source: '/favicon.svg',
          destination: '/tradesilvester/favicon.svg',
          has: [{ type: 'host', value: '(www\\.)?tradesilvester\\.com' }],
        },
        {
          source: '/icons.svg',
          destination: '/tradesilvester/icons.svg',
          has: [{ type: 'host', value: '(www\\.)?tradesilvester\\.com' }],
        },
        {
          source: '/assets/:path*',
          destination: '/tradesilvester/assets/:path*',
          has: [{ type: 'host', value: '(www\\.)?tradesilvester\\.com' }],
        },
        {
          source: '/:path(silvester-logo-.*\\.png)',
          destination: '/tradesilvester/:path',
          has: [{ type: 'host', value: '(www\\.)?tradesilvester\\.com' }],
        },
      ],
      afterFiles: [
        // Path-based rewrites for goldsilverselect.com subpages
        {
          source: '/tradesilvester',
          destination: '/tradesilvester/index.html',
        },
        {
          source: '/silvester',
          destination: '/silvester/index.html',
        },
        {
          source: '/tory',
          destination: '/tory/index.html',
        },
      ],
    };
  },
};

module.exports = nextConfig;
