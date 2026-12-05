import { Play } from "lucide-react";
import { formatDuration } from "../../lib/media/filters";
import type { VideoItem } from "../../lib/media/types";
import { MediaThumbnail } from "./MediaThumbnail";

export function VideoGrid({ items }: { items: VideoItem[] }) {
  return (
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
              />
              {item.durationSeconds !== undefined && (
                <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-0.5 font-mono text-xs text-ink">
                  <span className="sr-only">Duration </span>
                  {formatDuration(item.durationSeconds)}
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-google-yellow text-ink"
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

        return (
          <li key={item.id}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-blue"
              >
                {card}
              </a>
            ) : (
              <div>{card}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
