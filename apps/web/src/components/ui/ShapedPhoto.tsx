import Image from "next/image";
import type { ShapedPhotoProps } from "../../types";
import { shapePolygons } from "../../data/shapes";

export function ShapedPhoto({
  shape,
  src,
  alt,
  size,
  className = "",
  objectPosition = "center 25%",
}: ShapedPhotoProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={216}
        height={216}
        sizes="(min-width: 1024px) 216px, 60vw"
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
        style={{
          clipPath: `polygon(${shapePolygons[shape]})`,
          objectPosition,
          transition: "clip-path 700ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}
