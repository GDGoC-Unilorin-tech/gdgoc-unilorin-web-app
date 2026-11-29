import { Quote } from "lucide-react";
import type { TestimonialSlideProps } from "../../types";
import { AuthorChip } from "../ui/AuthorChip";
import { Container } from "../ui/Container";

export function TestimonialSlide({
  quote,
  author,
  className = "",
}: TestimonialSlideProps) {
  return (
    <Container
      as="figure"
      className={`flex flex-col items-center text-center ${className}`}
    >
      <Quote
        aria-hidden="true"
        focusable="false"
        size={36}
        strokeWidth={2}
        className="shrink-0 text-ink"
      />
      <blockquote className="mx-auto mt-7 w-full max-w-[840px]">
        <p className="font-mono text-[clamp(1.75rem,4.6vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.04em] text-ink max-[639px]:leading-[1.15]">
          {quote}
        </p>
      </blockquote>
      <figcaption className="mt-6">
        <AuthorChip {...author} />
      </figcaption>
    </Container>
  );
}
