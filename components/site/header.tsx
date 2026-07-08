import Link from "next/link";
import { LetterSwapHover } from "@/components/fx/letter-swap-hover";
import { site } from "@/content/data";

export function Header() {
  return (
    <header className="mx-auto flex max-w-content items-baseline justify-between px-6 py-6">
      <Link href="/" className="font-mono text-sm tracking-wide">
        <LetterSwapHover text="vrushabh jain" />
      </Link>
      <nav className="flex gap-6 font-mono text-sm" aria-label="Main">
        <Link href="/#work"><LetterSwapHover text="work" /></Link>
        <Link href="/#about"><LetterSwapHover text="about" /></Link>
        <a href={`mailto:${site.email}`}><LetterSwapHover text="contact" /></a>
        <a
          href={site.links[0].href}
          target="_blank"
          rel="noreferrer"
        >
          <LetterSwapHover text="github ↗" />
        </a>
      </nav>
    </header>
  );
}
