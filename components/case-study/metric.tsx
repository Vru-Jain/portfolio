/** A case-study figure, optionally with the value it improved on. */
type MetricType = {
  before?: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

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
      <div className="font-data text-xl">
        {before ? (
          <span className="mr-2 text-ink-muted">
            {before} <span aria-hidden="true">→</span>
          </span>
        ) : null}
        {value.toFixed(decimals)}
        {suffix}
      </div>
      <div className="mt-2 text-sm leading-5 text-ink-muted">{label}</div>
    </div>
  );
}
