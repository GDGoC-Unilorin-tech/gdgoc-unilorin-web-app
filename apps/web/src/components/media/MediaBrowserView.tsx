import Link from "next/link";
import {
  filterMedia,
  getFilterOptions,
  type FilterSelection,
} from "../../lib/media/filters";
import type { ImageItem, VideoItem } from "../../lib/media/types";
import { FilterBar } from "./FilterBar";
import { ImageGrid } from "./ImageGrid";
import { VideoGrid } from "./VideoGrid";

export type MediaBrowserProps = { basePath: string } & (
  | { kind: "images"; items: ImageItem[] }
  | { kind: "videos"; items: VideoItem[] }
);

const nouns = {
  images: { one: "photo", many: "photos" },
  videos: { one: "video", many: "videos" },
};

export function MediaBrowserView(
  props: MediaBrowserProps & { selection: FilterSelection },
) {
  const { basePath, selection } = props;
  const options = getFilterOptions(props.items);
  const noun = nouns[props.kind];
  const grid =
    props.kind === "images" ? (
      <ImageGrid items={filterMedia(props.items, selection)} />
    ) : (
      <VideoGrid items={filterMedia(props.items, selection)} />
    );
  const count = grid.props.items.length;

  return (
    <>
      <FilterBar basePath={basePath} options={options} selection={selection} />

      <p className="sr-only" role="status">
        {count} {count === 1 ? noun.one : noun.many} shown
      </p>

      <div className="mt-8">
        {count === 0 ? (
          <div className="media-panel rounded-2xl bg-neutral-100 px-6 py-12 text-center">
            <p className="font-heading font-bold text-ink">
              No {noun.many} match these filters.
            </p>
            <Link
              href={basePath}
              replace
              scroll={false}
              className="media-home-pill mt-4 inline-block rounded-full bg-ink px-5 py-2 text-sm font-medium text-white"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          grid
        )}
      </div>
    </>
  );
}
