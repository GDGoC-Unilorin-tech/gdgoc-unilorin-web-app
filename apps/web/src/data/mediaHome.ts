import { mediaRoutes } from "../lib/media/routes";
import { gdgPhoto } from "./gdgPhotos";

// Content of the media archive landing page. The photos are the community's
// full-size photos, because the design's own placeholders are too small here.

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
  href: string;
  photo: MediaPhoto;
  /** Shows a play badge on the photo. */
  playable?: boolean;
};

export const mediaFormats: MediaFormat[] = [
  {
    title: "Images",
    description: "Photos from every programme",
    action: "Browse images",
    href: mediaRoutes.images,
    photo: { src: gdgPhoto(17), alt: "Community members posing together" },
  },
  {
    title: "Videos",
    description: "Recaps, talks and sessions",
    action: "Watch videos",
    href: mediaRoutes.videos,
    photo: { src: gdgPhoto(2), alt: "A speaker addressing students" },
    playable: true,
  },
];
