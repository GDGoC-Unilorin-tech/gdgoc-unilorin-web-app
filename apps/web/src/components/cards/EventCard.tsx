"use client";

import { Play } from "lucide-react";
import { MonoText } from "../ui/MonoText";
import { PillButton } from "../ui/PillButton";
import { ThumbnailStrip } from "../ui/ThumbnailStrip";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { EventCardProps } from "../../types";

export function EventCard({
  id,
  title,
  description,
  cover,
  date,
  dateTime,
  href,
  linkLabel,
  gallery = [],
  onViewMoments,
  viewMomentsLabel = "View moments",
  className = "",
}: EventCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const titleId = `${id}-title`;
  const canViewMoments = gallery.length > 0 && onViewMoments !== undefined;
  const imageMotionClass = prefersReducedMotion
    ? ""
    : "transition-transform duration-[400ms] ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04]";

  return (
    <article aria-labelledby={titleId}>
      <div className={className}>
        <div className="group relative isolate aspect-[371/330] overflow-hidden rounded-[28px] bg-[#E8EAED]">
          <img
            src={cover.src}
            alt={cover.alt}
            width={742}
            height={660}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover ${imageMotionClass}`}
          />
          {canViewMoments && (
            <PillButton
              label={viewMomentsLabel}
              icon={<Play size={16} strokeWidth={2} fill="currentColor" />}
              ariaLabel={`${viewMomentsLabel} from ${title}`}
              ariaHasPopup="dialog"
              onClick={() => onViewMoments(id)}
              className="absolute top-4 right-[14px] z-10"
            />
          )}
          {gallery.length > 0 && (
            <ThumbnailStrip
              images={gallery}
              max={4}
              className="absolute bottom-[14px] left-1/2 -translate-x-1/2"
            />
          )}
        </div>
        <h3
          id={titleId}
          className="mt-3 font-heading text-xl font-medium leading-[1.4] tracking-normal text-ink"
        >
          {title}
        </h3>
        {date ? (
          <time
            dateTime={dateTime}
            className="mt-1 block font-mono text-sm text-neutral-700"
          >
            {date}
          </time>
        ) : null}
        <MonoText
          as="p"
          size="sm"
          className="mt-2 max-w-[53ch] !leading-[1.3] !text-[length:0.7rem] text-[#3C4043]"
        >
          {description}
        </MonoText>
        {href && linkLabel ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="mt-3 inline-flex rounded-sm font-mono text-sm text-ink underline underline-offset-4 hover:text-[#4285F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
          >
            {linkLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}
