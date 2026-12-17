"use client";

import { Pause, Play } from "lucide-react";
import type { MotionToggleProps } from "../../types";

export function MotionToggle({
  paused,
  onToggle,
  labelPause = "Pause team animation",
  labelPlay = "Play team animation",
  className = "",
}: MotionToggleProps) {
  const label = paused ? labelPlay : labelPause;
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={paused}
      onClick={onToggle}
      className={`theme-dark-card grid h-10 w-10 place-items-center rounded-full border border-[rgba(17,17,17,0.25)] bg-white text-ink transition-colors hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      <Icon aria-hidden="true" focusable={false} size={16} />
    </button>
  );
}
