import { mediaRoutes } from "../lib/media/routes";
import { gdgPhoto } from "./gdgPhotos";

// Content of the media archive landing page, taken from the design. The
// photos are the community's full-size photos (the design's own placeholders
// are too small for these sections); the workshops, events and upcoming dates
// are sample entries until the archive API provides them.

export type MediaPhoto = { src: string; alt: string };

export const heroPillPhoto = gdgPhoto(17);

export const heroBandPhotos: MediaPhoto[] = [
  {
    src: gdgPhoto(17),
    alt: "Community members posing together at Careerfest",
  },
  { src: gdgPhoto(12), alt: "Students working together at computers" },
  { src: gdgPhoto(1), alt: "Students filling the auditorium at Careerfest" },
  { src: gdgPhoto(2), alt: "A speaker addressing students at a GDGOC event" },
  { src: gdgPhoto(4), alt: "An auditorium prepared for a community event" },
  {
    src: gdgPhoto(6),
    alt: "A mentor helping students during a learning activity",
  },
  { src: gdgPhoto(10), alt: "Two community members at an event" },
  {
    src: gdgPhoto(11),
    alt: "Two community members smiling together at an event",
  },
];

export const momentPhotos: MediaPhoto[] = [
  { src: gdgPhoto(24), alt: "Students sharing a table at a community event" },
  { src: gdgPhoto(13), alt: "A speaker presenting at Careerfest" },
  { src: gdgPhoto(16), alt: "Attendees posing together at Careerfest" },
  { src: gdgPhoto(20), alt: "Attendees posing together at Careerfest" },
  { src: gdgPhoto(19), alt: "Community members holding signs at Careerfest" },
];

export type MediaFormat = {
  title: string;
  description: string;
  action: string;
  /** Missing while the format is not open yet. */
  href?: string;
  art: "photo" | "video" | "podcast" | "document";
  photo?: MediaPhoto;
};

export const mediaFormats: MediaFormat[] = [
  {
    title: "Images",
    description: "Photos from every programme",
    action: "Browse images",
    href: mediaRoutes.images,
    art: "photo",
    photo: { src: gdgPhoto(17), alt: "Community members posing together" },
  },
  {
    title: "Videos",
    description: "Recaps, talks and sessions",
    action: "Watch videos",
    href: mediaRoutes.videos,
    art: "video",
    photo: { src: gdgPhoto(2), alt: "A speaker addressing students" },
  },
  {
    title: "Podcasts",
    description: "Episodes and recordings",
    action: "Listen to podcasts",
    art: "podcast",
  },
  {
    title: "Docs",
    description: "Reports, slides and files (.docx)",
    action: "Open documents",
    art: "document",
  },
];

export type MediaHighlight = { title: string; meta: string; photo: MediaPhoto };

export const workshops: MediaHighlight[] = [
  {
    title: "Gemini workshop",
    meta: "6 Nov 2026 · Photos & video",
    photo: {
      src: gdgPhoto(6),
      alt: "A mentor helping students during a learning activity",
    },
  },
  {
    title: "Cloud workshop",
    meta: "6 Nov 2026 · Photos",
    photo: { src: gdgPhoto(12), alt: "Students working together at computers" },
  },
  {
    title: "Vibe coding workshop",
    meta: "7 Nov 2026 · Photos & video",
    photo: {
      src: gdgPhoto(32),
      alt: "Participants collaborating around a table",
    },
  },
];

export const archiveEvents: MediaHighlight[] = [
  {
    title: "DevFest Ilorin 2026",
    meta: "6th – 7th Nov 2026 · Innovation Hub Ilorin",
    photo: { src: gdgPhoto(34), alt: "Students gathered in an auditorium" },
  },
  {
    title: "Build with AI",
    meta: "2025 · University of Ilorin",
    photo: { src: gdgPhoto(25), alt: "Community members discussing a project" },
  },
  {
    title: "Career Fest Tech Summit",
    meta: "2025 · University of Ilorin",
    photo: {
      src: gdgPhoto(1),
      alt: "Students filling the auditorium at Careerfest",
    },
  },
];

export type UpcomingEvent = {
  day: string;
  month: string;
  title: string;
  meta: string;
};

export const upcomingEvents: UpcomingEvent[] = [
  {
    day: "12",
    month: "DEC",
    title: "Campus Hack Night",
    meta: "Student hackathon · University of Ilorin",
  },
  {
    day: "16",
    month: "JAN",
    title: "Android Study Jam",
    meta: "Hands-on workshop · Sample date",
  },
  {
    day: "TBC",
    month: "2027",
    title: "Build with AI 2027",
    meta: "Annual flagship · Date to be announced",
  },
];
