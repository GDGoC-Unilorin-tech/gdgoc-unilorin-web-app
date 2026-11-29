import type { CommunityImpactProps } from "../types";
import { gdgPhoto } from "./gdgPhotos";

export const impactData: Omit<
  CommunityImpactProps,
  "id" | "className" | "background" | "accentColor"
> = {
  title: "Community Impact.",
  highlight: "Growth you can feel.",
  accent: "feel.",
  description:
    "Our impact is reflected in the skills shared, projects started, opportunities unlocked, and students who come back to help someone else.",
  stats: [
    {
      id: "community",
      shape: "bloom",
      image: {
        src: gdgPhoto(21),
        alt: "A community member at a GDGOC event",
      },
      label: "COMMUNITY",
      text: "Students helping students move forward.",
      tone: {
        panel: "#E6F4EA",
        main: "#34A853",
        deep: "#188038",
        accentA: "#FBBC04",
        accentB: "#4285F4",
      },
    },
    {
      id: "practice",
      shape: "cloud",
      image: {
        src: gdgPhoto(22),
        alt: "A community member holding an event sign",
      },
      label: "PRACTICE",
      text: "Learning experiences built around doing.",
      tone: {
        panel: "#FCE8E6",
        main: "#EA4335",
        deep: "#C5221F",
        accentA: "#4285F4",
        accentB: "#FBBC04",
      },
    },
    {
      id: "opportunity",
      shape: "pebble",
      image: {
        src: gdgPhoto(23),
        alt: "A community member celebrating at an event",
      },
      label: "OPPORTUNITY",
      text: "Pathways from curiosity to real contribution.",
      tone: {
        panel: "#E8F0FE",
        main: "#4285F4",
        deep: "#1967D2",
        accentA: "#EA4335",
        accentB: "#FBBC04",
      },
    },
    {
      id: "achievement",
      shape: "squircle",
      image: {
        src: gdgPhoto(29),
        alt: "A GDGOC member at a community event",
      },
      label: "ACHIEVEMENT",
      text: "A culture that celebrates progress and courage.",
      tone: {
        panel: "#FEEFC3",
        main: "#FBBC04",
        deep: "#B06000",
        accentA: "#34A853",
        accentB: "#4285F4",
      },
    },
  ],
};
