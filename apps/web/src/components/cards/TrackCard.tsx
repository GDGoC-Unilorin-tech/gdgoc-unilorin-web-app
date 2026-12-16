"use client";

import { ArrowRight } from "lucide-react";
import { Icon } from "../ui/Icon";
import { MonoText } from "../ui/MonoText";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { TrackCardProps } from "../../types";

export function TrackCard({
  id,
  title,
  description,
  color,
  icon,
  index,
  ctaLabel = "Explore Path",
  onOpen,
  className = "",
}: TrackCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const titleId = `track-${id}-title`;
  const shadowClass =
    "hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)] focus-within:shadow-[0_12px_28px_rgba(0,0,0,0.12)]";
  const interactionClass = prefersReducedMotion
    ? `transition-shadow duration-200 ${shadowClass}`
    : `transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 focus-within:-translate-y-1 ${shadowClass}`;

  return (
    <article
      aria-labelledby={titleId}
      className={`group relative aspect-[371/330] min-h-[280px] w-full rounded-[28px] max-[639px]:min-h-[260px] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink has-[:focus-visible]:ring-offset-2 ${interactionClass}`}
    >
      <div
        className={`theme-light-card absolute inset-0 flex flex-col rounded-[28px] border border-ink p-5 text-ink ${className}`}
        style={{ backgroundColor: color }}
      >
        <span
          aria-hidden="true"
          className="absolute top-[31px] right-[31px] font-mono text-[9px] leading-none text-ink/80"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <Icon name={icon} size={32} strokeWidth={1.75} className="mt-[52px]" />
        <h3
          id={titleId}
          className="mt-[34px] font-heading text-[17px] font-medium leading-[1.4] tracking-normal text-ink"
        >
          {title}
        </h3>
        <MonoText
          as="p"
          size="sm"
          className="mt-2 text-[14px] leading-[25px] text-ink/90"
        >
          {description}
        </MonoText>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-[10px] text-ink"
        >
          <MonoText as="span" size="sm" className="font-bold leading-normal">
            {ctaLabel}
          </MonoText>
          <ArrowRight
            focusable={false}
            size={14}
            strokeWidth={2}
            className={
              prefersReducedMotion
                ? "transition-none"
                : "transition-transform duration-200 group-hover:translate-x-1"
            }
          />
        </span>
      </div>
      <button
        type="button"
        aria-label={`${ctaLabel}: ${title}`}
        onClick={onOpen}
        className="absolute inset-0 z-10 cursor-pointer rounded-[28px] bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      />
    </article>
  );
}
