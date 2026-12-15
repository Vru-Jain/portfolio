import snapshot from "@/content/contributions.json";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { Section } from "@/components/section";

// A cool grey ramp ending in ink: activity is drawn in density, because
// cobalt and red each carry a meaning (checked, hostile) that commits lack.
const LEVEL_COLORS = ["#E1E4EC", "#B9BFCE", "#8A91A6", "#545A6C", "#14161F"];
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
    <Section title="On GitHub" id="github">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label={`GitHub contributions: ${snapshot.total} in the last year`}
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
    </Section>
  );
}
