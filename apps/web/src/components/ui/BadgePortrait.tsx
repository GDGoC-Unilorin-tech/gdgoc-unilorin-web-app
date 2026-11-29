import { badgeLayout } from "../../data/badgeLayout";
import type { BadgePortraitProps } from "../../types";

export function BadgePortrait({
  src,
  alt,
  objectPosition = "center 20%",
  grayscale = false,
  priority = false,
  className = "",
}: BadgePortraitProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={badgeLayout.portrait.diameter}
      height={badgeLayout.portrait.diameter}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`absolute left-1/2 z-10 max-w-none -translate-x-1/2 overflow-hidden rounded-full object-cover ${grayscale ? "grayscale" : ""} ${className}`}
      style={{
        top: `calc(${badgeLayout.portrait.top} * var(--u))`,
        width: `calc(${badgeLayout.portrait.diameter} * var(--u))`,
        height: `calc(${badgeLayout.portrait.diameter} * var(--u))`,
        objectPosition,
      }}
    />
  );
}
