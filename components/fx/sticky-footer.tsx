// The page content sits above (relative z-10 bg-paper) and scrolls away to
// reveal the footer fixed beneath it. Pure CSS — no JS, nothing to reduce.
type Props = { height: string; children: React.ReactNode };

export function StickyFooterReveal({ height, children }: Props) {
  return (
    <div className="relative" style={{ height }}>
      <div className="fixed bottom-0 left-0 -z-10 w-full" style={{ height }}>
        {children}
      </div>
    </div>
  );
}
