import { Hero } from "@/components/site/hero";
import { Results } from "@/components/site/results";
import { IndexRail } from "@/components/site/index-rail";
import { OpenSource } from "@/components/site/open-source";
import { Contributions } from "@/components/site/contributions";
import { AlsoBuilt } from "@/components/site/also-built";
import { About } from "@/components/site/about";
import { Reveal } from "@/components/reveal";

// Motion per section, from the spec: the map draws on load; charts, the git
// graph and plates follow scroll; the graph sweeps once; lists stagger.
export default function Home() {
  return (
    <>
      <Hero />
      <Results />
      <IndexRail />
      <OpenSource />
      <Reveal>
        <Contributions />
      </Reveal>
      <Reveal variant="stagger">
        <AlsoBuilt />
      </Reveal>
      <Reveal variant="stagger">
        <About />
      </Reveal>
    </>
  );
}
