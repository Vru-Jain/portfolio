import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

// Share cards wear the home page's band: tag yellow, ink, Archivo wide bold.
export async function ogCard(kicker: string, title: string) {
  // Satori cannot parse woff2 or variable axes; this static TTF exists for OG only.
  const archivo = await readFile(path.join(process.cwd(), "app/fonts/archivo-wide-bold-og.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#13382B",
          color: "#F1F5F1",
          padding: 72,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ fontSize: 28, color: "#B9CCBF" }}>{kicker}</div>
        <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 1040 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 24, color: "#B9CCBF" }}>
          <div style={{ height: 4, width: 72, background: "#8A93FF" }} />
          Vrushabh Jain · AI/ML Engineer, Mumbai
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Archivo", data: archivo, weight: 700, style: "normal" as const }],
    },
  );
}
