"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";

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
  tone?: number;
  sizes: string;
  /** Zooms slowly while the surrounding `group` is hovered. */
  zoom?: boolean;
};

/**
 * Fills its positioned parent with the image, or a coloured placeholder when
 * there is none. A shimmer shows until the image has loaded, then it fades in.
 */
export function MediaThumbnail({
  src,
  alt,
  tone = 0,
  sizes,
  zoom = false,
}: MediaThumbnailProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );

  // An image can finish before React attaches onLoad, so check on mount too.
  const checkLoaded = useCallback((image: HTMLImageElement | null) => {
    if (!image?.complete) return;
    setStatus(image.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  if (!src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={`absolute inset-0 ${placeholderTones[tone % placeholderTones.length]}`}
      />
    );
  }

  const imageProps = {
    ref: checkLoaded,
    src,
    alt,
    onLoad: () => setStatus("loaded"),
    onError: () => setStatus("failed"),
    className: `media-photo object-cover ${
      status === "loaded" ? "is-loaded" : ""
    } ${zoom ? "media-photo-zoom" : ""}`,
  };

  return (
    <span className="absolute inset-0 block overflow-hidden">
      {status !== "loaded" && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 flex items-center justify-center text-neutral-500 ${
            status === "loading" ? "media-shimmer" : "media-skeleton"
          }`}
        >
          {status === "failed" && <ImageOff size={28} />}
        </span>
      )}
      {/^https?:\/\//.test(src) ? (
        // Drive thumbnails come from Google, so they skip the Next.js optimiser.
        <img
          {...imageProps}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 size-full ${imageProps.className}`}
        />
      ) : (
        <Image {...imageProps} alt={alt} fill sizes={sizes} />
      )}
    </span>
  );
}
