import type { EyebrowPillProps } from "../../types";

const dotColors = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

export function EyebrowPill({
  id,
  label,
  showDots = true,
  className = "",
}: EyebrowPillProps) {
  return (
    <div
      className={`inline-flex h-9 items-center gap-[10px] rounded-full border border-[rgba(17,17,17,0.15)] bg-white py-0 pr-4 pl-3 ${className}`}
    >
      {showDots ? (
        <span aria-hidden="true" className="flex items-center gap-1">
          {dotColors.map((color) => (
            <span
              key={color}
              className="h-[6px] w-[6px] rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </span>
      ) : null}
      <p
        id={id}
        className="m-0 font-mono text-[15px] font-medium text-[#111111]"
      >
        {label}
      </p>
    </div>
  );
}
