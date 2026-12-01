"use client";

import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSwipe } from "../../hooks/useSwipe";
import type { FanCarouselProps } from "../../types";

function mod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

export function FanCarousel<T>({
  items,
  getKey,
  renderItem,
  position,
  onPositionChange,
  ariaLabel,
  getSlideLabel,
  tilt = 6,
  arc = 14,
  className = "",
}: FanCarouselProps<T>) {
  const prefersReducedMotion = useReducedMotion();
  const swipe = useSwipe({
    onSwipeLeft: () => onPositionChange(position + 1),
    onSwipeRight: () => onPositionChange(position - 1),
  });

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPositionChange(position - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onPositionChange(position + 1);
    }
  }

  const rootStyle: CSSProperties & {
    "--arc": number;
    "--tilt": number;
  } = {
    "--arc": arc,
    "--tilt": tilt,
    height: "calc(660 * var(--cu))",
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={swipe.onPointerDown}
      onPointerUp={swipe.onPointerUp}
      onPointerCancel={swipe.onPointerCancel}
      className={`relative w-full touch-pan-y overflow-x-clip overflow-y-visible [--cw:min(78vw,320px)] [--cu:calc(var(--cw)/416)] [--pitch-ratio:0.92] [--center-card-lift:0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] min-[640px]:[--cw:clamp(250px,36vw,340px)] min-[640px]:[--pitch-ratio:1.08] lg:[--cw:clamp(240px,23vw,420px)] lg:[--pitch-ratio:1.2] lg:[--center-card-lift:12] ${className}`}
      style={rootStyle}
    >
      {items.length > 0
        ? Array.from({ length: 7 }, (_, windowIndex) => {
            const offset = windowIndex - 3;
            const virtualIndex = position + offset;
            const index = mod(virtualIndex, items.length);
            const item = items[index];
            const isActive = offset === 0;
            const isExposed =
              items.length === 1
                ? isActive
                : offset >= -1 && offset <= items.length - 2;
            const isNeighbor = items.length > 1 && Math.abs(offset) === 1;
            const slideLabel =
              getSlideLabel?.(item, index, items.length) ??
              `${index + 1} of ${items.length}`;
            const itemKey = getKey(item);
            const distance = Math.abs(offset);

            const cardStyle: CSSProperties & {
              "--center-card": number;
              "--d": number;
            } = {
              "--center-card": Math.abs(offset) <= 1 ? 1 : 0,
              "--d": offset,
              position: "absolute",
              left: "50%",
              top: "calc(20 * var(--cu))",
              width: "var(--cw)",
              marginLeft: "calc(var(--cw) / -2)",
              transform:
                "translateX(calc(var(--d) * var(--cw) * var(--pitch-ratio))) translateY(calc((var(--d) * var(--d) * var(--arc) - var(--center-card) * var(--center-card-lift)) * var(--cu))) rotate(calc(var(--d) * var(--tilt) * 1deg))",
              zIndex: 10 - distance,
              opacity: distance >= 3 ? 0 : 1,
              pointerEvents: distance >= 3 ? "none" : "auto",
              transition: prefersReducedMotion
                ? "none"
                : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease",
              willChange: "transform",
            };

            return (
              <div
                key={virtualIndex}
                role="group"
                aria-roledescription="slide"
                aria-label={slideLabel}
                aria-current={isActive ? "true" : undefined}
                aria-hidden={!isExposed}
                inert={!isExposed}
                data-carousel-item-key={itemKey}
                className={`absolute ${isNeighbor ? "group cursor-pointer" : ""} ${isActive ? "impact-active-card-shadow" : ""}`}
                style={cardStyle}
              >
                {renderItem(item, {
                  index,
                  offset,
                  isActive,
                  total: items.length,
                })}
                {isNeighbor ? (
                  <button
                    type="button"
                    aria-label={`Go to ${slideLabel}`}
                    onClick={() => {
                      if (swipe.consumeClick()) return;
                      onPositionChange(position + offset);
                    }}
                    className="absolute inset-0 z-10 rounded-[calc(30*var(--cu))] bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  />
                ) : null}
              </div>
            );
          })
        : null}
    </div>
  );
}
