import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
};

// Turbopack can't pass JS functions to its Rust MDX compiler, so plugins
// must be named as strings here (not imported and referenced directly).
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});
export default withMDX(nextConfig);
