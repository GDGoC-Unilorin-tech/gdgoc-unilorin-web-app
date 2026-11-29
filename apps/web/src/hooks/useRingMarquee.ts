"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { badgeLayout } from "../data/badgeLayout";
import { useReducedMotion } from "./useReducedMotion";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface UseRingMarqueeOptions {
  itemCount: number;
  itemWidth: number;
  pitch: number;
  speed: number;
  paused: boolean;
  started: boolean;
}

function wrapPosition(value: number, ringWidth: number, pitch: number): number {
  if (ringWidth <= 0) return 0;
  const wrapped = ((value % ringWidth) + ringWidth) % ringWidth;
  return wrapped >= ringWidth - pitch ? wrapped - ringWidth : wrapped;
}

export interface UseRingMarqueeResult {
  setTrackNode: (node: HTMLDivElement | null) => void;
  setAlignNode: (node: HTMLDivElement | null) => void;
  setItemNode: (index: number, node: HTMLLIElement | null) => void;
  setDropNode: (index: number, node: HTMLDivElement | null) => void;
  trackWidth: number;
  startOffset: number;
  copyCount: number;
  isInViewport: boolean;
  documentVisible: boolean;
  supportsIntersectionObserver: boolean;
  prefersReducedMotion: boolean;
  getItemPosition: (index: number) => number;
  startDrop: (index: number) => void;
}

