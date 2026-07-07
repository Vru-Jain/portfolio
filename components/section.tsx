import { ScrambleHover } from "@/components/fx/scramble-hover";

type Props = {
  number: string;
  title: string;
  id: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ number, title, id, children, className }: Props) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-content border-t border-hairline px-6 py-20 ${className ?? ""}`}
    >
      <div className="mb-12 flex items-baseline gap-4">
        <ScrambleHover text={number} className="font-mono text-sm text-ink-muted" />
        <h2 className="font-display text-2xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
