"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { AnimationEvent, CSSProperties } from "react";
import { badgeLayout } from "../../data/badgeLayout";
import type { DropMarqueeProps } from "../../types";
import { useRingMarquee } from "../../hooks/useRingMarquee";
import { Swing } from "./Swing";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function DropMarquee<T>({
  items,
  renderItem,
  getKey,
  speed = badgeLayout.defaultSpeed,
  paused = false,
  pauseOnHover = true,
  started,
  ariaLabel,
  className = "",
}: DropMarqueeProps<T>) {
  const [itemWidth, setItemWidth] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [initialSequenceComplete, setInitialSequenceComplete] = useState(false);
  const initialDropStarted = useRef(false);
  const initialDropTimers = useRef<number[]>([]);
  const firstItemRef = useRef<HTMLLIElement>(null);
  const gapPx = badgeLayout.gap * (itemWidth / badgeLayout.cardW);
  const pitch = itemWidth + gapPx;
  const {
    setTrackNode,
    setAlignNode,
    setItemNode,
    setDropNode,
    getItemPosition,
    startDrop,
    isInViewport,
    startOffset,
    trackWidth,
    copyCount,
    documentVisible,
    prefersReducedMotion,
    supportsIntersectionObserver,
  } = useRingMarquee({
    itemCount: items.length,
    itemWidth,
    pitch,
    speed,
    paused: paused || hoverPaused,
    started: started && initialSequenceComplete,
  });
  const isStatic = prefersReducedMotion || !supportsIntersectionObserver;
  const isPendingMeasurement = itemWidth <= 0;
  const isScrollable = isStatic || isPendingMeasurement;
  const renderCopies = isStatic || isPendingMeasurement ? 1 : copyCount;
  const renderCount = items.length * renderCopies;
  const rootStyle: CSSProperties & {
    "--badge-w": string;
    "--u": string;
  } = {
    "--badge-w": "var(--team-badge-w)",
    "--u": `calc(var(--badge-w) / ${badgeLayout.cardW})`,
    height: `calc(${badgeLayout.cardTop + badgeLayout.cardH + badgeLayout.trackBottomPadding} * var(--u))`,
  };
  const setMeasuredItemNode = useCallback((element: HTMLLIElement | null) => {
    firstItemRef.current = element;
  }, []);
  const setListItemNode = useCallback(
    (index: number, element: HTMLLIElement | null) => {
      setItemNode(index, element);
      if (index === 0) setMeasuredItemNode(element);
    },
    [setItemNode, setMeasuredItemNode],
  );

  useIsomorphicLayoutEffect(() => {
    const firstItem = firstItemRef.current;
    if (!firstItem) return;

    const measure = () => {
      const width = firstItem.getBoundingClientRect().width;
      setItemWidth((current) =>
        Math.abs(current - width) < 0.25 ? current : width,
      );
    };

    measure();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(measure);
      observer.observe(firstItem);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items]);

  useEffect(
    () => () => {
      initialDropTimers.current.forEach((timer) => window.clearTimeout(timer));
      initialDropStarted.current = false;
    },
    [],
  );

  useEffect(() => {
    if (
      isStatic ||
      isPendingMeasurement ||
      !started ||
      !isInViewport ||
      paused ||
      initialDropStarted.current
    ) {
      return;
    }

    initialDropStarted.current = true;
    const visibleItems = Array.from({ length: renderCount }, (_, index) => {
      const position = getItemPosition(index) + startOffset;
      return { index, position };
    })
      .filter(
        ({ position }) => position + itemWidth > 0 && position < trackWidth,
      )
      .sort((first, second) => first.position - second.position);

    if (visibleItems.length === 0) {
      initialDropTimers.current.push(
        window.setTimeout(() => setInitialSequenceComplete(true), 0),
      );
      return;
    }

    visibleItems.forEach(({ index }, order) => {
      initialDropTimers.current.push(
        window.setTimeout(
          () => startDrop(index),
          order * badgeLayout.initialDropStagger,
        ),
      );
    });
    initialDropTimers.current.push(
      window.setTimeout(
        () => setInitialSequenceComplete(true),
        (visibleItems.length - 1) * badgeLayout.initialDropStagger + 1400,
      ),
    );
  }, [
    isPendingMeasurement,
    isStatic,
    itemWidth,
    paused,
    renderCount,
    getItemPosition,
    isInViewport,
    startDrop,
    startOffset,
    trackWidth,
    started,
  ]);

  const handleDropEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    event.currentTarget.dataset.drop = "landed";
  };

  const handlePointerEnter = () => {
    if (
      !pauseOnHover ||
      prefersReducedMotion ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setHoverPaused(true);
    }
  };

  return (
    <div
      ref={setTrackNode}
      role="region"
      aria-label={ariaLabel}
      tabIndex={isScrollable ? 0 : undefined}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={() => setHoverPaused(false)}
      className={`relative w-full [contain:layout_paint] ${
        isScrollable
          ? "overflow-x-auto overflow-y-hidden snap-x snap-proximity"
          : "overflow-hidden"
      } ${className}`}
      style={rootStyle}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-full max-w-container px-5 opacity-0 sm:px-8"
      >
        <div ref={setAlignNode} className="h-px w-px" />
      </div>
      <ul
        role="list"
        aria-label={ariaLabel}
        className={
          isScrollable
            ? "relative flex w-max items-start"
            : "absolute top-0 flex w-max items-start"
        }
        style={
          isScrollable
            ? {
                gap:
                  itemWidth > 0
                    ? `${gapPx}px`
                    : `calc(${badgeLayout.gap} * var(--u))`,
                paddingLeft: `${startOffset}px`,
                paddingRight:
                  itemWidth > 0
                    ? `${gapPx}px`
                    : `calc(${badgeLayout.gap} * var(--u))`,
              }
            : { left: `${startOffset}px` }
        }
      >
        {Array.from({ length: renderCopies }, (_, copyIndex) =>
          items.map((item, index) => {
            const refIndex = copyIndex * items.length + index;
            const isClone = copyIndex > 0;

            return (
              <li
                key={`${getKey(item)}-${copyIndex}`}
                ref={(element) => setListItemNode(refIndex, element)}
                aria-hidden={isClone || undefined}
                inert={isClone || undefined}
                className={`w-[var(--badge-w)] ${
                  isScrollable
                    ? "relative shrink-0 snap-start"
                    : "absolute left-0 top-0"
                }`}
                style={{
                  height: `calc(${badgeLayout.neckTag.height} * var(--u))`,
                }}
              >
                <div
                  ref={(element) => setDropNode(refIndex, element)}
                  data-drop="landed"
                  onAnimationEnd={handleDropEnd}
                  className="drop-layer h-full w-full data-[drop=dropping]:animate-badge-drop"
                  style={{
                    animationPlayState:
                      paused || !documentVisible ? "paused" : "running",
                  }}
                >
                  <Swing
                    angle={paused ? 0 : 3}
                    originX="50%"
                    originY="0px"
                    className="h-full w-full"
                  >
                    {renderItem(item, index, isClone)}
                  </Swing>
                </div>
              </li>
            );
          }),
        )}
      </ul>
    </div>
  );
}
