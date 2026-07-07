import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
  desaturate?: boolean;
};

export function FramedImage({
  src,
  alt,
  width,
  height,
  caption,
  priority,
  desaturate,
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
          className={`h-auto w-full ${desaturate ? "saturate-[0.85]" : ""}`}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-xs text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
