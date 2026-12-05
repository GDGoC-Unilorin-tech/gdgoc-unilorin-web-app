import type { Metadata } from "next";
import { MediaPage } from "../../../components/media/MediaPage";
import { mediaRoutes } from "../../../lib/media/routes";
import { sampleVideos } from "../../../lib/media/sample-data";

export const metadata: Metadata = {
  title: "Videos | GDGOC Unilorin Media",
  description:
    "Videos from GDGOC University of Ilorin programmes, by year and programme.",
};

export default function VideosPage() {
  return (
    <MediaPage
      kind="videos"
      title="Videos"
      description="Every video, by year and programme. Tap a filter to try it."
      basePath={mediaRoutes.videos}
      items={sampleVideos}
    />
  );
}
