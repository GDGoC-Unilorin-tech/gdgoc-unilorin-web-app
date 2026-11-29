import type { CSSProperties } from "react";
import { badgeLayout } from "../../data/badgeLayout";
import type { TeamBadgeProps } from "../../types";
import { BadgeFooter } from "../ui/BadgeFooter";
import { BadgePortrait } from "../ui/BadgePortrait";
import { BadgeShape } from "../ui/BadgeShape";
import { NeckTag } from "../ui/NeckTag";

export function TeamBadge({
  member,
  neckTagSrc,
  logoSrc,
  priority = false,
  className = "",
}: TeamBadgeProps) {
  const style: CSSProperties & { "--badge-w": string; "--u": string } = {
    "--badge-w": "var(--team-badge-w)",
    "--u": `calc(var(--badge-w) / ${badgeLayout.cardW})`,
    height: `calc(${badgeLayout.neckTag.height} * var(--u))`,
  };

  return (
    <article
      aria-label={`${member.name}, ${member.role}`}
      className={`relative block w-[var(--badge-w)] select-none ${className}`}
      style={style}
    >
      <NeckTag src={neckTagSrc} logoSrc={logoSrc} />
      <div
        className="absolute left-0 z-10 w-[var(--badge-w)]"
        style={{
          top: `calc(${badgeLayout.cardTop} * var(--u))`,
          height: `calc(${badgeLayout.cardH} * var(--u))`,
        }}
      >
        <BadgePortrait
          src={member.photo.src}
          alt={member.photo.alt}
          objectPosition={member.photo.objectPosition}
          priority={priority}
        />
        <BadgeShape src={member.shape.src} scale={member.shape.scale} />
        <BadgeFooter
          name={member.name}
          role={member.role}
          signature={member.signature}
          date={member.date}
          dateTime={member.dateTime}
        />
      </div>
    </article>
  );
}
