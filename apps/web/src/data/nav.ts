import type { CallToAction, NavLink } from "../types";

export const logoSrc = "/images/gdgoc-logo.svg";

export const navLinks: NavLink[] = [
  { label: "About us", href: "#about" },
  { label: "Tech tracks", href: "#tracks" },
  { label: "Events", href: "#events" },
  { label: "Media Archive", href: "#media-archive", comingSoon: true },
];

export const navCta: CallToAction = {
  label: "Join our community",
  href: "https://bit.ly/gdgoncunilorin",
};
