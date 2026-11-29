"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useFitWidth<T extends HTMLElement>(
  ref: RefObject<T | null>,
  widthRatio: number,
) {
  useIsomorphicLayoutEffect(() => {
    const currentElement = ref.current;
    if (!currentElement) return;
    const parent = currentElement.parentElement;
    if (!parent) return;
    const element: T = currentElement;

    let active = true;

    function fit() {
      if (!active) return;

      const targetWidth = element.clientWidth * widthRatio;
      if (targetWidth <= 0) return;

      const previousWidth = element.style.width;
      element.style.width = "max-content";
      element.style.fontSize = "100px";
      const naturalWidth = element.scrollWidth;
      element.style.width = previousWidth;

      if (naturalWidth > 0) {
        element.style.fontSize = `${(100 * targetWidth) / naturalWidth}px`;
      }
    }

    fit();

    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    observer?.observe(parent);

    document.fonts.ready.then(fit);

    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [ref, widthRatio]);
}
