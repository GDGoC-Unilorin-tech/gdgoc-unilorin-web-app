import { navCta } from "./nav";
import type { CTABannerProps } from "../types";
import { gdgPhoto } from "./gdgPhotos";

export const ctaData = {
  title: "New to tech? We are here for you.",
  description:
    "Become a part of our community and connect with like mind in tech.",
  cta: {
    label: "Join our community",
    // TODO: replace with the real community join link
    href: navCta.href,
  },
  images: [
    {
      src: gdgPhoto(10),
      alt: "Two GDGOC members smiling and posing at an event",
    },
    {
      src: gdgPhoto(11),
      alt: "A GDGOC member in a hijab posing beside a teammate",
    },
  ],
} satisfies Pick<CTABannerProps, "title" | "description" | "cta" | "images">;
