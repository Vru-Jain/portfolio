import { site } from "@/content/data";
import { SemanticMap } from "@/components/site/semantic-map";

/**
 * The yellow band (METR's colour band): the headline across the full width,
 * then the one action on the left and the semantic map of the work on the
 * right. Below 640px the map switches to its list layout so every node keeps
 * a 44px target.
 */
export function Hero() {
  return (
    <section className="bg-tag text-ink">
      <div className="mx-auto max-w-content px-6 pb-14 pt-12 md:pb-16 md:pt-16">
        <h1 className="rise-in font-display text-[clamp(2.4rem,6.6vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.01em] text-balance [font-stretch:116%]">
          {/* Keep "a person" together so the line breaks before it. */}
          {site.headline.replace("a person", "a\u00a0person")}
        </h1>
        <div className="mt-10 grid items-end gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:self-start">
            <p className="rise-in max-w-[36ch] text-pretty" style={{ animationDelay: "80ms" }}>
              {site.subline}
            </p>
            <a
              href="/cv.pdf"
              className="rise-in mt-8 inline-flex min-h-11 items-center rounded-md bg-ink px-5 font-display text-sm font-semibold text-tag transition-transform duration-150 [font-stretch:110%] hover:-translate-y-px active:translate-y-0"
              style={{ animationDelay: "160ms" }}
            >
              Download CV (PDF)
            </a>
          </div>
          <div className="lg:col-span-8">
            <div className="hidden sm:block">
              <SemanticMap layout="wide" />
            </div>
            <div className="sm:hidden">
              <SemanticMap layout="narrow" />
            </div>
            <p className="mt-4 font-data text-xs text-ink-2">Select an idea to see which work carries it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
