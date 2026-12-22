/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s.trackingmore.com",
      },
      {
        protocol: "https",
        hostname: "dhgatetracking.org",
      },
    ],
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 80, 90, 100],
  },

  async redirects() {
    const blogSlugs = [
      "dhlink-tracking",
      "dhgate-invalid-tracking-number",
      "dhgate-last-mile-tracking-number",
      "dhgate-stuck-in-customs",
      "where-to-find-dhgate-tracking-number",
      "dhgate-dispute-when-tracking-stuck",
      "dhgate-yanwen-yunexpress-tracking",
      "how-long-does-dhgate-take",
      "dhgate-tracking-statuses-explained",
      "dhgate-delivered-but-not-received",
      "dhgate-tracking-shows-no-updates-yet",
      "how-to-track-your-dhgate-order-in-2026",
      "dhgate-shipping-methods-guide",
    ];

    const rootToBlog = blogSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: `/blog/${slug}`,
      permanent: true,
    }));

    return [
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/category/blog", destination: "/blog", permanent: true },
      ...rootToBlog,
      // Legacy AliExpress / JCEX / removed post URLs
      {
        source: "/aliexpress-tracking-shows-no-updates-yet",
        destination: "/blog/dhgate-tracking-shows-no-updates-yet",
        permanent: true,
      },
      {
        source: "/aliexpress-tracking-not-updating",
        destination: "/blog/dhgate-tracking-shows-no-updates-yet",
        permanent: true,
      },
      {
        source: "/dhgate-tracking-not-updating",
        destination: "/blog/dhgate-tracking-shows-no-updates-yet",
        permanent: true,
      },
      {
        source: "/how-to-track-your-aliexpress-order-in-2026",
        destination: "/blog/how-to-track-your-dhgate-order-in-2026",
        permanent: true,
      },
      {
        source: "/how-to-track-your-aliexpress-order-with-aliexpresstracking-2025-guide",
        destination: "/blog/how-to-track-your-dhgate-order-in-2026",
        permanent: true,
      },
      {
        source: "/how-to-track-your-dhgate-shipment-guide",
        destination: "/blog/how-to-track-your-dhgate-order-in-2026",
        permanent: true,
      },
      {
        source: "/aliexpress-shipping-methods-guide",
        destination: "/blog/dhgate-shipping-methods-guide",
        permanent: true,
      },
      {
        source: "/how-long-does-jcex-take",
        destination: "/blog/how-long-does-dhgate-take",
        permanent: true,
      },
      {
        source: "/jcex-tracking-statuses-explained",
        destination: "/blog/dhgate-tracking-statuses-explained",
        permanent: true,
      },
      {
        source: "/fake-jcex-tracking-scam",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/fake-dhgate-tracking-scam",
        destination: "/blog/dhgate-invalid-tracking-number",
        permanent: true,
      },
      {
        source: "/jcex-delivered-but-not-received",
        destination: "/blog/dhgate-delivered-but-not-received",
        permanent: true,
      },
      {
        source: "/jcex-tracking-shows-no-updates-yet",
        destination: "/blog/dhgate-tracking-shows-no-updates-yet",
        permanent: true,
      },
      {
        source: "/jcex-tracking-not-updating",
        destination: "/blog/dhgate-tracking-shows-no-updates-yet",
        permanent: true,
      },
      {
        source: "/how-to-track-your-jcex-order-in-2026",
        destination: "/blog/how-to-track-your-dhgate-order-in-2026",
        permanent: true,
      },
      {
        source: "/how-to-track-your-jcex-shipment-guide",
        destination: "/blog/how-to-track-your-dhgate-order-in-2026",
        permanent: true,
      },
      {
        source: "/jcex-shipping-methods-guide",
        destination: "/blog/dhgate-shipping-methods-guide",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      // WordPress Yoast-style sitemap alias
      { source: "/sitemap_index.xml", destination: "/sitemap-index.xml" },
      { source: "/post-sitemap.xml", destination: "/index.xml" },
      { source: "/page-sitemap.xml", destination: "/index.xml" },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://www.googletagservices.com https://adservice.google.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://api.17track.net https://api.trackingmore.com https://dhgatetracking.org",
              "frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self' mailto:",
            ].join("; "),
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*.webp",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, must-revalidate" }],
      },
    ];
  },

  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
};

module.exports = nextConfig;
