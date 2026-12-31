import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The contact page was merged into the home page.
  redirects: async () => [
    { source: "/contact", destination: "/", permanent: false },
    { source: "/en/contact", destination: "/en", permanent: false },
  ],
  // Without this, browsers ask for these images again on every page.
  headers: async () => [
    {
      source: "/:folder(frog|logos|posts|work)/:file+",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=86400, stale-while-revalidate=604800",
        },
      ],
    },
  ],
  experimental: {
    // French and English have separate root layouts, so the 404 page needs its own.
    globalNotFound: true,
  },
};

export default nextConfig;
