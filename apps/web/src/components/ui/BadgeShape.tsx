import { badgeLayout } from "../../data/badgeLayout";
import type { BadgeShapeProps } from "../../types";

export function BadgeShape({ src, scale, className = "" }: BadgeShapeProps) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={badgeLayout.shapeAssetWidth}
      height={badgeLayout.shapeAssetWidth}
      draggable={false}
      className={`pointer-events-none absolute z-20 max-w-none select-none ${className}`}
      style={{
        left: `calc(${badgeLayout.shapeAnchor.x} * var(--u))`,
        top: `calc(${badgeLayout.shapeAnchor.y} * var(--u))`,
        width: `calc(var(--badge-w) * ${scale})`,
        height: "auto",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}
