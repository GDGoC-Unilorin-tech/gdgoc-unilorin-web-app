import type { Metadata } from "next";
import { MediaHome } from "../../components/media/MediaHome";

export const metadata: Metadata = {
  title: "Media Archive | GDGOC Unilorin",
  description:
    "Photos, videos, podcasts and workshops from the GDGOC University of Ilorin community.",
};

export default function MediaArchivePage() {
  return <MediaHome />;
}
