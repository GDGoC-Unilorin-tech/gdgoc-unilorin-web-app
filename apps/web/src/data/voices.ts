import type { CommunityVoicesProps } from "../types";

export const voicesData = {
  title: "Community Voices",
  // TODO: replace these placeholder testimonials with real ones
  testimonials: [
    {
      id: "voice-1",
      quote:
        "The best part of this community is realizing you do not have to figure everything out alone.",
      author: {
        name: "Esther",
        role: "GDGOC Unilorin Co-Lead",
        photo: {
          src: "/images/Team/Esther.svg",
          alt: "Esther Adewoye",
        },
      },
    },
    {
      id: "voice-2",
      quote:
        "The best part of this community is realizing you do not have to figure everything out alone.",
      author: {
        name: "Esther",
        role: "GDGOC Unilorin Co-Lead",
        photo: {
          src: "/images/Team/Esther.svg",
          alt: "Esther Adewoye",
        },
      },
    },
    {
      id: "voice-3",
      quote:
        "The best part of this community is realizing you do not have to figure everything out alone.",
      author: {
        name: "Esther",
        role: "GDGOC Unilorin Co-Lead",
        photo: {
          src: "/images/Team/Esther.svg",
          alt: "Esther Adewoye",
        },
      },
    },
  ],
} satisfies Pick<CommunityVoicesProps, "title" | "testimonials">;
