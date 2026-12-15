import { ogCard, OG_SIZE } from "@/components/og-card";
import { site } from "@/content/data";

export const runtime = "nodejs";
export const alt = "Vrushabh Jain · AI/ML Engineer, Mumbai";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard("Vrushabh Jain · vru-jain.dev", site.headline);
}
