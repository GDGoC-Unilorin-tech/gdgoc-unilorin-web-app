"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import type { ImageItem } from "../../lib/media/types";
import { Lightbox } from "../ui/Lightbox";
import { MediaThumbnail } from "./MediaThumbnail";

// Reserved when the API does not give a photo's size. The photo is cropped to
// this shape, so the grid never moves while photos load.
const fallbackSize = { width: 4, height: 3 };

export function ImageGrid({ items }: { items: ImageItem[] }) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  // Only photos with a file can open in the lightbox.
  const gallery = items.flatMap((item) =>
    item.src
      ? [
          {
            id: item.id,
            src: item.fullSrc ?? item.src,
            alt: item.alt,
            width: item.width,
            height: item.height,
            downloadUrl: item.downloadUrl,
          },
        ]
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
          const { width, height } =
            item.width && item.height
              ? { width: item.width, height: item.height }
              : fallbackSize;
          const tile = (
            <>
              <span
                className="block"
                style={{ aspectRatio: `${width} / ${height}` }}
              />
              <MediaThumbnail
                src={item.src}
                alt={item.alt}
                tone={index}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                zoom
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
            <li
              key={item.id}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl"
            >
              {item.src ? (
                <button
                  type="button"
                  onClick={() => openAt(item.id)}
                  aria-label={`Open photo: ${item.title}`}
                  className="relative block w-full overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-google-blue"
                >
                  {tile}
                </button>
              ) : (
                tile
              )}
              {item.downloadUrl && (
                <a
                  href={item.downloadUrl}
                  download
                  aria-label={`Download photo: ${item.title}`}
                  title="Download"
                  className="media-download theme-light-card absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-google-yellow text-ink shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Download aria-hidden="true" size={18} />
                </a>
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
