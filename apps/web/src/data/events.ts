import type { EventsSectionProps } from "../types";
import { gdgPhoto } from "./gdgPhotos";

export const eventsData: Omit<EventsSectionProps, "id" | "className"> = {
  title: "Events & Experiences",
  subtitle: "Catch up on our past and upcoming events GDGOC Unilorin",
  defaultTab: "upcoming",
  tabs: [
    {
      id: "past",
      label: "Past events",
      events: [
        {
          id: "careerfest-3",
          title: "Careerfest 3.0",
          description:
            "Our community came together to organize the careerfest 3.0 in 2023, this time on a larger scale.",
          cover: {
            src: gdgPhoto(1),
            alt: "Students filling the auditorium at Careerfest 3.0",
          },
          gallery: [
            {
              src: gdgPhoto(1),
              alt: "Students filling the auditorium at Careerfest 3.0",
            },
            {
              src: gdgPhoto(2),
              alt: "A speaker addressing students during Careerfest",
            },
            {
              src: gdgPhoto(3),
              alt: "Students listening to a speaker at a community event",
            },
            {
              src: gdgPhoto(4),
              alt: "The auditorium prepared for a community event",
            },
            {
              src: gdgPhoto(5),
              alt: "Speakers and attendees gathered near the stage",
            },
            {
              src: gdgPhoto(6),
              alt: "A mentor helping students during a learning activity",
            },
          ],
        },
        {
          id: "build-with-ai",
          title: "Build with AI",
          description:
            "We hosted the build with AI session in 2025, at the Ilorin Innovation hub, to strengthen techies with AI tools to build with/on.",
          cover: {
            src: gdgPhoto(12),
            alt: "Students working together at computers",
          },
          gallery: [
            {
              src: gdgPhoto(12),
              alt: "Students working together at computers",
            },
            {
              src: gdgPhoto(24),
              alt: "Students sharing a table at a community event",
            },
            {
              src: gdgPhoto(25),
              alt: "Community members discussing a project",
            },
            {
              src: gdgPhoto(27),
              alt: "Students talking together in a lounge",
            },
            {
              src: gdgPhoto(32),
              alt: "Participants collaborating around a table",
            },
            {
              src: gdgPhoto(34),
              alt: "Students gathered in an auditorium",
            },
          ],
        },
        {
          id: "careerfest-2026",
          title: "Careerfest 2026",
          description:
            "We hosted another version of the careerfest in 2026, but this time with a better approach, connecting talents to recruiters.",
          cover: {
            src: gdgPhoto(17),
            alt: "Attendees posing together at Careerfest 2026",
          },
          gallery: [
            {
              src: gdgPhoto(13),
              alt: "A speaker presenting at Careerfest",
            },
            {
              src: gdgPhoto(15),
              alt: "A speaker on stage at a community event",
            },
            {
              src: gdgPhoto(16),
              alt: "Attendees posing together at Careerfest",
            },
            {
              src: gdgPhoto(17),
              alt: "Community members posing together at Careerfest",
            },
            {
              src: gdgPhoto(19),
              alt: "Community members holding signs at Careerfest",
            },
            {
              src: gdgPhoto(20),
              alt: "Attendees posing together at Careerfest",
            },
          ],
        },
        {
          id: "builders-jam",
          title: "Builders Jam",
          description:
            "Launch your AI-powered portfolio with us at Builders Jam.",
          cover: {
            src: gdgPhoto(12),
            alt: "Students working together at computers at a GDGOC event",
          },
          date: "December 12, 2026",
          dateTime: "2026-12-12",
          href: "https://gdg.community.dev/events/details/google-gdg-on-campus-university-of-ilorin-ilorin-nigeria-presents-builders-jam-launch-your-ai-powered-portfolio/",
          linkLabel: "View event",
        },
      ],
    },
    {
      id: "upcoming",
      label: "Upcoming events",
      events: [
        {
          id: "meet-and-greet-2026",
          title: "Meet & Greet 2026",
          description:
            "Games, gist, laughter, and unexpected connections. Beyond the screens.",
          cover: {
            src: "/images/events/meetandgreet.jpeg",
            alt: "Meet & Greet 2026 event flyer with event details",
          },
          date: "December 18, 2026",
          dateTime: "2026-12-18",
        },
      ],
      emptyLabel: "Under construction",
    },
  ],
};
