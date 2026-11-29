"use client";

import { useRef, useState } from "react";
import type { AnimationEvent, CSSProperties, ElementType } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { SwingProps } from "../../types";

export function Swing({
  children,
  angle = 3,
  duration = 900,
  originX = "24px",
  originY = "0px",
  as = "div",
  className = "",
}: SwingProps) {
  const [isSwinging, setIsSwinging] = useState(false);
  const swingLock = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const Component: ElementType = as;
  const style: CSSProperties & { "--swing-angle": string } = {
    "--swing-angle": `${angle}deg`,
    animationDuration: `${duration}ms`,
    transformOrigin: `${originX} ${originY}`,
  };

  const startSwing = () => {
    if (prefersReducedMotion || swingLock.current) return;

    swingLock.current = true;
    setIsSwinging(true);
  };

  const finishSwing = (event: AnimationEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;

    swingLock.current = false;
    setIsSwinging(false);
  };

  return (
    <Component
      className={`${isSwinging ? "animate-swing will-change-transform" : ""} ${className}`}
      style={style}
      onPointerEnter={startSwing}
      onFocus={startSwing}
      onClick={startSwing}
      onAnimationEnd={finishSwing}
    >
      {children}
    </Component>
  );
}
