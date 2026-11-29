"use client";

import { ResourceRow } from "../cards/ResourceRow";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { ResourcesHubProps } from "../../types";

export function ResourcesHub({
  id = "resources",
  title,
  subtitle,
  items,
  className = "",
}: ResourcesHubProps) {
  const { ref, isInView, isObserving } = useInView<HTMLElement>(0.2);
  const prefersReducedMotion = useReducedMotion();
  const isVisible = prefersReducedMotion || !isObserving || isInView;

  function getRevealStyle(delay: number) {
    return {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(16px)",
      transition: prefersReducedMotion
        ? "none"
        : "opacity 500ms ease-out, transform 500ms ease-out",
      transitionDelay: prefersReducedMotion ? "0ms" : `${delay}ms`,
    };
  }

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`bg-white py-14 md:py-20 ${className}`}
    >
      <Container>
        <div style={getRevealStyle(0)}>
          <SectionHeading
            id={`${id}-heading`}
            as="h2"
            title={title}
            subtitle={subtitle}
            subtitleSize="lg"
          />
        </div>

        <ul
          role="list"
          className="mt-8 border-t border-[rgba(17,17,17,0.14)] md:mt-12"
        >
          {items.map((item, index) => (
            <ResourceRow
              key={item.id}
              {...item}
              index={index}
              style={getRevealStyle((index + 1) * 80)}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
