/** Paths for the media archive pages. Change them here only. */
export const mediaRoutes = {
  home: "/",
  archive: "/media",
  images: "/media/images",
  videos: "/media/videos",
} as const;

export const mediaTabs = [
  { label: "Images", href: mediaRoutes.images },
  { label: "Videos", href: mediaRoutes.videos },
] as const;
