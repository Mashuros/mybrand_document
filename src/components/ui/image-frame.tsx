import Image from "next/image";

type ImageFrameProps = {
  src: string;
  alt: string;
  aspect?: "square" | "portrait" | "landscape" | "wide";
  sizes?: string;
  priority?: boolean;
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
}: ImageFrameProps) {
  return (
    <figure className={`relative isolate overflow-hidden rounded-2xl bg-accent-soft ${aspectStyles[aspect]}`}>
      <Image alt={alt} className="object-cover" fill priority={priority} sizes={sizes} src={src} />
    </figure>
  );
}
