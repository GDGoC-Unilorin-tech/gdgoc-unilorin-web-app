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
  /** Larger version of `src`, used when the photo is opened. */
  fullSrc?: string;
  /** Where the media opens, for example its Google Drive link. */
  href?: string;
};

export type ImageItem = MediaBase & {
  kind: "image";
  alt: string;
  /** Missing when Drive does not know it; the photo is then cropped to 4:3. */
  width?: number;
  height?: number;
  /** Saves the original file instead of opening it. */
  downloadUrl?: string;
};

export type VideoItem = MediaBase & {
  kind: "video";
  /** Unknown for files from the API; the badge is then hidden. */
  durationSeconds?: number;
  /** Player address for an iframe. With it the video plays in a popup. */
  embedUrl?: string;
};

export type MediaItem = ImageItem | VideoItem;
