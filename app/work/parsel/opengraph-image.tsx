import { ogCard, OG_SIZE } from "@/components/og-card";
import { projects } from "@/content/data";

export const runtime = "nodejs";
export const alt = "Parsel case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  const f = projects.find((p) => p.slug === "parsel")!;
  return ogCard(`Case study: ${f.name}`, f.caseStudy!.dek);
}
