import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    // The image optimizer sets its own Cache-Control independent of
    // headers() below. Its multi-hour default made the About-page photo
    // crop look "unfixed" for hours after the source file actually
    // changed. 0 locally means every local request revalidates.
    minimumCacheTTL: process.env.VERCEL ? undefined : 0,
  },
  // Static pages ship with a year-long s-maxage by default — correct for
  // Vercel's CDN in real production, but it makes local `next start`
  // testing nearly impossible to trust (a browser or intermediate cache
  // can pin the pre-fix page for the rest of the day). VERCEL is only set
  // in Vercel's own build/runtime, so this only disables caching locally.
  async redirects() {
    return [
      // Google indexed the Vercel address as a second copy of the site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "portfolio-neon-six-1dyxcrq28d.vercel.app" }],
        destination: "https://vru-jain.dev/:path*",
        permanent: true,
      },
      // The NAUTOS case study was removed on 2026-12-16; old links land on the home page.
      { source: "/work/nautos", destination: "/", permanent: true },
    ];
  },
  async headers() {
    if (process.env.VERCEL) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

// Turbopack can't pass JS functions to its Rust MDX compiler, so plugins
// must be named as strings here (not imported and referenced directly).
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});
export default withMDX(nextConfig);
