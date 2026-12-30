"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { badgeLayout } from "../../data/badgeLayout";
import type { TeamSectionProps } from "../../types";
import { useInView } from "../../hooks/useInView";
import { BandHeading } from "../ui/BandHeading";
import { DropMarquee } from "../ui/DropMarquee";
import { EdgeFade } from "../ui/EdgeFade";
import { MotionToggle } from "../ui/MotionToggle";
import { Container } from "../ui/Container";
import { TeamBadge } from "../cards/TeamBadge";

type TeamSectionStyle = CSSProperties & {
  "--team-badge-w-mobile": string;
  "--team-badge-w-tablet": string;
  "--team-badge-w-desktop": string;
};

export function TeamSection({
  id = "team",
  title,
  subtitle,
  members,
  neckTagSrc,
  logoSrc,
  speed = badgeLayout.defaultSpeed,
  className = "",
}: TeamSectionProps) {
  const { ref, isInView } = useInView<HTMLElement>(0.25);
  const [paused, setPaused] = useState(false);
  const sectionStyle: TeamSectionStyle = {
    "--team-badge-w-mobile": `${badgeLayout.cardWMobile}px`,
    "--team-badge-w-tablet": `${badgeLayout.cardWTablet}px`,
    "--team-badge-w-desktop": `${badgeLayout.cardW}px`,
  };

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative bg-white [--team-badge-w:var(--team-badge-w-mobile)] min-[640px]:[--team-badge-w:var(--team-badge-w-tablet)] lg:[--team-badge-w:var(--team-badge-w-desktop)] ${className}`}
      style={sectionStyle}
    >
      <BandHeading
        headingId={`${id}-heading`}
        title={title}
        subtitle={subtitle}
      />
      <div className="relative">
        <DropMarquee
          items={members}
          getKey={(member) => member.id}
          speed={speed}
          paused={paused}
          pauseOnHover={false}
          started={isInView}
          ariaLabel={`${title} members`}
          renderItem={(member, index, isClone) => (
            <TeamBadge
              member={member}
              neckTagSrc={neckTagSrc}
              logoSrc={logoSrc}
              priority={!isClone && index < 3}
            />
          )}
        />
        <EdgeFade color="white" className="team-edge-fade" />
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30">
          <Container className="!px-4">
            <div className="flex justify-end">
              <MotionToggle
                paused={paused}
                onToggle={() => setPaused((current) => !current)}
                className="pointer-events-auto"
              />
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
