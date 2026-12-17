import Image from "next/image";
import type { MediaPhoto } from "../../data/mediaHome";

const curveSteps = 80;

function makeBandClipPath() {
  const points: string[] = [];

  for (let step = 0; step <= curveSteps; step += 1) {
    const progress = step / curveSteps;
    const top = 12 + 10 * Math.sin(Math.PI * progress);
    points.push(`${(progress * 100).toFixed(2)}% ${top.toFixed(2)}%`);
  }

  for (let step = curveSteps; step >= 0; step -= 1) {
    const progress = step / curveSteps;
    const top = 12 + 10 * Math.sin(Math.PI * progress);
    points.push(`${(progress * 100).toFixed(2)}% ${(100 - top).toFixed(2)}%`);
  }

  return `polygon(${points.join(", ")})`;
}

const bandClipPath = makeBandClipPath();

export function HeroBand({ photos }: { photos: MediaPhoto[] }) {
  if (photos.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Featured GDGOC community photos"
      aria-roledescription="carousel"
      className="relative mt-9 h-[260px] overflow-hidden sm:h-[420px]"
      style={{ clipPath: bandClipPath }}
    >
      <div className="media-band-track absolute left-0 top-0 flex h-full w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex h-full shrink-0 gap-1.5"
          >
            {photos.map((photo) => (
              <div
                key={`${copy}-${photo.src}`}
                className="relative h-full w-[34vw] shrink-0"
              >
                <Image
                  src={photo.src}
                  alt={copy === 0 ? photo.alt : ""}
                  fill
                  priority={copy === 0}
                  sizes="34vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
