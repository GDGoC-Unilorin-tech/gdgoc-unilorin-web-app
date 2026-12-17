import Image from "next/image";
import type { ShapedPhotoProps } from "../../types";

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
          clipPath: `url(#shape-${shape})`,
          objectPosition,
        }}
      />
    </div>
  );
}
