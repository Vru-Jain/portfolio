// Inline bordered aside on small screens; floats into the right margin
// of the 1100px shell as a Tufte sidenote on lg (the prose column is
// 65ch ≈ 585px, leaving ~430px of true margin — notes take 300px of it).
export function MarginNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-6 border-l border-hairline pl-4 text-sm leading-6 text-ink-muted lg:float-right lg:clear-right lg:-mr-[340px] lg:my-0 lg:mb-6 lg:w-[300px] lg:border-l-0 lg:border-t lg:border-hairline lg:pl-0 lg:pt-3">
      {children}
    </aside>
  );
}
