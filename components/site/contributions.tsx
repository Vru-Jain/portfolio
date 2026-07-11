import snapshot from "@/content/contributions.json";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { LIVE_GREEN } from "@/lib/colors";

// GitHub's light-mode greens, with level 0 warmed from GitHub's cool
// gray to sit on paper. This graph and the footer status dot are the
// only chromatic elements on the site (spec §13.2).
const LEVEL_COLORS = ["#EFEDE7", "#9BE9A8", LIVE_GREEN, "#30A14E", "#216E39"];
const CELL = 10;
const GAP = 3;

export function Contributions() {
  const weeks: { date: string; level: number }[][] = [];
  for (const day of snapshot.contributions) {
    if (new Date(day.date).getUTCDay() === 0 || weeks.length === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  }
  const width = weeks.length * (CELL + GAP) - GAP;
  const height = 7 * (CELL + GAP) - GAP;

  return (
    <section
      className="mx-auto max-w-column border-t border-hairline px-6 py-16"
      aria-label={`GitHub contributions: ${snapshot.total} in the last year`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-hidden="true"
        className="block"
      >
        {weeks.map((week, x) =>
          week.map((day) => (
            <rect
              key={day.date}
              className="contrib-cell"
              style={{ animationDelay: `${x * 8}ms` }}
              x={x * (CELL + GAP)}
              y={new Date(day.date).getUTCDay() * (CELL + GAP)}
              width={CELL}
              height={CELL}
              rx={2}
              fill={LEVEL_COLORS[day.level]}
            />
          )),
        )}
      </svg>
      <p className="mt-4 font-data text-sm text-ink-muted">
        {snapshot.total} contributions in the last year ·{" "}
        <a
          href="https://github.com/Vru-Jain"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          github.com/Vru-Jain
          <ExternalLinkHint />
        </a>
      </p>
    </section>
  );
}
