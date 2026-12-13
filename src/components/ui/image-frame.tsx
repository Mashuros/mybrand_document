import Image from "next/image";

type ImageFrameProps = {
  src: string;
  alt: string;
  aspect?: "square" | "portrait" | "landscape" | "wide";
  sizes?: string;
  priority?: boolean;
  caption?: string;
  credit?: string;
};

const aspectStyles = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

export function ImageFrame({
  src,
  alt,
  aspect = "landscape",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  caption,
  credit,
}: ImageFrameProps) {
  return (
    <figure>
      <div className={`relative isolate overflow-hidden rounded-2xl bg-accent-soft ${aspectStyles[aspect]}`}>
        <Image
          alt={alt}
          className="object-cover"
          fill
          priority={priority}
          sizes={sizes}
          src={src}
          unoptimized={src.startsWith("https://")}
        />
      </div>
      {caption || credit ? (
        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs leading-5 text-muted">
          {caption ? <span>{caption}</span> : null}
          {credit ? <span>{credit}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
