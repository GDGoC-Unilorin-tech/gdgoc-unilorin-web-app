import { Container } from "./Container";
import { MonoText } from "./MonoText";
import type { BandHeadingProps } from "../../types";

export function BandHeading({
  headingId,
  title,
  subtitle,
  background = "#FBBC04",
  className = "",
}: BandHeadingProps) {
  return (
    <header
      className={`theme-light-card relative z-20 py-7 ${className}`}
      style={{ backgroundColor: background }}
    >
      <Container>
        <h2
          id={headingId}
          className="font-heading text-[clamp(1.75rem,2.6vw,2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink"
        >
          {title}
        </h2>
        <MonoText
          as="p"
          size="xs"
          className="mt-1 !text-[clamp(0.7rem,1vw,0.8125rem)] !leading-[1.4] text-ink/85"
        >
          {subtitle}
        </MonoText>
      </Container>
    </header>
  );
}
