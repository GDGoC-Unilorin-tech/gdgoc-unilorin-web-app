import { badgeLayout } from "../../data/badgeLayout";
import type { NeckTagProps } from "../../types";

export function NeckTag({
  src,
  logoSrc,
  alt = "",
  className = "",
}: NeckTagProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={badgeLayout.neckTag.width}
        height={badgeLayout.neckTag.height}
        draggable={false}
        aria-hidden="true"
        className="absolute top-0 block max-w-none select-none"
        style={{
          left: `calc(${badgeLayout.strapOffset - badgeLayout.neckTag.cardLeft} * var(--u))`,
          top: `calc(${badgeLayout.strapOffset} * var(--u))`,
          width: `calc(${badgeLayout.neckTag.width} * var(--u))`,
          height: "auto",
          userSelect: "none",
          pointerEvents: "none",
        }}
      />
      {logoSrc && (
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          width={badgeLayout.neckTag.logoAssetWidth}
          height={badgeLayout.neckTag.logoAssetHeight}
          draggable={false}
          className="absolute max-w-none select-none"
          style={{
            left: "50%",
            top: `calc(${badgeLayout.cardTop + badgeLayout.neckTag.logoTop} * var(--u))`,
            width: `calc(${badgeLayout.neckTag.logoWidth} * var(--u))`,
            height: "auto",
            transform: "translateX(-50%)",
          }}
        />
      )}
    </div>
  );
}
