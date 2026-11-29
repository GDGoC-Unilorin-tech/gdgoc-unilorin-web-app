"use client";

import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import { useDragSwipe } from "../../hooks/useDragSwipe";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { SlideCarouselProps } from "../../types";

function mod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

type CarouselStyle = CSSProperties & {
  "--drag": string;
  "--drag-next": number;
  "--drag-prev": number;
  "--drag-progress": number;
  "--slide-transition": string;
};

type SlideStyle = CSSProperties & {
  "--d": number;
  "--neighbor-progress": string;
};

export function SlideCarousel<T>({
  items,
  getKey,
  renderItem,
  position,
  onPositionChange,
  ariaLabel,
  getSlideLabel,
  liveRegion = "polite",
  className = "",
}: SlideCarouselProps<T>) {
  const prefersReducedMotion = useReducedMotion();
  const swipe = useDragSwipe<HTMLDivElement>({
    enabled: items.length > 1,
    onStart: () => {
      const root = swipe.ref.current;
      if (!root) return;

      root.dataset.dragging = "true";
      root.style.setProperty("--slide-transition", "none");
    },
    onDrag: (dx) => {
      const root = swipe.ref.current;
      if (!root) return;

      const width = root.getBoundingClientRect().width;
      const progress = Math.min(Math.abs(dx) / Math.max(width * 0.25, 1), 1);
      root.style.setProperty("--drag", `${dx}px`);
      root.style.setProperty("--drag-progress", `${progress}`);
      root.style.setProperty("--drag-next", dx < 0 ? `${progress}` : "0");
      root.style.setProperty("--drag-prev", dx > 0 ? `${progress}` : "0");
    },
    onRelease: (dx) => {
      const root = swipe.ref.current;
      if (!root) return;

      const width = root.getBoundingClientRect().width;
      const threshold = Math.min(80, width * 0.15);
      root.dataset.dragging = "false";
      root.style.setProperty("--drag", "0px");
      root.style.setProperty("--drag-progress", "0");
      root.style.setProperty("--drag-next", "0");
      root.style.setProperty("--drag-prev", "0");
      root.style.setProperty(
        "--slide-transition",
        prefersReducedMotion
          ? "none"
          : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease",
      );

      if (threshold > 0 && Math.abs(dx) >= threshold) {
        onPositionChange(position + (dx < 0 ? 1 : -1));
      }
    },
  });
  const { ref: carouselRef } = swipe;

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (items.length <= 1) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPositionChange(position - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onPositionChange(position + 1);
    }
  }

  const rootStyle: CarouselStyle = {
    "--drag": "0px",
    "--drag-next": 0,
    "--drag-prev": 0,
    "--drag-progress": 0,
    "--slide-transition": prefersReducedMotion
      ? "none"
      : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease",
  };

  const offsets =
    items.length === 0 ? [] : items.length === 1 ? [0] : [-1, 0, 1];

  return (
    <div
      ref={carouselRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`relative left-1/2 grid w-screen -translate-x-1/2 overflow-x-clip touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink data-[dragging=true]:cursor-grabbing data-[dragging=true]:select-none ${className}`}
      style={rootStyle}
      data-dragging="false"
    >
      <div
        aria-live={liveRegion}
        aria-atomic="false"
        className="grid [grid-area:1/1]"
      >
        {offsets.map((offset) => {
          const virtualIndex = position + offset;
          const index = mod(virtualIndex, items.length);
          const item = items[index];
          const isActive = offset === 0;
          const label =
            getSlideLabel?.(item, index, items.length) ??
            `${index + 1} of ${items.length}`;
          const slideStyle: SlideStyle = {
            "--d": offset,
            "--neighbor-progress":
              offset < 0 ? "var(--drag-prev, 0)" : "var(--drag-next, 0)",
            transform: "translateX(calc(var(--d) * 100% + var(--drag, 0px)))",
            opacity: isActive ? 1 : "var(--neighbor-progress, 0)",
            transition: "var(--slide-transition)",
          };

          return (
            <div
              key={virtualIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={label}
              aria-current={isActive ? "true" : undefined}
              aria-hidden={!isActive}
              inert={!isActive}
              data-carousel-item-key={getKey(item)}
              className="pointer-events-none [grid-area:1/1]"
              style={slideStyle}
            >
              {renderItem(item, {
                index,
                isActive,
                total: items.length,
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
