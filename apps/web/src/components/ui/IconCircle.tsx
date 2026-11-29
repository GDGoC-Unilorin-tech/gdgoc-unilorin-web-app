import { Icon } from "./Icon";
import type { IconCircleProps } from "../../types";

export function IconCircle({
  icon,
  color,
  size = 56,
  iconSize = 24,
  iconColor = "#111111",
  className = "",
}: IconCircleProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex aspect-square shrink-0 items-center justify-center rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        color: iconColor,
      }}
    >
      <Icon name={icon} size={iconSize} strokeWidth={1.5} />
    </span>
  );
}
