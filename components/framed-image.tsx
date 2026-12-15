import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
  desaturate?: boolean;
  /** Rendered width, so the browser fetches a file sized to the slot. */
  sizes?: string;
};

export function FramedImage({
  src,
  alt,
  width,
  height,
  caption,
  priority,
  desaturate,
  sizes = "(min-width: 768px) 768px, 100vw",
}: Props) {
  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={`h-auto w-full ${desaturate ? "saturate-[0.85]" : ""}`}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm italic text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