export function useRingMarquee({
  itemCount,
  itemWidth,
  pitch,
  speed,
  paused,
  started,
}: UseRingMarqueeOptions): UseRingMarqueeResult {
  const trackRef = useRef<HTMLDivElement>(null);
  const alignRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const dropRefs = useRef<Array<HTMLDivElement | null>>([]);
  const offsetRef = useRef(0);
  const lastPositionsRef = useRef<number[]>([]);
  const armedRef = useRef<boolean[]>([]);
  const positionsInitializedRef = useRef(false);
  const [trackWidth, setTrackWidth] = useState(0);
  const [startOffset, setStartOffset] = useState(0);
  const [isInViewport, setIsInViewport] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [supportsIntersectionObserver, setSupportsIntersectionObserver] =
    useState(true);
  const prefersReducedMotion = useReducedMotion();
  const copyCount = useMemo(() => {
    if (itemCount <= 0 || pitch <= 0) return 1;
    const ringWidth = itemCount * pitch;
    return Math.max(1, Math.ceil((trackWidth + 2 * pitch) / ringWidth));
  }, [itemCount, pitch, trackWidth]);
  const renderCount = itemCount * copyCount;

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackRect = track.getBoundingClientRect();
    const alignRect = alignRef.current?.getBoundingClientRect();
    const nextWidth = trackRect.width;
    const nextOffset = alignRect ? alignRect.left - trackRect.left : 0;

    setTrackWidth((current) =>
      Math.abs(current - nextWidth) < 0.25 ? current : nextWidth,
    );
    setStartOffset((current) =>
      Math.abs(current - nextOffset) < 0.25 ? current : nextOffset,
    );
  }, []);

  const setTrackNode = useCallback((node: HTMLDivElement | null) => {
    trackRef.current = node;
  }, []);
  const setAlignNode = useCallback((node: HTMLDivElement | null) => {
    alignRef.current = node;
  }, []);
  const setItemNode = useCallback(
    (index: number, node: HTMLLIElement | null) => {
      itemRefs.current[index] = node;
    },
    [],
  );
  const setDropNode = useCallback(
    (index: number, node: HTMLDivElement | null) => {
      dropRefs.current[index] = node;
    },
    [],
  );

  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    measure();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(measure);
      observer.observe(track);
      if (alignRef.current) observer.observe(alignRef.current);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (typeof IntersectionObserver === "undefined") {
      const timeout = window.setTimeout(
        () => setSupportsIntersectionObserver(false),
        0,
      );
      return () => window.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(Boolean(entry?.isIntersecting));
      },
      { threshold: 0 },
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      setDocumentVisible(document.visibilityState === "visible");
    };

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  const getItemPosition = useCallback(
    (index: number) => {
      const ringWidth = renderCount * pitch;
      return wrapPosition(index * pitch - offsetRef.current, ringWidth, pitch);
    },
    [pitch, renderCount],
  );

  const startDrop = useCallback((index: number) => {
    const node = dropRefs.current[index];
    if (node) node.dataset.drop = "dropping";
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (renderCount <= 0 || pitch <= 0 || itemWidth <= 0) return;

    if (prefersReducedMotion || !supportsIntersectionObserver) {
      for (let index = 0; index < renderCount; index += 1) {
        const item = itemRefs.current[index];
        const drop = dropRefs.current[index];
        if (item) item.style.transform = "";
        if (drop) drop.dataset.drop = "landed";
      }
      lastPositionsRef.current = [];
      armedRef.current = [];
      return;
    }

    const ringWidth = renderCount * pitch;
    if (ringWidth <= 0) return;

    offsetRef.current %= ringWidth;
    const positions = new Array<number>(renderCount);
    const previousArmed = armedRef.current;
    const armed = new Array<boolean>(renderCount);

    for (let index = 0; index < renderCount; index += 1) {
      const position = wrapPosition(
        index * pitch - offsetRef.current,
        ringWidth,
        pitch,
      );
      const globalPosition = position + startOffset;
      const initializeItem =
        !positionsInitializedRef.current || index >= previousArmed.length;

      positions[index] = position;
      armed[index] = initializeItem
        ? globalPosition >= trackWidth
        : (previousArmed[index] ?? false);

      const item = itemRefs.current[index];
      const drop = dropRefs.current[index];
      if (item) item.style.transform = `translate3d(${position}px, 0, 0)`;

      if (drop && initializeItem) {
        const isVisible =
          globalPosition + itemWidth > 0 && globalPosition < trackWidth;
        drop.dataset.drop = isVisible ? "landed" : "hidden";
      }
    }

    positionsInitializedRef.current = true;
    lastPositionsRef.current = positions;
    armedRef.current = armed;
  }, [
    itemWidth,
    pitch,
    prefersReducedMotion,
    renderCount,
    startOffset,
    supportsIntersectionObserver,
    trackWidth,
  ]);

  useEffect(() => {
    const ringWidth = renderCount * pitch;
    if (
      !started ||
      !isInViewport ||
      !documentVisible ||
      paused ||
      prefersReducedMotion ||
      !supportsIntersectionObserver ||
      ringWidth <= 0 ||
      itemWidth <= 0 ||
      speed <= 0
    ) {
      return;
    }

    let frameId = 0;
    let previousTime = 0;
    const animate = (time: number) => {
      const delta = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      offsetRef.current =
        (offsetRef.current + (speed * delta) / 1000) % ringWidth;

      const triggerPosition =
        trackWidth - badgeLayout.dropTriggerInset * itemWidth;

      for (let index = 0; index < renderCount; index += 1) {
        const position = wrapPosition(
          index * pitch - offsetRef.current,
          ringWidth,
          pitch,
        );
        const previousPosition = lastPositionsRef.current[index] ?? position;

        if (position > previousPosition) {
          armedRef.current[index] = true;
          const drop = dropRefs.current[index];
          if (drop) drop.dataset.drop = "hidden";
        }

        const previousGlobalPosition = previousPosition + startOffset;
        const globalPosition = position + startOffset;
        if (
          armedRef.current[index] &&
          previousGlobalPosition > triggerPosition &&
          globalPosition <= triggerPosition &&
          globalPosition < previousGlobalPosition
        ) {
          startDrop(index);
          armedRef.current[index] = false;
        }

        const item = itemRefs.current[index];
        if (item) item.style.transform = `translate3d(${position}px, 0, 0)`;
        lastPositionsRef.current[index] = position;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [
    documentVisible,
    isInViewport,
    itemWidth,
    paused,
    pitch,
    prefersReducedMotion,
    renderCount,
    speed,
    startDrop,
    startOffset,
    started,
    supportsIntersectionObserver,
    trackWidth,
  ]);

  return {
    setTrackNode,
    setAlignNode,
    setItemNode,
    setDropNode,
    trackWidth,
    startOffset,
    copyCount,
    isInViewport,
    documentVisible,
    supportsIntersectionObserver,
    prefersReducedMotion,
    getItemPosition,
    startDrop,
  };
}
