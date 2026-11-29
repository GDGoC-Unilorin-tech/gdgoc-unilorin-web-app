import type { ReactNode } from "react";
import { MonoText } from "./MonoText";

export interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: string;
  subtitleSize?: "base" | "lg";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  subtitleSize,
  align = "left",
  as: Heading = "h2",
  id,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <Heading
        id={id}
        className={`font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink ${
          align === "center" ? "text-center" : "text-left"
        }`}
      >
        {title}
      </Heading>
      {subtitle && (
        <MonoText
          as="p"
          size={
            subtitleSize === "base" || subtitleSize === "lg" ? "base" : "sm"
          }
          className={`mt-3 max-w-[46ch] ${
            subtitleSize === "lg"
              ? "!mt-[6px] !max-w-none !leading-[1.3] !text-[length:clamp(0.95rem,1.6vw,1.1875rem)] tracking-[0.05em] text-[#4A4A4A]"
              : ""
          } ${align === "center" ? "mx-auto text-center" : ""}`}
        >
          {subtitle}
        </MonoText>
      )}
    </div>
  );
}
