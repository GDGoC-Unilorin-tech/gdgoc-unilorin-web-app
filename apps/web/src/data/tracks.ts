import type { TechTracksProps } from "../types";

export const tracksData: Omit<TechTracksProps, "id" | "className"> = {
  title: "Tech Tracks",
  highlight: "Find your pathway.",
  description:
    "Explore the fields that interest you, then learn through sessions, projects, and peers who are growing too.",
  tracks: [
    {
      id: "software-development",
      title: "Software Development",
      description: "Build useful products for web, mobile and beyond.",
      color: "#4285F4",
      icon: "braces",
      href: "#",
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      description: "Explore intelligent systems and responsible AI.",
      color: "#34A853",
      icon: "brain",
      href: "#",
    },
    {
      id: "data-science",
      title: "Data Science",
      description: "Turn information into insight and action.",
      color: "#F9AB00",
      icon: "database",
      href: "#",
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity",
      description: "Learn to design safer, more resilient systems.",
      color: "#EA4335",
      icon: "shield",
      href: "#",
    },
    {
      id: "ui-ux",
      title: "UI/UX Design",
      description: "Create thoughtful experiences people enjoy using.",
      color: "#34A853",
      icon: "palette",
      href: "#",
    },
    {
      id: "cloud",
      title: "Cloud Computing",
      description: "Deploy, scale and manage modern applications.",
      color: "#4285F4",
      icon: "cloud",
      href: "#",
    },
  ],
};
