export type Programme = {
  slug: string;
  name: string;
};

type MediaBase = {
  id: string;
  title: string;
  programme: Programme;
  year: number;
  /** Thumbnail or photo URL. A coloured placeholder is shown when missing. */
  src?: string;
  /** Where the media opens, for example its Google Drive link. */
  href?: string;
};

export type ImageItem = MediaBase & {
  kind: "image";
  alt: string;
  width: number;
  height: number;
};

export type VideoItem = MediaBase & {
  kind: "video";
  durationSeconds: number;
};

export type MediaItem = ImageItem | VideoItem;
