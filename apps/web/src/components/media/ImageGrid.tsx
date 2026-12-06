"use client";

import { useState } from "react";
import type { ImageItem } from "../../lib/media/types";
import { Lightbox } from "../ui/Lightbox";
import { MediaThumbnail } from "./MediaThumbnail";

export function ImageGrid({ items }: { items: ImageItem[] }) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  // Only photos with a file can open in the lightbox.
  const gallery = items.flatMap((item) =>
    item.src
      ? [{ id: item.id, src: item.fullSrc ?? item.src, alt: item.alt }]
      : [],
  );

  const openAt = (id: string) => {
    const index = gallery.findIndex((image) => image.id === id);
    if (index < 0) return;
    setStartIndex(index);
    setOpen(true);
  };

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, index) => {
          const sized = item.width !== undefined && item.height !== undefined;
          // Without a known size the photo sets its own height in the column.
          const tile = !sized ? (
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="block h-auto min-h-24 w-full bg-neutral-100"
            />
          ) : (
            <>
              <span
                className="block"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              />
              <MediaThumbnail
                src={item.src}
                alt={item.alt}
                tone={index}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              {!item.src && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-medium"
                >
                  {item.title}
                </span>
              )}
            </>
          );

          return (
            <li key={item.id} className="mb-4 break-inside-avoid">
              {item.src ? (
                <button
                  type="button"
                  onClick={() => openAt(item.id)}
                  aria-label={`Open photo: ${item.title}`}
                  className="relative block w-full overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
                >
                  {tile}
                </button>
              ) : (
                <div className="relative block overflow-hidden rounded-2xl">
                  {tile}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* The key remounts the lightbox so it starts on the tapped photo. */}
      <Lightbox
        key={`${startIndex}-${gallery.length}`}
        open={open}
        title={gallery[startIndex]?.alt ?? "Images"}
        images={gallery}
        startIndex={startIndex}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
