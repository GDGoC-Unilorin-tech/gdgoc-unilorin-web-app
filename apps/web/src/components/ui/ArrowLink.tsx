"use client";

import { ArrowRight } from "lucide-react";
import { MonoText } from "./MonoText";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { ArrowLinkProps } from "../../types";

export function ArrowLink({
  label,
  href,
  srLabel,
  stretch = false,
  className = "",
}: ArrowLinkProps) {
  const prefersReducedMotion = useReducedMotion();
  const stretchClass = stretch
    ? "after:absolute after:inset-0 after:content-['']"
    : "";
  const arrowMotionClass = prefersReducedMotion
    ? "transition-none"
    : "transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1";

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-[10px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${stretchClass} ${className}`}
    >
      <MonoText as="span" size="sm" className="font-bold leading-normal">
        {label}
      </MonoText>
      {srLabel && <span className="sr-only">: {srLabel}</span>}
      <ArrowRight
        aria-hidden="true"
        focusable={false}
        size={14}
        strokeWidth={2}
        className={arrowMotionClass}
      />
    </a>
  );
}
