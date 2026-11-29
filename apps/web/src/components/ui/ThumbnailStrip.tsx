import type { ThumbnailStripProps } from "../../types";

export function ThumbnailStrip({
  images,
  max = 4,
  className = "",
}: ThumbnailStripProps) {
  const visibleImages = images.slice(0, max);
  if (visibleImages.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex gap-1 ${className}`}
    >
      {visibleImages.map((image, index) => (
        <img
          key={`${image.src}-${index}`}
          src={image.src}
          alt={image.alt ?? ""}
          width={27}
          height={22}
          loading="lazy"
          decoding="async"
          className="h-[22px] w-[27px] rounded-[4px] border border-white/90 object-cover"
        />
      ))}
    </div>
  );
}
