// Screen readers give no cue that a link opens a new tab; the visible
// "↗" arrow only helps sighted users. Drop this inside every
// target="_blank" anchor.
export function ExternalLinkHint() {
  return <span className="sr-only"> (opens in new tab)</span>;
}
