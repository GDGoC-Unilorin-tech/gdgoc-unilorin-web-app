import type { WhatWeDoProps } from "../types";

export const whatWeDoData: Omit<WhatWeDoProps, "id" | "className"> = {
  title: "What we do.",
  subtitle: "Train → Build → Compete",
  items: [
    {
      id: "train",
      title: "Train",
      description:
        "Practical workshops, study groups, mentorship, and guided learning.",
      pinColor: "#EA4335",
    },
    {
      id: "build",
      title: "Build",
      description:
        "Collaborative products, community solutions, and open-source contributions.",
      pinColor: "#4285F4",
    },
    {
      id: "compete",
      title: "Compete",
      description:
        "Hackathons, technical challenges, and room to demonstrate your skills.",
      pinColor: "#34A853",
    },
  ],
};
