import { pullQuote } from "@/content/data";

export function PullQuote() {
  return (
    <aside className="mx-auto max-w-column border-t border-hairline px-6 py-16">
      <blockquote className="text-2xl italic leading-snug">
        “{pullQuote.text}”
      </blockquote>
      <p className="mt-3 text-sm text-ink-muted">— {pullQuote.attribution}</p>
    </aside>
  );
}
