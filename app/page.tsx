import { Hero } from "@/components/site/hero";
import { Results } from "@/components/site/results";
import { OpenSource } from "@/components/site/open-source";
import { Contributions } from "@/components/site/contributions";
import { AlsoBuilt } from "@/components/site/also-built";
import { About } from "@/components/site/about";
import { Reveal } from "@/components/reveal";

// Motion per section (spec, amendment v3.1): the 3D map assembles and answers
// the pointer; the results stage, the git graph and the plates follow scroll;
// the contribution graph sweeps once; lists stagger.
export default function Home() {
  return (
    <>
      <Hero />
      <Results />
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
