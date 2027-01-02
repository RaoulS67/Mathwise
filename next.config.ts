import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  serverExternalPackages: ["jose"],
  // Cache Components require the Node.js runtime. Cloudflare Workers hang on
  // this flag with the current OpenNext adapter, so keep both off for Workers.
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    remotePatterns: [
      new URL(
        "https://fkvitvidbnlqwxpwdnxu.supabase.co/storage/v1/object/public/Public/**",
      ),
    ],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/pricing.html", destination: "/pricing", permanent: true },
      { source: "/enrol.html", destination: "/enrol", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/thanks.html", destination: "/thanks", permanent: true },
      {
        source: "/setup-payment.html",
        destination: "/setup-payment",
        permanent: true,
      },
      {
        source: "/payment-saved.html",
        destination: "/payment-saved",
        permanent: true,
      },
      { source: "/admin", destination: "/tutors", permanent: true },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
