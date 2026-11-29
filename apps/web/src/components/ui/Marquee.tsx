"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export interface MarqueeProps {
  direction: "left" | "right";
  speed?: number;
  pauseOnHover?: boolean;
  gap?: number;
  offset?: number;
  className?: string;
  children: ReactNode;
}

export function Marquee({
  direction,
  speed = 40,
  pauseOnHover = true,
  gap = 20,
  offset = 0,
  className = "",
  children,
}: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackStyle = {
    animationDuration: `${speed}s`,
    translate: `${offset}px 0`,
  } satisfies CSSProperties;

  return (
    <div
      className={`w-full overflow-hidden ${className}`}
      aria-label="Scrolling image gallery"
    >
      <div
        className={`flex w-max ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"} ${
          pauseOnHover ? "hover:[animation-play-state:paused]" : ""
        } ${prefersReducedMotion ? "!animate-none" : ""}`}
        style={trackStyle}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex w-max shrink-0"
            style={{ gap: `${gap}px`, paddingRight: `${gap}px` }}
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
