import { cacheLife } from "next/cache";
import { toMediaItems, type ApiEntry, type ApiMediaFile } from "./api";
import { sampleImages, sampleVideos } from "./sample-data";
import type { ImageItem, VideoItem } from "./types";

export type ArchiveMedia = {
  images: ImageItem[];
  videos: VideoItem[];
  /**
   * "api": loaded from the backend. "sample": no API address is set, so the
   * design's placeholders are shown. "error": the API could not be reached.
   */
  source: "api" | "sample" | "error";
};

const REQUEST_TIMEOUT_MS = 8000;

class ApiResponseError extends Error {
  constructor(
    readonly status: number,
    url: string,
  ) {
    super(`${status} from ${url}`);
    this.name = "ApiResponseError";
  }
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) throw new ApiResponseError(response.status, url);
  return (await response.json()) as T;
}

/**
 * Every photo and video in the archive, newest entry first.
 *
 * Set `NEXT_PUBLIC_API_URL` (for example `http://localhost:4000/api`) to read
 * from the backend. The result is cached for about a minute, matching the
 * API's own cache.
 */
export async function loadArchiveMedia(): Promise<ArchiveMedia> {
  "use cache";
  cacheLife("minutes");

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!baseUrl) {
    return { images: sampleImages, videos: sampleVideos, source: "sample" };
  }

  try {
    const entries = await getJson<ApiEntry[]>(`${baseUrl}/entries`);

    // An entry whose Drive folder cannot be opened is skipped, not fatal.
    const perEntry = await Promise.all(
      entries.map(async (entry) => {
        try {
          const files = await getJson<ApiMediaFile[]>(
            `${baseUrl}/entries/${encodeURIComponent(entry.id)}/media`,
          );
          return toMediaItems(entry, files);
        } catch (error) {
          if (
            error instanceof ApiResponseError &&
            (error.status === 404 || error.status === 422)
          ) {
            return { images: [], videos: [] };
          }
          throw error;
        }
      }),
    );

    return {
      images: perEntry.flatMap((entry) => entry.images),
      videos: perEntry.flatMap((entry) => entry.videos),
      source: "api",
    };
  } catch (error) {
    console.error("Media archive API request failed:", error);
    return { images: [], videos: [], source: "error" };
  }
}
