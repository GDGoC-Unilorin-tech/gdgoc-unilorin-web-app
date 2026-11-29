"use client";

import { useEffect, useRef, useState } from "react";

export interface UseInViewResult<T extends HTMLElement = HTMLElement> {
  ref: React.RefObject<T | null>;
  isInView: boolean;
  isObserving: boolean;
}

export function useInView<T extends HTMLElement = HTMLElement>(
  threshold = 0.2,
): UseInViewResult<T> {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);
  const [isObserving, setIsObserving] = useState(false);

  useEffect(() => {
    const target = ref.current;

    if (!target || typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver | null = null;

    try {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return;

          setIsObserving(true);
          if (!entry.isIntersecting || entry.intersectionRatio < threshold)
            return;

          setIsInView(true);
          setIsObserving(false);
          observer?.disconnect();
        },
        { threshold },
      );
      observer.observe(target);
    } catch (error) {
      observer?.disconnect();
      console.error("Unable to observe the section entering view.", error);
    }

    return () => observer?.disconnect();
  }, [threshold]);

  return { ref, isInView, isObserving };
}
