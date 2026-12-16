"use client";

import { useSearchParams } from "next/navigation";
import { getFilterOptions, parseSelection } from "../../lib/media/filters";
import { MediaBrowserView, type MediaBrowserProps } from "./MediaBrowserView";

/** Filters the media from the URL query. Render inside a Suspense boundary. */
export function MediaBrowser(props: MediaBrowserProps) {
  const searchParams = useSearchParams();
  if (!searchParams) {
    return <MediaBrowserView {...props} selection={{}} />;
  }
  const selection = parseSelection(searchParams, getFilterOptions(props.items));

  return <MediaBrowserView {...props} selection={selection} />;
}
