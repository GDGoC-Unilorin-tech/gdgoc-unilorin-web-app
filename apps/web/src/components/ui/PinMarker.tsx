import type { PinMarkerProps } from "../../types";

export function PinMarker({
  color,
  length = 34,
  dotSize = 24,
  stringColor = "#111111",
  stringWidth = 6,
  tilt = 3,
  className = "",
}: PinMarkerProps) {
  const travelX = Math.tan((tilt * Math.PI) / 180) * length;
  const width = dotSize + Math.abs(travelX) + stringWidth;
  const dotX = stringWidth / 2 + dotSize / 2 + Math.abs(travelX);
  const stringStartX = dotX - travelX;
  const height = length + dotSize;

  return (
    <svg
      aria-hidden="true"
      focusable={false}
      className={`pointer-events-none absolute top-0 ${className}`}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
    >
      <circle
        cx={dotX}
        cy={length + dotSize / 2}
        r={dotSize / 2}
        fill={color}
      />
      <path
        d={`M ${stringStartX} -2 L ${dotX} ${length + dotSize * 0.25}`}
        stroke={stringColor}
        strokeWidth={stringWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
