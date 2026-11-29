import type { PromoBannerProps } from "../../types";

export function PromoBanner({
  background = "#4285F4",
  radius = 20,
  mediaSide = "right",
  media,
  children,
  className = "",
}: PromoBannerProps) {
  const contentOrder =
    mediaSide === "left" ? "order-1 min-[900px]:order-2" : "order-1";
  const mediaOrder =
    mediaSide === "left" ? "order-2 min-[900px]:order-1" : "order-2";
  const desktopColumns =
    mediaSide === "left"
      ? "min-[900px]:grid-cols-[auto_minmax(0,1fr)]"
      : "min-[900px]:grid-cols-[minmax(0,1fr)_auto]";
  const desktopPadding =
    mediaSide === "left"
      ? "min-[900px]:pl-6 min-[900px]:pr-11"
      : "min-[900px]:pl-11 min-[900px]:pr-6";

  return (
    <div
      className={`relative grid gap-8 overflow-hidden px-6 pt-8 pb-10 ${desktopColumns} min-[900px]:min-h-[410px] min-[900px]:items-center min-[900px]:gap-6 min-[900px]:py-12 ${desktopPadding} ${className}`}
      style={{ backgroundColor: background, borderRadius: radius }}
    >
      <div className={`min-w-0 ${contentOrder}`}>{children}</div>
      <div
        className={`relative mx-auto w-full max-w-[360px] min-[900px]:mx-0 min-[900px]:h-0 min-[900px]:w-[clamp(300px,40vw,480px)] min-[900px]:max-w-none ${mediaOrder}`}
      >
        <div className="min-[900px]:absolute min-[900px]:left-0 min-[900px]:top-1/2 min-[900px]:w-full min-[900px]:-translate-y-1/2">
          {media}
        </div>
      </div>
    </div>
  );
}
