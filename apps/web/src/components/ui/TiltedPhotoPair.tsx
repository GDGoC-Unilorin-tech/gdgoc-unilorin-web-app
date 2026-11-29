"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { TiltedPhotoPairProps } from "../../types";

const PHOTO_SWAP_INTERVAL = 6000;

export function TiltedPhotoPair({
  images,
  frameColor = "#E6F4EA",
  blobColor = "#34A853",
  blobOpacity = 0.35,
  decor,
  className = "",
}: TiltedPhotoPairProps) {
  const prefersReducedMotion = useReducedMotion();
  const [frontIndex, setFrontIndex] = useState(1);
  const hoverMotion = prefersReducedMotion
    ? "transition-none"
    : "transition-transform duration-300 group-hover/pair:scale-[1.03] group-hover/pair:rotate-[-4deg]";
  const frontHoverMotion = prefersReducedMotion
    ? "transition-none"
    : "transition-transform duration-300 group-hover/pair:scale-[1.05] group-hover/pair:rotate-[2deg]";

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setFrontIndex((current) => (current === 0 ? 1 : 0));
    }, PHOTO_SWAP_INTERVAL);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <figure
      className={`group/pair relative aspect-[6/5] w-full max-w-[480px] overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] top-[7%] z-0 h-[82%] w-[76%] rounded-[43%_57%_61%_39%/47%_37%_63%_53%]"
        style={{ backgroundColor: blobColor, opacity: blobOpacity }}
      />

      {images.map((image, index) => {
        const isFront = frontIndex === index;

        return (
          <div
            key={image.src}
            className="absolute left-[4%] top-[12%] h-[82%] w-[66%]"
            style={{
              zIndex: isFront ? 20 : 10,
              transform: isFront
                ? "translate(65.15%, 4.88%) rotate(4deg)"
                : "rotate(-6deg) scaleX(0.94)",
              transition: prefersReducedMotion
                ? "none"
                : "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div
              className={`h-full w-full rounded-[28px] p-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] ${isFront ? frontHoverMotion : hoverMotion}`}
              style={{ backgroundColor: frameColor }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[22px] border-[6px] border-white">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    isFront
                      ? "(min-width: 1280px) 320px, (min-width: 1024px) 40vw, 66vw"
                      : "(min-width: 1280px) 300px, (min-width: 1024px) 40vw, 62vw"
                  }
                  loading="lazy"
                  decoding="async"
                  className="rounded-[16px] object-cover"
                />
              </div>
            </div>
          </div>
        );
      })}

      {decor && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
        >
          {decor}
        </div>
      )}
    </figure>
  );
}
