"use client";

import { useEffect, useState } from "react";
import { ImpactCard } from "../cards/ImpactCard";
import { CarouselControls } from "../ui/CarouselControls";
import { Container } from "../ui/Container";
import { DisplayHeading } from "../ui/DisplayHeading";
import { FanCarousel } from "../ui/FanCarousel";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { CommunityImpactProps } from "../../types";

function mod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

function sentenceCase(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

export function CommunityImpact({
  id = "impact",
  title,
  highlight,
  accent = "feel.",
  description,
  stats,
  background = "#F9AB00",
  accentColor = "#C5221F",
  className = "",
}: CommunityImpactProps) {
  const [position, setPosition] = useState(0);
  const { ref, isInView, isObserving } = useInView<HTMLElement>(0.2);
  const prefersReducedMotion = useReducedMotion();
  const isVisible = prefersReducedMotion || !isObserving || isInView;
  const activeIndex = stats.length ? mod(position, stats.length) : 0;
  const activeItem = stats[activeIndex];
  const activeLabel = activeItem ? sentenceCase(activeItem.label) : "";
  const slotShapes = [stats[0]?.shape, stats[1]?.shape, stats[2]?.shape];

  useEffect(() => {
    if (stats.length < 2) return;

    const timer = window.setInterval(() => {
      setPosition((current) => current + 1);
    }, 10_000);

    return () => window.clearInterval(timer);
  }, [stats.length]);

  const revealStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0)" : "translateY(24px)",
    transition: prefersReducedMotion
      ? "none"
      : "opacity 600ms ease-out, transform 600ms ease-out",
    transitionDelay: `${delay}ms`,
  });

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-eyebrow ${id}-heading`}
      className={`theme-light-card relative overflow-x-clip bg-[#F9AB00] pt-16 pb-16 sm:pt-24 sm:pb-[88px] ${className}`}
      style={{ backgroundColor: background }}
    >
      <Container>
        <div style={revealStyle()}>
          <DisplayHeading
            headingId={`${id}-heading`}
            eyebrowId={`${id}-eyebrow`}
            eyebrow={title}
            title={highlight}
            accent={accent}
            accentColor={accentColor}
            description={description}
          />
        </div>
      </Container>

      <div className="mt-10 sm:mt-16" style={revealStyle(100)}>
        <FanCarousel
          items={stats}
          getKey={(item) => item.id}
          position={position}
          onPositionChange={setPosition}
          ariaLabel="Community impact highlights"
          getSlideLabel={(item, index, total) =>
            `${index + 1} of ${total}: ${sentenceCase(item.label)}`
          }
          renderItem={(item, context) => {
            const slotIndex =
              context.offset < 0 ? 0 : context.offset > 0 ? 2 : 1;
            const shape = slotShapes[slotIndex] ?? item.shape;

            return (
              <ImpactCard
                {...item}
                shape={shape}
                index={context.index}
                total={context.total}
              />
            );
          }}
        />
      </div>

      <CarouselControls
        count={stats.length}
        activeIndex={activeIndex}
        onPrev={() => setPosition((current) => current - 1)}
        onNext={() => setPosition((current) => current + 1)}
        className="mt-6"
      />

      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Showing {stats.length ? activeIndex + 1 : 0} of {stats.length}
        {activeLabel ? `: ${activeLabel}` : ""}
      </span>
    </section>
  );
}
