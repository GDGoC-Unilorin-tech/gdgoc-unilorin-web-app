"use client";

import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { CommunityVoicesProps } from "../../types";
import { TestimonialSlide } from "../cards/TestimonialSlide";
import { Container } from "../ui/Container";
import { MotionToggle } from "../ui/MotionToggle";
import { PagerDots } from "../ui/PagerDots";
import { SlideCarousel } from "../ui/SlideCarousel";

function mod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

export function CommunityVoices({
  id = "voices",
  title,
  testimonials,
  autoplay = true,
  interval = 7000,
  background = "#F9AB00",
  className = "",
}: CommunityVoicesProps) {
  const { ref, isInView } = useInView<HTMLElement>(0.2);
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pointerDown, setPointerDown] = useState(false);
  const activeIndex = testimonials.length
    ? mod(position, testimonials.length)
    : 0;
  const isInteracting = hovering || focused || pointerDown;
  const isAutoplayRunning =
    autoplay &&
    testimonials.length > 1 &&
    isInView &&
    documentVisible &&
    !paused &&
    !isInteracting &&
    !prefersReducedMotion;

  useEffect(() => {
    const updateVisibility = () =>
      setDocumentVisible(document.visibilityState === "visible");

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!isAutoplayRunning || interval <= 0) return;

    const timer = setTimeout(() => {
      setPosition((current) => current + 1);
    }, interval);

    return () => clearTimeout(timer);
  }, [interval, isAutoplayRunning, position]);

  const revealClass =
    isInView && !prefersReducedMotion ? "animate-fade-up" : "";

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`theme-light-card relative overflow-x-clip bg-amber pt-14 pb-12 sm:pt-[72px] sm:pb-16 ${className}`}
      style={{ backgroundColor: background }}
    >
      <h2
        id={`${id}-heading`}
        className={`text-center text-[clamp(1.75rem,3.1vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink ${revealClass}`}
      >
        {title}
      </h2>
      <div
        className={`mt-8 ${revealClass} [animation-delay:100ms]`}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onPointerDownCapture={() => setPointerDown(true)}
        onPointerUpCapture={() => setPointerDown(false)}
        onPointerCancelCapture={() => setPointerDown(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
      >
        <SlideCarousel
          items={testimonials}
          getKey={(item) => item.id}
          renderItem={(item) => <TestimonialSlide {...item} />}
          position={position}
          onPositionChange={setPosition}
          ariaLabel="Community voices"
          getSlideLabel={(item, index, total) =>
            `${item.author.name}'s testimonial, ${index + 1} of ${total}`
          }
          liveRegion={isAutoplayRunning ? "off" : "polite"}
        />
        {testimonials.length > 1 ? (
          <PagerDots
            count={testimonials.length}
            activeIndex={activeIndex}
            onSelect={(index) => {
              setPosition((current) => {
                const currentIndex = mod(current, testimonials.length);
                const forward = mod(index - currentIndex, testimonials.length);
                const delta =
                  forward > testimonials.length / 2
                    ? forward - testimonials.length
                    : forward;
                return current + delta;
              });
            }}
            className="mt-8"
          />
        ) : null}
      </div>
      {autoplay && testimonials.length > 1 ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-4">
          <Container className="flex justify-end">
            <MotionToggle
              paused={paused}
              onToggle={() => setPaused((current) => !current)}
              labelPause="Pause testimonials"
              labelPlay="Play testimonials"
              className="pointer-events-auto"
            />
          </Container>
        </div>
      ) : null}
    </section>
  );
}
