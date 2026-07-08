import { ogCard, OG_SIZE } from "@/components/og-card";
import { flagships } from "@/content/data";

export const runtime = "nodejs";
export const alt = "Parsel case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  const f = flagships.find((p) => p.slug === "parsel")!;
  return ogCard(`Case study — ${f.name}`, f.dek);
}
