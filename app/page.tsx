import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { PullQuote } from "@/components/site/pull-quote";
import { AlsoBuilt } from "@/components/site/also-built";
import { About } from "@/components/site/about";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <PullQuote />
      <AlsoBuilt />
      <About />
    </>
  );
}
