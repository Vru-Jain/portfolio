import subsetFont from "subset-font";
import { readFile, writeFile } from "node:fs/promises";

// One-time: node scripts/subset-iosevka.mjs — output is committed.
// Character set = everything the data layer can render (clock, dates,
// stack lists, metrics, status line). Extend it and re-run if a data
// string ever shows tofu.
const GLYPHS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" +
  " .,:;·—–-+&()[]/\\'\"’‘“”#%↗→©×°_?!@=<>~|";

for (const weight of [400, 500]) {
  const src = `node_modules/@fontsource/iosevka/files/iosevka-latin-${weight}-normal.woff2`;
  const out = `app/fonts/iosevka-${weight}.woff2`;
  const buf = await subsetFont(await readFile(src), GLYPHS, { targetFormat: "woff2" });
  await writeFile(out, buf);
  console.log(`wrote ${out} (${(buf.length / 1024).toFixed(1)} KB)`);
}
