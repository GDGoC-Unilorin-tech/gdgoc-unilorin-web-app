"use client";

import type { ReactNode } from "react";
import { useInView } from "../../hooks/useInView";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Position in a group; each step starts a little later. */
  index?: number;
};

/**
 * Slides its content up the first time it scrolls into view. Content is only
 * hidden once the browser reports it is off screen, so it stays visible
 * without JavaScript.
 */
export function Reveal({ children, className = "", index = 0 }: RevealProps) {
  const { ref, isInView, isObserving } = useInView<HTMLDivElement>(0.1);
  const hidden = isObserving && !isInView;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: hidden ? undefined : `${index * 90}ms` }}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        hidden ? "translate-y-8 opacity-0" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
