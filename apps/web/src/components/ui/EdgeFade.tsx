export interface EdgeFadeProps {
  color?: "cream" | "black" | "white";
  className?: string;
}

export function EdgeFade({ color = "cream", className = "" }: EdgeFadeProps) {
  const edgeClass =
    "pointer-events-none absolute inset-y-0 z-20 w-[clamp(2.5rem,8vw,6rem)]";
  const gradientColor =
    color === "black"
      ? "from-black/70 via-black/35"
      : color === "white"
        ? "from-white/70 via-white/35"
        : "from-cream/70 via-cream/35";

  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className={`${edgeClass} left-0 bg-gradient-to-r ${gradientColor} to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`${edgeClass} right-0 bg-gradient-to-l ${gradientColor} to-transparent`}
      />
    </div>
  );
}
