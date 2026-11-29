"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { Container } from "../ui/Container";
import { PinCard } from "../cards/PinCard";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { WhatWeDoProps } from "../../types";

const staggerClasses = ["delay-0", "delay-[80ms]", "delay-[160ms]"] as const;

export function WhatWeDo({
  id = "what-we-do",
  title,
  subtitle,
  items,
  className = "",
}: WhatWeDoProps) {
  const { ref, isInView, isObserving } = useInView<HTMLElement>();
  const prefersReducedMotion = useReducedMotion();
  const headingId = `${id}-heading`;
  const isVisible = prefersReducedMotion || !isObserving || isInView;
  const revealClass = prefersReducedMotion
    ? "translate-y-0 opacity-100"
    : `transition-[opacity,transform] duration-500 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`;

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      className={`bg-white py-14 lg:py-20 ${className}`}
    >
      <Container>
        <SectionHeading
          id={headingId}
          as="h2"
          title={
            <span className="!text-[clamp(1.75rem,3vw,2.25rem)]">{title}</span>
          }
          subtitle={subtitle}
          className="[&_p]:mt-2 [&_p]:text-[13px] [&_p]:text-ink/80"
        />
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 items-stretch gap-8 px-1 py-1 md:grid-cols-3 md:gap-y-10 md:gap-x-[33px]"
        >
          {items.map((item, index) => (
            <PinCard
              key={item.id}
              {...item}
              className={`${revealClass} ${staggerClasses[index] ?? "delay-[160ms]"}`}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
