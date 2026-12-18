"use client";

import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { LightboxProps } from "../../types";

function getWrappedIndex(index: number, length: number): number {
  return length > 0 ? ((index % length) + length) % length : 0;
}

// Google refuses Drive photos requested with this site's address attached.
function preload(src: string) {
  const image = new Image();
  image.referrerPolicy = "no-referrer";
  image.src = src;
}

export function Lightbox({
  open,
  title,
  images,
  startIndex = 0,
  onClose,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const suppressNextCloseCallback = useRef(false);
  const [activeIndex, setActiveIndex] = useState(startIndex);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const currentIndex = getWrappedIndex(activeIndex, images.length);
  const currentImage = images[currentIndex];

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

  useEffect(() => {
    if (!open || images.length < 2) return;

    const nextImage = images[getWrappedIndex(currentIndex + 1, images.length)];
    const previousImage =
      images[getWrappedIndex(currentIndex - 1, images.length)];

    if (nextImage) preload(nextImage.src);
    if (previousImage) preload(previousImage.src);
  }, [open, currentIndex, images]);

  const moveBy = (offset: number) => {
    if (images.length < 2) return;
    setActiveIndex((index) => getWrappedIndex(index + offset, images.length));
  };

  const handleClose = () => {
    setActiveIndex(startIndex);
    if (suppressNextCloseCallback.current) {
      suppressNextCloseCallback.current = false;
      return;
    }
    onClose();
  };

  const buttonClass =
    "grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} photo gallery`}
      onClose={handleClose}
      onCancel={() => {
        suppressNextCloseCallback.current = true;
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          moveBy(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          moveBy(1);
        }
      }}
      className={`m-auto max-h-none max-w-none overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-[rgba(17,17,17,0.88)] ${
        prefersReducedMotion ? "" : "animate-fade-in"
      }`}
    >
      <div
        className="relative flex flex-col items-center"
        style={{ width: "min(92vw, 1100px)" }}
      >
        <button
          type="button"
          aria-label="Close gallery"
          onClick={() => dialogRef.current?.close()}
          className={`${buttonClass} absolute -top-14 right-0`}
        >
          <X aria-hidden="true" focusable={false} size={22} />
        </button>
        <div className="relative flex w-full items-center justify-center">
          {currentImage && loadedSrc !== currentImage.src && (
            <span
              aria-hidden="true"
              className="absolute size-10 animate-spin rounded-full border-4 border-white/25 border-t-white"
            />
          )}
          {currentImage && (
            <img
              key={currentImage.src}
              referrerPolicy="no-referrer"
              src={currentImage.src}
              alt={currentImage.alt}
              width={currentImage.width ?? 742}
              height={currentImage.height ?? 660}
              onLoad={() => setLoadedSrc(currentImage.src)}
              onError={() => setLoadedSrc(currentImage.src)}
              className={`block h-auto w-full rounded-2xl object-contain ${
                prefersReducedMotion
                  ? "opacity-100"
                  : `transition-opacity duration-200 ${
                      loadedSrc === currentImage.src
                        ? "opacity-100"
                        : "opacity-0"
                    }`
              }`}
              style={{ maxWidth: "min(92vw, 1100px)", maxHeight: "78vh" }}
            />
          )}
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => moveBy(-1)}
                className={`${buttonClass} absolute left-4 top-1/2 hidden -translate-y-1/2 sm:grid`}
              >
                <ChevronLeft aria-hidden="true" focusable={false} size={24} />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => moveBy(1)}
                className={`${buttonClass} absolute right-4 top-1/2 hidden -translate-y-1/2 sm:grid`}
              >
                <ChevronRight aria-hidden="true" focusable={false} size={24} />
              </button>
            </>
          )}
        </div>
        {images.length > 1 && (
          <div className="mt-4 flex gap-4 sm:hidden">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => moveBy(-1)}
              className={buttonClass}
            >
              <ChevronLeft aria-hidden="true" focusable={false} size={24} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => moveBy(1)}
              className={buttonClass}
            >
              <ChevronRight aria-hidden="true" focusable={false} size={24} />
            </button>
          </div>
        )}
        <div className="mt-4 flex w-full items-center justify-between gap-4">
          <h2 className="font-heading text-base font-normal text-white">
            {title}
          </h2>
          <div className="flex shrink-0 items-center gap-4">
            <p className="font-mono text-xs text-white/80">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </p>
            {currentImage?.downloadUrl && (
              <a
                href={currentImage.downloadUrl}
                download
                className="theme-light-card inline-flex min-h-11 items-center gap-2 rounded-full bg-google-yellow px-5 text-sm font-medium text-ink transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download aria-hidden="true" size={16} />
                Download
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
