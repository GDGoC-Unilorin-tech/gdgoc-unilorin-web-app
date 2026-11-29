import type { HeroImage, HeroProps } from "../../types";
import Image from "next/image";
import {
  bottomRowImages as defaultBottomRowImages,
  heroDescription,
  heroTitle,
  topRowImages as defaultTopRowImages,
} from "../../data/hero";
import { Container } from "../ui/Container";
import { DecorShape } from "../ui/DecorShape";
import { EdgeFade } from "../ui/EdgeFade";
import { Marquee } from "../ui/Marquee";

export interface GalleryTileProps {
  image: HeroImage;
  index: number;
  row: "top" | "bottom";
}

export function GalleryTile({ image, index, row }: GalleryTileProps) {
  return (
    <div
      className={`group relative shrink-0 overflow-hidden rounded-[2px] ${
        row === "top"
          ? "aspect-[1/0.97] w-[clamp(140px,19vw,260px)]"
          : "aspect-[4/5] w-[clamp(110px,14vw,200px)]"
      }`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={
          row === "top"
            ? "(min-width: 1369px) 260px, (min-width: 768px) 19vw, 140px"
            : "(min-width: 1429px) 200px, (min-width: 768px) 14vw, 110px"
        }
        loading={index < 4 ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
          index % 4 === 3 ? "grayscale" : ""
        }`}
      />
    </div>
  );
}

export function Hero({
  title = heroTitle,
  description = heroDescription,
  topRowImages = defaultTopRowImages,
  bottomRowImages = defaultBottomRowImages,
  topSpeed = 45,
  bottomSpeed = 38,
  className = "",
}: HeroProps) {
  return (
    <section
      id="top"
      className={`w-full pb-8 pt-12 sm:pb-10 sm:pt-16 ${className}`}
      aria-labelledby="hero-title"
    >
      <Container>
        <h1
          id="hero-title"
          className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-ink"
        >
          {title}
        </h1>
        <p className="mt-4 max-w-[28ch] font-mono text-base leading-[1.4] text-neutral-700">
          {description}
        </p>
      </Container>

      <div className="relative mt-9 flex flex-col gap-7 sm:mt-10 sm:gap-8">
        <div className="relative">
          <Marquee direction="right" speed={topSpeed} gap={20}>
            {topRowImages.map((image, index) => (
              <GalleryTile
                key={`${image.src}-${index}`}
                image={image}
                index={index}
                row="top"
              />
            ))}
          </Marquee>
          <EdgeFade color="black" />
        </div>
        <div className="relative">
          <Marquee direction="left" speed={bottomSpeed} gap={18} offset={-32}>
            {bottomRowImages.map((image, index) => (
              <GalleryTile
                key={`${image.src}-${index}`}
                image={image}
                index={index}
                row="bottom"
              />
            ))}
          </Marquee>
          <EdgeFade color="black" />
        </div>

        <DecorShape
          shape="clover"
          color="#34A853"
          size={40}
          float
          className="left-[clamp(140px,23vw,300px)] top-[-18px] z-10 max-md:scale-[0.7]"
        />
        <DecorShape
          shape="pill"
          color="#FBBC04"
          size={56}
          rotate={-30}
          float
          floatDelay={0.7}
          className="right-12 top-[42%] z-10 max-md:right-6 max-md:scale-[0.7]"
        />
        <DecorShape
          shape="scallop"
          color="#4285F4"
          size={44}
          float
          floatDelay={1.3}
          className="bottom-[-12px] left-[clamp(180px,30vw,390px)] z-10 max-md:scale-[0.7]"
        />
      </div>
    </section>
  );
}
