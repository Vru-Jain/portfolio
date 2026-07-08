import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { flagships } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...flagships.map((f) => ({ url: `${SITE_URL}/work/${f.slug}`, priority: 0.8 })),
  ];
}
