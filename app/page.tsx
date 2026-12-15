import { Hero } from "@/components/site/hero";
import { Featured } from "@/components/site/featured";
import { Figures } from "@/components/site/figures";
import { OpenSource } from "@/components/site/open-source";
import { Contributions } from "@/components/site/contributions";
import { Recognition } from "@/components/site/recognition";
import { About } from "@/components/site/about";
import { Reveal } from "@/components/reveal";

// Motion per section (spec, amendment v4): the hero collage tilts and drifts;
// featured cards morph when filtered and zoom on hover; figures and the git
// graph scrub with scroll; the contribution graph sweeps once; lists stagger.
export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Figures />
      <OpenSource />
      <Reveal>
        <Contributions />
      </Reveal>
      <Reveal variant="stagger">
        <Recognition />
      </Reveal>
      <Reveal variant="stagger">
        <About />
      </Reveal>
    </>
  );
}
