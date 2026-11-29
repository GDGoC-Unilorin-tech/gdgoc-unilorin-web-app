"use client";

import { useRef, type CSSProperties } from "react";
import { useFitWidth } from "../../hooks/useFitWidth";
import type { FitWordmarkProps } from "../../types";

export function FitWordmark({
  text,
  color = "#4285F4",
  widthRatio = 0.92,
  fontFamily = "var(--font-outfit), Outfit, sans-serif",
  fontWeight = 400,
  className = "",
}: FitWordmarkProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  useFitWidth(ref, widthRatio);

  const style: CSSProperties = {
    color,
    fontFamily,
    fontSize: "9vw",
    fontWeight,
    fontSynthesis: "none",
  };

  return (
    <p
      ref={ref}
      aria-hidden="true"
      className={`m-0 block select-none whitespace-nowrap text-center leading-[0.8] tracking-[-0.02em] ${className}`}
      style={style}
    >
      {text}
    </p>
  );
}
