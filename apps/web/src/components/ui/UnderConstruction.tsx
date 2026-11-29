import { MonoText } from "./MonoText";
import type { UnderConstructionProps } from "../../types";

export function UnderConstruction({
  label = "Under construction",
  background = "#34A853",
  xColor = "#FFFFFF",
  textColor = "#111111",
  rounded = 0,
  minHeight = "clamp(220px, 38vw, 480px)",
  xOverText = true,
  className = "",
}: UnderConstructionProps) {
  const minHeightValue =
    typeof minHeight === "number" ? `${minHeight}px` : minHeight;

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        backgroundColor: background,
        borderRadius: `${rounded}px`,
        minHeight: minHeightValue,
      }}
    >
      <MonoText
        as="p"
        size="base"
        className={`relative ${
          xOverText ? "z-0" : "z-10"
        } font-normal !text-[length:clamp(1rem,1.9vw,1.5rem)]`}
        style={{ color: textColor }}
      >
        {label}
      </MonoText>
      <svg
        aria-hidden="true"
        focusable={false}
        viewBox="0 0 100 100"
        className={`pointer-events-none absolute inset-y-0 left-1/2 h-full aspect-square -translate-x-1/2 ${
          xOverText ? "z-10" : "z-0"
        }`}
        style={{ height: "100%", width: "auto" }}
      >
        <line
          x1="-10"
          y1="-10"
          x2="110"
          y2="110"
          stroke={xColor}
          strokeWidth="6"
        />
        <line
          x1="110"
          y1="-10"
          x2="-10"
          y2="110"
          stroke={xColor}
          strokeWidth="6"
        />
      </svg>
    </div>
  );
}
