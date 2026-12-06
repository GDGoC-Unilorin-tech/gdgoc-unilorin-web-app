"use client";

import { ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import type { VideoItem } from "../../lib/media/types";

type VideoDialogProps = {
  /** The video to play, or null when the popup is closed. */
  video: VideoItem | null;
  onClose: () => void;
};

/** Plays a video in a popup using its Google Drive preview player. */
export function VideoDialog({ video, onClose }: VideoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = video !== null;

  useLockBodyScroll(open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const buttonClass =
    "grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <dialog
      ref={dialogRef}
      aria-label={video ? `Video: ${video.title}` : "Video"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="m-auto max-h-none max-w-none overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-[rgba(17,17,17,0.88)]"
    >
      {/* The player only exists while open, so closing stops playback. */}
      {video?.embedUrl && (
        <div
          className="relative flex flex-col"
          style={{ width: "min(92vw, 1100px)" }}
        >
          <button
            type="button"
            aria-label="Close video"
            onClick={() => dialogRef.current?.close()}
            className={`${buttonClass} absolute -top-14 right-0`}
          >
            <X aria-hidden="true" focusable={false} size={22} />
          </button>
          <div className="aspect-video max-h-[78vh] w-full overflow-hidden rounded-2xl bg-black">
            <iframe
              src={video.embedUrl}
              title={video.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="size-full border-0"
            />
          </div>
          <div className="mt-4 flex w-full items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate font-heading text-base font-normal text-white">
                {video.title}
              </h2>
              <p className="font-mono text-xs text-white/80">
                {video.programme.name} · {video.year}
              </p>
            </div>
            {video.href && (
              <a
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-ink hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Open in Drive
                <ExternalLink aria-hidden="true" size={14} />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
