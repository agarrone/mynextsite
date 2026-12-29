import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The contact page was merged into the home page.
  redirects: async () => [
    { source: "/contact", destination: "/", permanent: false },
    { source: "/en/contact", destination: "/en", permanent: false },
  ],
  experimental: {
    // French and English have separate root layouts, so the 404 page needs its own.
    globalNotFound: true,
  },
};

export default nextConfig;
