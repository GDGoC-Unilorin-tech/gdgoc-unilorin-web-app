import type { ImageItem, Programme, VideoItem } from "./types";

// Sample entries and placeholder photos taken from the design. Replace with
// records from the archive API once the response format is agreed.

const devfest: Programme = { slug: "devfest-ilorin", name: "DevFest Ilorin" };
const buildWithAi: Programme = { slug: "build-with-ai", name: "Build with AI" };
const careerFest: Programme = { slug: "career-fest", name: "Career Fest" };

const photo = (name: string) => `/media/placeholders/${name}.jpg`;

// Tile sizes follow the design: a 350px column with a fixed height per photo.
const tileWidth = 350;

export const sampleImages: ImageItem[] = [
  {
    id: "img-bwai-signpost",
    kind: "image",
    title: "Build with AI 2025 opening",
    alt: "Build with AI 2025 opening",
    programme: buildWithAi,
    year: 2025,
    src: photo("build-with-ai-opening"),
    width: tileWidth,
    height: 300,
  },
  {
    id: "img-bwai-community",
    kind: "image",
    title: "Build with AI 2025 community",
    alt: "Build with AI 2025 community",
    programme: buildWithAi,
    year: 2025,
    src: photo("build-with-ai-community"),
    width: tileWidth,
    height: 200,
  },
  {
    id: "img-careerfest-desk",
    kind: "image",
    title: "Career Fest registration desk",
    alt: "Career Fest registration desk",
    programme: careerFest,
    year: 2025,
    src: photo("career-fest-registration-desk"),
    width: tileWidth,
    height: 260,
  },
  {
    id: "img-devfest-core-team",
    kind: "image",
    title: "DevFest Ilorin 2026 core team",
    alt: "DevFest Ilorin 2026 core team",
    programme: devfest,
    year: 2026,
    src: photo("devfest-core-team"),
    width: tileWidth,
    height: 190,
  },
  {
    id: "img-careerfest-hall",
    kind: "image",
    title: "Career Fest Tech Summit hall",
    alt: "Career Fest Tech Summit hall",
    programme: careerFest,
    year: 2025,
    src: photo("career-fest-hall"),
    width: tileWidth,
    height: 240,
  },
  {
    id: "img-careerfest-crew",
    kind: "image",
    title: "Career Fest group photo",
    alt: "Career Fest group photo",
    programme: careerFest,
    year: 2025,
    src: photo("career-fest-group-photo"),
    width: tileWidth,
    height: 300,
  },
  {
    id: "img-devfest-audience",
    kind: "image",
    title: "DevFest Ilorin 2026 audience",
    alt: "DevFest Ilorin 2026 audience",
    programme: devfest,
    year: 2026,
    src: photo("devfest-audience"),
    width: tileWidth,
    height: 220,
  },
];

export const sampleVideos: VideoItem[] = [
  {
    id: "vid-bwai-opening",
    kind: "video",
    title: "Build with AI 2025 opening recap",
    programme: buildWithAi,
    year: 2025,
    src: photo("build-with-ai-opening"),
    durationSeconds: 40,
  },
  {
    id: "vid-bwai-community",
    kind: "video",
    title: "Build with AI 2025 community recap",
    programme: buildWithAi,
    year: 2025,
    src: photo("build-with-ai-community"),
    durationSeconds: 47,
  },
  {
    id: "vid-careerfest-desk",
    kind: "video",
    title: "Career Fest registration desk recap",
    programme: careerFest,
    year: 2025,
    src: photo("career-fest-registration-desk"),
    durationSeconds: 54,
  },
  {
    id: "vid-devfest-core-team",
    kind: "video",
    title: "DevFest Ilorin 2026 core team recap",
    programme: devfest,
    year: 2026,
    src: photo("devfest-core-team"),
    durationSeconds: 61,
  },
  {
    id: "vid-careerfest-hall",
    kind: "video",
    title: "Career Fest Tech Summit hall recap",
    programme: careerFest,
    year: 2025,
    src: photo("career-fest-hall"),
    durationSeconds: 68,
  },
  {
    id: "vid-careerfest-group",
    kind: "video",
    title: "Career Fest group photo recap",
    programme: careerFest,
    year: 2025,
    src: photo("career-fest-group-photo"),
    durationSeconds: 75,
  },
  {
    id: "vid-devfest-audience",
    kind: "video",
    title: "DevFest Ilorin 2026 audience recap",
    programme: devfest,
    year: 2026,
    src: photo("devfest-audience"),
    durationSeconds: 82,
  },
];
