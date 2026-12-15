type Props = {
  title: string;
  id: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * A home section after the results: heading in the left third, content in a
 * reading measure on the right (METR's section layout, Transformer Circuits'
 * left column). Stacks on small screens.
 */
export function Section({ title, id, children, className }: Props) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-content scroll-mt-6 border-t border-hairline px-6 py-16 lg:grid lg:grid-cols-12 lg:gap-12 ${className ?? ""}`}
    >
      <h2 className="mb-8 font-display text-2xl font-bold [font-stretch:112%] lg:col-span-4 lg:mb-0">{title}</h2>
      <div className="max-w-[68ch] lg:col-span-8">{children}</div>
    </section>
  );
}
