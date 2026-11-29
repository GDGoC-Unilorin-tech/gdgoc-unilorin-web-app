import type { ResourcesHubProps } from "../types";

export const resourcesData: Omit<ResourcesHubProps, "id" | "className"> = {
  title: "Resources & Learning Hub",
  subtitle:
    "Start at your level, learn at your pace. Ask for help when you need it.",
  items: [
    {
      id: "beginner-paths",
      label: "START HERE",
      title: "Beginner learning paths",
      description:
        "Friendly, structured guides for taking your first steps in technology.",
      icon: "book-open",
      color: "#F9AB00",
      href: "https://gdgocunilorin.mintlify.app/",
    },
    {
      id: "hands-on-tutorials",
      label: "BUILD SKILLS",
      title: "Hands-on tutorials",
      description:
        "Practice with guided projects, documentation, and community exercises.",
      icon: "wrench",
      color: "#34A853",
      href: "https://gdgocunilorin.mintlify.app/",
    },
    {
      id: "career-hub",
      label: "GO FURTHER",
      title: "Career & opportunity hub",
      description:
        "Discover programs, competitions, scholarships, and ways to keep growing.",
      icon: "rocket",
      color: "#EA4335",
      href: "https://gdgocunilorin.mintlify.app/",
    },
  ],
};
