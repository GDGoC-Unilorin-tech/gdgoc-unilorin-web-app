import Image from "next/image";

const placeholderTones = [
  "bg-google-blue",
  "bg-google-yellow",
  "bg-google-green",
  "bg-google-red",
  "bg-ink",
];

type MediaThumbnailProps = {
  src?: string;
  alt: string;
  /** Picks the placeholder colour when there is no image yet. */
  tone: number;
  sizes: string;
};

/** Fills its positioned parent with the image or a coloured placeholder. */
export function MediaThumbnail({ src, alt, tone, sizes }: MediaThumbnailProps) {
  // Drive thumbnails come from Google, so they skip the Next.js optimiser.
  if (src && /^https?:\/\//.test(src)) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 size-full object-cover"
      />
    );
  }

  if (src) {
    return (
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    );
  }

  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`absolute inset-0 ${placeholderTones[tone % placeholderTones.length]}`}
    />
  );
}
