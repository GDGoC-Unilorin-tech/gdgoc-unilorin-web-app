import { MonoText } from "../ui/MonoText";
import { PinMarker } from "../ui/PinMarker";
import { Swing } from "../ui/Swing";
import type { PinCardProps } from "../../types";

export function PinCard({
  id,
  title,
  description,
  pinColor,
  href,
  swingAngle = 3,
  className = "",
}: PinCardProps) {
  const titleId = `pin-card-${id}-title`;

  return (
    <Swing
      as="li"
      angle={swingAngle}
      originX="24px"
      originY="0px"
      className="h-full"
    >
      <article
        aria-labelledby={titleId}
        className="h-full min-h-[270px] rounded-[20px] transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
      >
        <div
          className={`relative flex h-full min-h-[270px] flex-col rounded-[20px] bg-cream px-4 pb-[88px] pt-[88px] ${className}`}
        >
          <PinMarker color={pinColor} length={40} className="left-2" />
          <h3
            id={titleId}
            className="font-heading text-xl font-bold tracking-[-0.01em] text-ink"
          >
            {href ? (
              <a
                href={href}
                className="after:absolute after:inset-0 after:rounded-[20px] after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <MonoText
            as="p"
            size="xs"
            className="mt-2 max-w-[30ch] leading-[1.45] text-[#3C3C3C]"
          >
            {description}
          </MonoText>
        </div>
      </article>
    </Swing>
  );
}
