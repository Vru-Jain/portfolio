// Vercel always sets VERCEL_PROJECT_PRODUCTION_URL (no protocol) to the
// project's production domain, custom domain or not, so OG tags and the
// sitemap resolve correctly with zero manual config. NEXT_PUBLIC_SITE_URL
// overrides it if ever needed; localhost is the local-dev fallback.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
