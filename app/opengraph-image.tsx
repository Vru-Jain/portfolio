import { ogCard, OG_SIZE } from "@/components/og-card";

export const runtime = "nodejs";
export const alt = "Vrushabh Jain · AI & Quant Developer, Mumbai";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard(
    "AI & Quant Developer · Mumbai",
    "AI systems that read documents, model markets, and run in production.",
  );
}
