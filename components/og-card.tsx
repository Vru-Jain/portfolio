import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export async function ogCard(kicker: string, title: string) {
  // Satori cannot parse woff2; this TTF exists solely for OG rendering.
  const charter = await readFile(
    path.join(process.cwd(), "app/fonts/charter-regular-og.ttf"),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAF8",
          color: "#1A1A1A",
          padding: 72,
          fontFamily: "Charter",
        }}
      >
        <div style={{ fontSize: 28, color: "#55524C" }}>{kicker}</div>
        <div style={{ fontSize: 80, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ height: 1, width: 160, background: "#E4E2DC" }} />
          <div style={{ fontSize: 24, color: "#55524C" }}>
            Vrushabh Jain · AI & Quant Developer, Mumbai
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Charter", data: charter, weight: 400, style: "normal" as const }],
    },
  );
}
