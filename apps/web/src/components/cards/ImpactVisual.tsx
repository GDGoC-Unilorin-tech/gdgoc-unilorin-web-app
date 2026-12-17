import { DecorShape } from "../ui/DecorShape";
import { Icon } from "../ui/Icon";
import { ShapedPhoto } from "../ui/ShapedPhoto";
import type { ImpactVisualProps } from "../../types";
import { shapePolygons } from "../../data/shapes";

export function ImpactVisual(props: ImpactVisualProps) {
  const { shape, tone, echo = true, className = "" } = props;
  const photoSize = "calc(216 * var(--cu))";

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden ${className}`}
      style={{
        backgroundColor: tone.panel,
        borderRadius: "calc(22 * var(--cu))",
      }}
    >
      {props.image ? (
        <>
          {echo && (
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2"
              style={{
                width: photoSize,
                height: photoSize,
                backgroundColor: tone.main,
                clipPath: `polygon(${shapePolygons[shape]})`,
                transition: "clip-path 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                transform:
                  "translate(calc(-50% - 10 * var(--cu)), calc(-50% + 10 * var(--cu))) rotate(6deg)",
              }}
            />
          )}
          <ShapedPhoto
            shape={shape}
            src={props.image.src}
            alt={props.image.alt}
            size={photoSize}
            objectPosition={props.objectPosition}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
          style={{
            width: "calc(124 * var(--cu))",
            height: "calc(124 * var(--cu))",
            boxShadow: "0 6px 16px rgba(17,17,17,0.08)",
          }}
        >
          <Icon
            name={props.icon}
            size="calc(52 * var(--cu))"
            strokeWidth={1.5}
            className="shrink-0"
          />
        </div>
      )}
      <DecorShape
        shape="pill"
        color={tone.accentA}
        size="calc(64 * var(--cu))"
        rotate={-30}
        float={false}
        className="left-[calc(30*var(--cu))] top-[calc(36*var(--cu))]"
      />
      <DecorShape
        shape="clover"
        color={tone.accentB}
        size="calc(52 * var(--cu))"
        float={false}
        className="left-[calc(278*var(--cu))] top-[calc(270*var(--cu))]"
      />
    </div>
  );
}
