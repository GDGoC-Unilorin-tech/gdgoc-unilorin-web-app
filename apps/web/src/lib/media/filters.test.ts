import { describe, expect, it } from "vitest";
import {
  buildFilterHref,
  filterMedia,
  formatDuration,
  getFilterOptions,
  parseSelection,
} from "./filters";
import { sampleImages, sampleVideos } from "./sample-data";

const options = getFilterOptions(sampleImages);

describe("getFilterOptions", () => {
  it("lists years newest first", () => {
    expect(options.years).toEqual([2026, 2025]);
  });

  it("lists each programme once, most recent first", () => {
    expect(options.programmes.map((p) => p.name)).toEqual([
      "DevFest Ilorin",
      "Build with AI",
      "Career Fest",
    ]);
  });
});

describe("parseSelection", () => {
  it("reads a valid year and programme", () => {
    const params = new URLSearchParams("year=2025&programme=build-with-ai");
    expect(parseSelection(params, options)).toEqual({
      year: 2025,
      programme: "build-with-ai",
    });
  });

  it("ignores missing and unknown values", () => {
    expect(parseSelection(new URLSearchParams(""), options)).toEqual({});
    expect(
      parseSelection(new URLSearchParams("year=1999&programme=nope"), options),
    ).toEqual({});
  });
});

describe("filterMedia", () => {
  it("returns everything when nothing is selected", () => {
    expect(filterMedia(sampleImages, {})).toHaveLength(sampleImages.length);
  });

  it("filters by year", () => {
    const result = filterMedia(sampleVideos, { year: 2026 });
    expect(result.map((v) => v.id)).toEqual([
      "vid-devfest-core-team",
      "vid-devfest-audience",
    ]);
  });

  it("combines year and programme", () => {
    const result = filterMedia(sampleImages, {
      year: 2025,
      programme: "build-with-ai",
    });
    expect(result.map((i) => i.id)).toEqual([
      "img-bwai-signpost",
      "img-bwai-community",
    ]);
  });

  it("returns nothing when the combination has no media", () => {
    expect(
      filterMedia(sampleImages, { year: 2026, programme: "career-fest" }),
    ).toEqual([]);
  });
});

describe("buildFilterHref", () => {
  it("returns the bare path when nothing is selected", () => {
    expect(buildFilterHref("/media/images", {})).toBe("/media/images");
  });

  it("adds only the selected filters", () => {
    expect(buildFilterHref("/media/images", { year: 2025 })).toBe(
      "/media/images?year=2025",
    );
    expect(
      buildFilterHref("/media/videos", {
        year: 2026,
        programme: "career-fest",
      }),
    ).toBe("/media/videos?year=2026&programme=career-fest");
  });
});

describe("formatDuration", () => {
  it("formats seconds as minutes and seconds", () => {
    expect(formatDuration(40)).toBe("0:40");
    expect(formatDuration(61)).toBe("1:01");
    expect(formatDuration(82)).toBe("1:22");
  });

  it("adds hours for long recordings", () => {
    expect(formatDuration(3723)).toBe("1:02:03");
  });
});
