"use client";

import { useEffect, useState } from "react";

type LoaderState = "loading" | "error" | "ready";

function isInitiallyVisible(image: HTMLImageElement): boolean {
  if (image.closest('[aria-hidden="true"]')) return false;

  const bounds = image.getBoundingClientRect();
  const style = window.getComputedStyle(image);

  return (
    style.display !== "none" &&
    style.visibility !== "hidden" &&
    bounds.width > 0 &&
    bounds.height > 0 &&
    bounds.bottom > 0 &&
    bounds.right > 0 &&
    bounds.top < window.innerHeight &&
    bounds.left < window.innerWidth
  );
}

function waitForImage(
  image: HTMLImageElement,
  signal: AbortSignal,
): Promise<boolean> {
  return new Promise((resolve) => {
    let settled = false;

    const finish = (loaded: boolean) => {
      if (settled) return;
      settled = true;
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
      signal.removeEventListener("abort", handleAbort);
      resolve(loaded);
    };

    const decodeImage = () => {
      if (!image.naturalWidth) {
        finish(false);
      } else if (typeof image.decode === "function") {
        void image.decode().then(
          () => finish(true),
          () => finish(false),
        );
      } else {
        finish(true);
      }
    };

    const handleLoad = () => decodeImage();
    const handleError = () => finish(false);
    const handleAbort = () => finish(false);

    if (signal.aborted) {
      finish(false);
      return;
    }

    image.addEventListener("load", handleLoad);
    image.addEventListener("error", handleError);
    signal.addEventListener("abort", handleAbort, { once: true });

    if (image.complete) {
      decodeImage();
    } else {
      image.loading = "eager";
      if (image.complete) decodeImage();
    }
  });
}

export function InitialImageLoader() {
  const [state, setState] = useState<LoaderState>("loading");

  useEffect(() => {
    const controller = new AbortController();
    const images = Array.from(document.images).filter(isInitiallyVisible);

    void Promise.all(
      images.map((image) => waitForImage(image, controller.signal)),
    ).then((results) => {
      if (controller.signal.aborted) return;
      setState(results.every(Boolean) ? "ready" : "error");
    });

    return () => controller.abort();
  }, []);

  if (state === "ready") return null;

  return (
    <div
      role={state === "loading" ? "status" : "alert"}
      aria-live={state === "loading" ? "polite" : "assertive"}
      className="fixed inset-0 z-[100] grid place-items-center bg-white"
    >
      <div className="flex flex-col items-center gap-4 text-ink">
        {state === "loading" ? (
          <>
            <span
              aria-hidden="true"
              className="size-10 animate-spin rounded-full border-4 border-neutral-200 border-t-google-blue"
            />
            <span className="font-heading text-base font-medium">
              Loading GDGOC Unilorin...
            </span>
          </>
        ) : (
          <>
            <span className="font-heading text-base font-medium">
              Some images could not be loaded.
            </span>
            <button
              type="button"
              onClick={() => setState("ready")}
              className="rounded-full bg-ink px-5 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
            >
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
}
