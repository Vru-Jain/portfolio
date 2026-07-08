import { NumberTicker } from "@/components/fx/number-ticker";
import type { Metric as MetricType } from "@/content/data";

export function MetricRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 grid gap-8 border-y border-hairline py-8 sm:grid-cols-3">
      {children}
    </div>
  );
}

export function Metric({ before, value, suffix, decimals = 0, label }: MetricType) {
  return (
    <div>
      <div className="font-mono text-2xl">
        {before ? (
          <span className="mr-2 text-ink-muted">
            {before} <span aria-hidden="true">→</span>
          </span>
        ) : null}
        <NumberTicker value={value} decimals={decimals} />
        {suffix}
      </div>
      <div className="mt-2 font-mono text-xs leading-5 text-ink-muted">{label}</div>
    </div>
  );
}
