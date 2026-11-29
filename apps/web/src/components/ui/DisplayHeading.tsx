import { EyebrowPill } from "./EyebrowPill";
import type { DisplayHeadingProps } from "../../types";

export function DisplayHeading({
  headingId,
  eyebrowId,
  eyebrow,
  title,
  accent,
  accentColor = "#C5221F",
  description,
  className = "",
}: DisplayHeadingProps) {
  const accentIndex = accent ? title.lastIndexOf(accent) : -1;

  return (
    <header className={`text-center ${className}`}>
      <EyebrowPill id={eyebrowId} label={eyebrow} />
      <h2
        id={headingId}
        className="mt-5 font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111111] text-balance"
      >
        {accentIndex < 0 ? (
          title
        ) : (
          <>
            {title.slice(0, accentIndex)}
            <span style={{ color: accentColor }}>
              {title.slice(accentIndex, accentIndex + accent!.length)}
            </span>
            {title.slice(accentIndex + accent!.length)}
          </>
        )}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-[560px] font-mono text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.6] text-[rgba(17,17,17,0.78)]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
