import type { MediaItem, Programme } from "./types";

export type FilterSelection = {
  year?: number;
  programme?: string;
};

export type FilterOptions = {
  years: number[];
  programmes: Programme[];
};

type ParamReader = { get(name: string): string | null };

export function getFilterOptions(items: MediaItem[]): FilterOptions {
  const years = new Set<number>();
  const latestYear = new Map<string, number>();
  const programmes = new Map<string, Programme>();

  for (const item of items) {
    years.add(item.year);
    programmes.set(item.programme.slug, item.programme);
    latestYear.set(
      item.programme.slug,
      Math.max(item.year, latestYear.get(item.programme.slug) ?? 0),
    );
  }

  return {
    years: [...years].sort((a, b) => b - a),
    programmes: [...programmes.values()].sort(
      (a, b) =>
        latestYear.get(b.slug)! - latestYear.get(a.slug)! ||
        a.name.localeCompare(b.name),
    ),
  };
}

/** Reads the selection from the URL, ignoring values that match no option. */
export function parseSelection(
  params: ParamReader,
  options: FilterOptions,
): FilterSelection {
  const year = Number(params.get("year"));
  const programme = params.get("programme");

  return {
    year: options.years.includes(year) ? year : undefined,
    programme: options.programmes.some((p) => p.slug === programme)
      ? (programme ?? undefined)
      : undefined,
  };
}

export function filterMedia<T extends MediaItem>(
  items: T[],
  selection: FilterSelection,
): T[] {
  return items.filter(
    (item) =>
      (selection.year === undefined || item.year === selection.year) &&
      (selection.programme === undefined ||
        item.programme.slug === selection.programme),
  );
}

export function buildFilterHref(
  basePath: string,
  selection: FilterSelection,
): string {
  const params = new URLSearchParams();
  if (selection.year !== undefined) params.set("year", String(selection.year));
  if (selection.programme !== undefined)
    params.set("programme", selection.programme);

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = String(seconds % 60).padStart(2, "0");

  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}
