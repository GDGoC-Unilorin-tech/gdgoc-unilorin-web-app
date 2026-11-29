import type { FooterProps } from "../types";

export const footerData = {
  logoSrc: "/images/gdgoc-logo.svg",
  logoAlt: "Google Developer Groups On Campus, University of Ilorin",
  wordmark: "GDGOC UNILORIN",
  wordmarkFont: "var(--font-lilita-one), 'Lilita One', sans-serif",
  // TODO: point the track links to the real pages when they exist
  columns: [
    {
      id: "quick",
      heading: "Quick link",
      headingMaxWidth: "6ch",
      links: [
        { label: "About us", href: "#about" },
        { label: "Events", href: "#events" },
        { label: "Join us", href: "#join" },
      ],
    },
    {
      id: "tracks",
      heading: "Tracks",
      links: [
        { label: "Software development", href: "#tracks" },
        { label: "AI & Machine Learning", href: "#tracks" },
        { label: "Cybersecurity", href: "#tracks" },
        { label: "Cloud computing", href: "#tracks" },
        { label: "UI/UX design", href: "#tracks" },
        { label: "Data science", href: "#tracks" },
      ],
    },
    {
      id: "resources",
      heading: "Resources",
      links: [
        {
          label: "Beginner learning path",
          href: "https://gdgocunilorin.mintlify.app/",
        },
        {
          label: "Hands on tutorials",
          href: "https://gdgocunilorin.mintlify.app/",
        },
        {
          label: "Career & Opportunity hub",
          href: "https://gdgocunilorin.mintlify.app/",
        },
      ],
    },
  ],
} satisfies FooterProps;
