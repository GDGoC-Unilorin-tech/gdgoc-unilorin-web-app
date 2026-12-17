"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CarouselControlsProps } from "../../types";

export function CarouselControls({
  count,
  activeIndex,
  onPrev,
  onNext,
  prevLabel = "Previous",
  nextLabel = "Next",
  className = "",
}: CarouselControlsProps) {
  return (
    <div
      role="group"
      aria-label="Carousel controls"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <button
        type="button"
        aria-label={prevLabel}
        onClick={onPrev}
        className="theme-dark-card flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(17,17,17,0.12)] bg-white text-ink transition-colors hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <ArrowLeft aria-hidden="true" focusable="false" size={20} />
      </button>
      <span aria-hidden="true" className="flex items-center gap-[6px]">
        {Array.from({ length: count }, (_, index) => {
          const isActive = index === activeIndex;

          return (
            <span
              key={index}
              className="h-2 rounded-full transition-[width] duration-[250ms]"
              style={{
                width: isActive ? 24 : 8,
                backgroundColor: isActive ? "#111111" : "rgba(17,17,17,0.3)",
              }}
            />
          );
        })}
      </span>
      <button
        type="button"
        aria-label={nextLabel}
        onClick={onNext}
        className="theme-dark-card flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(17,17,17,0.12)] bg-white text-ink transition-colors hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <ArrowRight aria-hidden="true" focusable="false" size={20} />
      </button>
    </div>
  );
}
