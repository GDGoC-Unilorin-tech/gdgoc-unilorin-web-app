"use client";

import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { CTABannerProps } from "../../types";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { DecorShape } from "../ui/DecorShape";
import { MonoText } from "../ui/MonoText";
import { PromoBanner } from "../ui/PromoBanner";
import { TiltedPhotoPair } from "../ui/TiltedPhotoPair";

const sectionSpacing = "py-10 min-[900px]:pt-16 min-[900px]:pb-12";

export function CTABanner({
  id = "join",
  title,
  description,
  cta,
  images,
  background = "#4285F4",
  className = "",
}: CTABannerProps) {
  const { ref, isInView } = useInView<HTMLElement>(0.2);
  const prefersReducedMotion = useReducedMotion();
  const revealContent =
    isInView && !prefersReducedMotion ? "animate-cta-banner-reveal" : "";
  const revealMedia =
    isInView && !prefersReducedMotion ? "animate-cta-media-reveal" : "";

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`bg-white ${sectionSpacing} ${className}`}
    >
      <Container className="!max-w-[1264px]">
        <PromoBanner
          background={background}
          radius={20}
          mediaSide="right"
          media={
            <div className={`ml-auto w-full max-w-[460px] ${revealMedia}`}>
              <TiltedPhotoPair
                images={images}
                frameColor="#E6F4EA"
                blobColor="#A8DAB5"
                blobOpacity={1}
                decor={
                  <>
                    <DecorShape
                      shape="star4"
                      color="#EA4335"
                      size="16%"
                      rotate={-12}
                      float
                      floatDelay={0}
                      className="left-[-3%] top-[14%]"
                    />
                    <DecorShape
                      shape="burst"
                      color="#FBBC04"
                      size="14%"
                      rotate={0}
                      float
                      floatDelay={1.5}
                      className="right-[-1%] top-[30%]"
                    />
                  </>
                }
              />
            </div>
          }
        >
          <div className={revealContent}>
            <h2
              id={`${id}-heading`}
              className="max-w-[520px] text-[clamp(1.75rem,3.1vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-white"
            >
              {title}
            </h2>
            <MonoText
              as="p"
              className="mt-3 block max-w-[36ch] text-[clamp(0.9375rem,1.9vw,1.5rem)] !leading-[1.25] !text-[rgba(255,255,255,0.92)]"
            >
              {description}
            </MonoText>
            <Button
              href={cta.href}
              variant="dark"
              size="lg"
              className="mt-8 !bg-black hover:!bg-[#202124] focus-visible:!outline-white focus-visible:!outline-offset-[3px]"
            >
              {cta.label}
            </Button>
          </div>
        </PromoBanner>
      </Container>
    </section>
  );
}
