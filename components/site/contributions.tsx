import snapshot from "@/content/contributions.json";
import { ExternalLinkHint } from "@/components/external-link-hint";

// A grey ramp ending in ink (v3): the site's one hue, tag yellow, is a
// surface, so activity is drawn in ink density instead of GitHub green.
const LEVEL_COLORS = ["#EBEBE7", "#C9C9C2", "#9A9A92", "#5B5B55", "#19190E"];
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
