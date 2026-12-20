import { asset } from "@/lib/paths";

/** Transparent cut-out portrait (AVIF/WebP, 480/800/1100w). */
export default function Portrait({
  sizes, className = "", priority = false, imgClassName = "",
}: { sizes: string; className?: string; priority?: boolean; imgClassName?: string }) {
  const set = (ext: string) => [480, 800, 1100].map((w) => `${asset(`/photos/aina-noor-portrait-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      { }
      <img
        src={asset("/photos/aina-noor-portrait-800.webp")}
        alt="Aina Noor, digital marketer"
        width={1101}
        height={1429}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={`block w-full h-auto ${imgClassName}`}
      />
    </picture>
  );
}
