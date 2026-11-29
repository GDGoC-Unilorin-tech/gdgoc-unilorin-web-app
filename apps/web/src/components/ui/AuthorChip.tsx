import type { AuthorChipProps } from "../../types";
import { MonoText } from "./MonoText";

export function AuthorChip({
  name,
  role,
  photo,
  className = "",
}: AuthorChipProps) {
  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-4 ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        width={68}
        height={68}
        loading="lazy"
        decoding="async"
        className="h-[68px] w-[68px] shrink-0 rounded-full object-cover [object-position:center_20%] max-[639px]:h-14 max-[639px]:w-14"
      />
      <MonoText className="!text-center !text-[20px] !leading-[1.3] !text-[rgba(17,17,17,0.78)] max-[639px]:!text-[14px]">
        {name}, {role}
      </MonoText>
    </div>
  );
}
