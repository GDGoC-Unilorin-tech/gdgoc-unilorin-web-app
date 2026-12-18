import type { ImageItem, Programme, VideoItem } from "./types";

/** An entry as returned by `GET /entries` (see the Media Archive API contract). */
export type ApiEntry = {
  id: string;
  title: string;
  date: string;
  year: number;
  category: "Event" | "Podcast" | "Workshop";
  description: string;
  driveFolderUrl: string;
  tags: string[];
  featured: boolean;
};

/** A file as returned by `GET /entries/:id/media`. */
export type ApiMediaFile = {
  id: string;
  name: string;
  mimeType: string;
  kind: "image" | "video" | "audio" | "document" | "other";
  size: number | null;
  modifiedTime: string | null;
  viewUrl: string;
  previewUrl: string;
  thumbnailUrl: string;
  /** Pixel size. Missing from API versions that do not send it yet. */
  width?: number | null;
  height?: number | null;
};

/**
 * The programme an entry belongs to: its title without the year, so
 * "DevFest 2025" and "DevFest 2024" share the "DevFest" filter.
 */
export function programmeFromEntry(entry: Pick<ApiEntry, "title">): Programme {
  const name =
    entry.title.replace(/[\s\-–—:,(]*\b(19|20)\d{2}\)?\s*$/, "").trim() ||
    entry.title.trim();
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "programme";
  return { slug, name };
}

/** Asks Drive for a wider thumbnail than the default 400px one. */
export function resizeThumbnail(url: string, width: number): string {
  return /([?&]sz=)w\d+/.test(url)
    ? url.replace(/([?&]sz=)w\d+/, `$1w${width}`)
    : url;
}

/** Drive's address that saves a file at its original quality. */
export function driveDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;
}

/** "opening-keynote_part 1.mp4" becomes "opening keynote part 1". */
export function titleFromFileName(name: string): string {
  const title = name
    .replace(/\.[a-z0-9]{2,5}$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return title || name;
}

/** Turns one entry's Drive files into the photos and videos the pages show. */
export function toMediaItems(
  entry: ApiEntry,
  files: ApiMediaFile[],
): { images: ImageItem[]; videos: VideoItem[] } {
  const programme = programmeFromEntry(entry);
  const images: ImageItem[] = [];
  const videos: VideoItem[] = [];

  for (const file of files) {
    const base = {
      id: file.id,
      title: titleFromFileName(file.name),
      programme,
      year: entry.year,
      href: file.viewUrl,
    };

    if (file.kind === "image") {
      images.push({
        ...base,
        kind: "image",
        alt: `${entry.title}: ${base.title}`,
        src: resizeThumbnail(file.thumbnailUrl, 800),
        fullSrc: resizeThumbnail(file.thumbnailUrl, 1600),
        downloadUrl: driveDownloadUrl(file.id),
        ...(file.width && file.height
          ? { width: file.width, height: file.height }
          : {}),
      });
    } else if (file.kind === "video") {
      videos.push({
        ...base,
        kind: "video",
        src: resizeThumbnail(file.thumbnailUrl, 800),
        embedUrl: file.previewUrl,
      });
    }
  }

  return { images, videos };
}
