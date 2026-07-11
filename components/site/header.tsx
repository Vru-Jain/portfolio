import Link from "next/link";

export function Header() {
  return (
    <header className="mx-auto flex max-w-column items-baseline justify-between px-6 py-8">
      <Link href="/" className="font-bold">
        Vrushabh Jain
      </Link>
      <nav aria-label="Main" className="flex gap-6 text-sm">
        <Link
          href="/#work"
          className="-my-1 py-1 underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          Work
        </Link>
        <Link
          href="/#about"
          className="-my-1 py-1 underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          About
        </Link>
        <a
          href="/cv.pdf"
          className="-my-1 py-1 underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          CV
        </a>
      </nav>
    </header>
  );
}
