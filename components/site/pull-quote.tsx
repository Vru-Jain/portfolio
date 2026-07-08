import { pullQuote } from "@/content/data";

export function PullQuote() {
  return (
    <aside className="mx-auto max-w-content border-t border-hairline px-6 py-20">
      <blockquote className="max-w-[24ch] font-display text-3xl leading-snug md:text-4xl">
        {pullQuote.text}
      </blockquote>
      <p className="mt-4 font-mono text-xs text-ink-muted">— {pullQuote.attribution}</p>
    </aside>
  );
}
