type Props = {
  title: string;
  id: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ title, id, children, className }: Props) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-column border-t border-hairline px-6 py-16 ${className ?? ""}`}
    >
      <h2 className="mb-10 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
