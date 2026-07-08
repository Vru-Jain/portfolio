export function MarginNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 max-w-[44ch] border-l border-hairline pl-5 font-mono text-xs leading-5 text-ink-muted">
      {children}
    </aside>
  );
}
