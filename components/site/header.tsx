import Link from "next/link";

const navLink =
  "-my-3 inline-block py-3 underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

// A plain bar above the home page's green band (METR's pattern), so the band
// reads as content rather than as chrome.
export function Header() {
  return (
    <header className="mx-auto flex max-w-content flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-6 py-6">
      <Link href="/" className="font-display text-lg font-bold [font-stretch:112%]">
        Vrushabh Jain
      </Link>
      <nav aria-label="Main" className="flex gap-5 text-sm sm:gap-6">
        <Link href="/#work" className={navLink}>
          Work
        </Link>
        <Link href="/#results" className={navLink}>
          Results
        </Link>
        <Link href="/#recognition" className={navLink}>
          Recognition
        </Link>
        <Link href="/#about" className={navLink}>
          About
        </Link>
        <a href="/cv.pdf" className={navLink}>
          CV
        </a>
      </nav>
    </header>
  );
}
