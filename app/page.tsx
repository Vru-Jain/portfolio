import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { Contributions } from "@/components/site/contributions";
import { AlsoBuilt } from "@/components/site/also-built";
import { PullQuote } from "@/components/site/pull-quote";
import { About } from "@/components/site/about";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Contributions />
      <AlsoBuilt />
      <PullQuote />
      <About />
    </>
  );
}
