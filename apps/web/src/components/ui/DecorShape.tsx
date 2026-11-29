"use client";

import { useReducedMotion } from "../../hooks/useReducedMotion";

export interface DecorShapeProps {
  shape?: "clover" | "pill" | "scallop" | "star4" | "burst";
  color?: string;
  size?: number | string;
  rotate?: number;
  float?: boolean;
  floatDelay?: number;
  className?: string;
}

export function DecorShape({
  shape = "scallop",
  color = "#4285F4",
  size = 40,
  rotate = 0,
  float = false,
  floatDelay = 0,
  className = "",
}: DecorShapeProps) {
  const prefersReducedMotion = useReducedMotion();
  const floatStyle = float && !prefersReducedMotion ? "animate-float" : "";

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${floatStyle} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill={color}
      style={{
        transform: `rotate(${rotate}deg)`,
        animationDelay: `${floatDelay}s`,
      }}
    >
      {shape === "clover" && (
        <g>
          <circle cx="36" cy="36" r="25" />
          <circle cx="64" cy="36" r="25" />
          <circle cx="36" cy="64" r="25" />
          <circle cx="64" cy="64" r="25" />
        </g>
      )}
      {shape === "pill" && (
        <g transform="rotate(45 50 50)">
          <rect x="34" y="12" width="32" height="58" rx="16" />
          <rect x="34" y="42" width="32" height="46" rx="16" />
        </g>
      )}
      {shape === "scallop" && (
        <g>
          <circle cx="50" cy="50" r="27" />
          {Array.from({ length: 12 }, (_, index) => {
            const angle = (index / 12) * Math.PI * 2;
            return (
              <circle
                key={index}
                cx={Number((50 + Math.cos(angle) * 27).toFixed(6))}
                cy={Number((50 + Math.sin(angle) * 27).toFixed(6))}
                r="9"
              />
            );
          })}
        </g>
      )}
      {shape === "star4" && (
        <path d="M50 0 C54 30 70 46 100 50 C70 54 54 70 50 100 C46 70 30 54 0 50 C30 46 46 30 50 0 Z" />
      )}
      {shape === "burst" && (
        <g>
          {[0, 45, 90, 135].map((angle) => (
            <rect
              key={angle}
              x="42"
              y="4"
              width="16"
              height="92"
              rx="8"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
