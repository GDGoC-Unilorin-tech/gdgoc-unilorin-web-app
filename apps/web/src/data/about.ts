import { createElement, Fragment } from "react";
import type { AboutSectionProps } from "../types";
import { gdgPhoto } from "./gdgPhotos";

export const aboutData: Omit<AboutSectionProps, "id" | "className"> = {
  title: createElement(
    Fragment,
    null,
    "More than a community.",
    createElement("br"),
    "A place to become.",
  ),
  description:
    "Whether you are writing your first line of code, refining your craft, designing your first interface, or looking for your next challenge, you can find guidance, collaborators, and room to grow here.",
  items: [
    {
      id: "mission",
      title: "Our mission",
      content:
        "Whether you are writing your first line of code, refining your craft, designing your first interface, we connect you with supportive mentors, collaborators, and hands-on opportunities to grow.",
    },
    {
      id: "vision",
      title: "Our vision",
      content:
        "We envision a campus where everyone can learn, build, and lead with technology.",
    },
    {
      id: "values",
      title: "Our values",
      content:
        "Curiosity, collaboration, and generosity shape the way we create and grow together.",
    },
  ],
  defaultOpenId: "mission",
  images: [
    {
      src: gdgPhoto(12),
      alt: "Students working together at computers",
    },
    {
      src: gdgPhoto(25),
      alt: "Community members discussing a project",
    },
  ],
};
