import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { Contributions } from "@/components/site/contributions";
import { AlsoBuilt } from "@/components/site/also-built";
import { PullQuote } from "@/components/site/pull-quote";
import { About } from "@/components/site/about";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal variant="stagger">
        <SelectedWork />
      </Reveal>
      <Reveal>
        <Contributions />
      </Reveal>
      <Reveal variant="stagger">
        <AlsoBuilt />
      </Reveal>
      <Reveal>
        <PullQuote />
      </Reveal>
      <Reveal variant="stagger">
        <About />
      </Reveal>
    </>
  );
}
