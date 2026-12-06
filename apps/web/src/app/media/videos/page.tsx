import type { Metadata } from "next";
import { MediaPage } from "../../../components/media/MediaPage";
import { loadArchiveMedia } from "../../../lib/media/load";
import { mediaRoutes } from "../../../lib/media/routes";

export const metadata: Metadata = {
  title: "Videos | GDGOC Unilorin Media",
  description:
    "Videos from GDGOC University of Ilorin programmes, by year and programme.",
};

export default async function VideosPage() {
  const media = await loadArchiveMedia();

  return (
    <MediaPage
      kind="videos"
      title="Videos"
      description="Every video, by year and programme. Tap a filter to try it."
      basePath={mediaRoutes.videos}
      items={media.videos}
      unavailable={media.source === "error"}
    />
  );
}
