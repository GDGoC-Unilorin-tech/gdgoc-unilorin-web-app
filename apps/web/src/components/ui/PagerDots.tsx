import type { PagerDotsProps } from "../../types";

export function PagerDots({
  count,
  activeIndex,
  onSelect,
  getLabel = (index, total) => `Go to slide ${index + 1} of ${total}`,
  className = "",
}: PagerDotsProps) {
  return (
    <div
      role="group"
      aria-label="Testimonial navigation"
      className={`flex items-center justify-center gap-0 ${className}`}
    >
      {Array.from({ length: Math.max(0, count) }, (_, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={index}
            type="button"
            aria-label={getLabel(index, count)}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onSelect(index)}
            className="grid h-6 w-6 shrink-0 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full border-[1.5px] border-ink transition-colors duration-200 ${
                isActive ? "bg-ink" : "bg-transparent"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
