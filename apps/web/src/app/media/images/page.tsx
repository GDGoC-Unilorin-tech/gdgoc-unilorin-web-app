import type { Metadata } from "next";
import { MediaPage } from "../../../components/media/MediaPage";
import { loadArchiveMedia } from "../../../lib/media/load";
import { mediaRoutes } from "../../../lib/media/routes";

export const metadata: Metadata = {
  title: "Images | GDGOC Unilorin Media",
  description:
    "Photos from GDGOC University of Ilorin programmes, by year and programme.",
};

export default async function ImagesPage() {
  const media = await loadArchiveMedia();

  return (
    <MediaPage
      kind="images"
      title="Images"
      description="Every photo, by year and programme. Open one to see it large, or download it."
      basePath={mediaRoutes.images}
      items={media.images}
      unavailable={media.source === "error"}
    />
  );
}
