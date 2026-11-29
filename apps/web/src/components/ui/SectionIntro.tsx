import { MonoText } from "./MonoText";
import type { SectionIntroProps } from "../../types";

export function SectionIntro({
  headingId,
  title,
  highlight,
  description,
  highlightColor = "#111111",
  descriptionAlign = "center",
  className = "",
}: SectionIntroProps) {
  const alignmentClass =
    descriptionAlign === "center" ? "lg:items-center" : "lg:items-end";

  return (
    <header className={className}>
      <h2
        id={headingId}
        className="font-heading text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink"
      >
        {title}
      </h2>
      <div
        className={`mt-8 flex flex-col justify-between ${alignmentClass} lg:flex-row`}
      >
        <MonoText
          as="p"
          size="base"
          className="font-normal !leading-[1.1] !text-[length:clamp(2.25rem,4.7vw,3.75rem)] tracking-[0.05em] lg:whitespace-nowrap"
          style={{ color: highlightColor }}
        >
          {highlight}
        </MonoText>
        <p className="mt-4 max-w-[300px] font-mono text-sm leading-[1.75] text-[#5F6368] lg:mt-0 lg:mr-8">
          {description}
        </p>
      </div>
    </header>
  );
}
