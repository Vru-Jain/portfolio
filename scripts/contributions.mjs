import { writeFile } from "node:fs/promises";

// Snapshot Vru-Jain's GitHub contribution calendar (rolling last year).
// Refresh before a deploy with: npm run contributions
// API verified 2026-07-10 — no auth, shape {total:{lastYear},contributions:[{date,count,level}]}.
const USER = "Vru-Jain";
const res = await fetch(
  `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`,
);
if (!res.ok) {
  console.error(`contributions fetch failed: HTTP ${res.status}`);
  process.exit(1);
}
const data = await res.json();
const snapshot = {
  fetched: new Date().toISOString().slice(0, 10),
  total: data.total.lastYear,
  contributions: data.contributions.map((c) => ({ date: c.date, level: c.level })),
};
await writeFile("content/contributions.json", JSON.stringify(snapshot));
console.log(
  `wrote content/contributions.json — ${snapshot.total} contributions, ${snapshot.contributions.length} days`,
);
