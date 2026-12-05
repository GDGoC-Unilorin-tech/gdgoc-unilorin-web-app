import type { Metadata } from "next";
import { MediaPage } from "../../../components/media/MediaPage";
import { mediaRoutes } from "../../../lib/media/routes";
import { sampleImages } from "../../../lib/media/sample-data";

export const metadata: Metadata = {
  title: "Images | GDGOC Unilorin Media",
  description:
    "Photos from GDGOC University of Ilorin programmes, by year and programme.",
};

export default function ImagesPage() {
  return (
    <MediaPage
      kind="images"
      title="Images"
      description="Every photo, by year and programme. Tap a filter to try it."
      basePath={mediaRoutes.images}
      items={sampleImages}
    />
  );
}
