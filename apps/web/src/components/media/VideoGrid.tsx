"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { formatDuration } from "../../lib/media/filters";
import type { VideoItem } from "../../lib/media/types";
import { MediaThumbnail } from "./MediaThumbnail";
import { VideoDialog } from "./VideoDialog";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-blue";

export function VideoGrid({ items }: { items: VideoItem[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const playing = items.find((item) => item.id === playingId) ?? null;

  return (
    <>
      <ul className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const card = (
            <>
              <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
                <MediaThumbnail
                  src={item.src}
                  alt=""
                  tone={index}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  zoom
                />
                {item.durationSeconds !== undefined && (
                  <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-0.5 font-mono text-xs text-ink">
                    <span className="sr-only">Duration </span>
                    {formatDuration(item.durationSeconds)}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="theme-light-card absolute bottom-3 right-3 flex size-10 items-center transition-transform duration-300 group-hover:scale-110 justify-center rounded-full bg-google-yellow text-ink"
                >
                  <Play size={16} fill="currentColor" />
                </span>
              </div>
              <h2 className="mt-3 font-heading text-base font-bold leading-snug text-ink group-hover:underline">
                {item.title}
              </h2>
              <p className="mt-0.5 text-xs text-neutral-600">
                {item.programme.name} · {item.year}
              </p>
            </>
          );

          let tile = <div>{card}</div>;
          if (item.embedUrl) {
            // Plays in the popup on this page.
            tile = (
              <button
                type="button"
                onClick={() => setPlayingId(item.id)}
                aria-label={`Play video: ${item.title}`}
                className={`group block w-full rounded-2xl text-left ${focusRing}`}
              >
                {card}
              </button>
            );
          } else if (item.href) {
            tile = (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block rounded-2xl ${focusRing}`}
              >
                {card}
              </a>
            );
          }

          return <li key={item.id}>{tile}</li>;
        })}
      </ul>

      <VideoDialog video={playing} onClose={() => setPlayingId(null)} />
    </>
  );
}
