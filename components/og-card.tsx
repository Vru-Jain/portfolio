import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export async function ogCard(kicker: string, title: string) {
  const fraunces = await readFile(
    path.join(
      process.cwd(),
      "node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff",
    ),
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
          fontFamily: "Fraunces",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#55524C" }}>
          {kicker.toUpperCase()}
        </div>
        <div style={{ fontSize: 84, lineHeight: 1.08, maxWidth: 980 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ height: 6, width: 160, background: "#1B3A5B" }} />
          <div style={{ fontSize: 24, color: "#55524C" }}>
            Vrushabh Jain — AI Engineer, Mumbai
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Fraunces", data: fraunces, weight: 600, style: "normal" as const }],
    },
  );
}
