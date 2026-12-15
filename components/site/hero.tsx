import { preload } from "react-dom";
import { heroImage, site } from "@/content/data";
import { TiltImage } from "@/components/tilt-image";

/**
 * The green band (METR's homepage): headline, one line and the CV on the
 * left, the hero collage on the right, a fine grain over the green.
 */
export function Hero() {
  preload("/noise.webp", { as: "image", fetchPriority: "high" });
  return (
    <section className="relative overflow-hidden bg-band text-on-band">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-content items-center gap-x-14 gap-y-12 px-6 pb-20 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="rise-in font-display text-[clamp(2.4rem,4.4vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.015em] text-balance">
            {/* Keep "a person" together so the line breaks before it. */}
            {site.headline.replace("a person", "a person")}
          </h1>
          <p className="rise-in mt-6 max-w-[40ch] text-lg text-pretty text-on-band-muted" style={{ animationDelay: "80ms" }}>
            {site.subline}
          </p>
          <a
            href="/cv.pdf"
            className="rise-in mt-9 inline-flex min-h-12 items-center gap-2 rounded-full bg-on-band px-6 font-display text-[0.95rem] font-semibold text-band transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
            style={{ animationDelay: "160ms" }}
          >
            Download CV (PDF)
          </a>
        </div>
        <figure className="rise-in lg:col-span-6" style={{ animationDelay: "120ms" }}>
          <TiltImage {...heroImage} />
          <figcaption className="mt-3 font-data text-xs text-on-band-muted">
            A person checks the model. Collage, AI-generated.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
