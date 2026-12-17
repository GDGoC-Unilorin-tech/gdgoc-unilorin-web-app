import { describe, expect, it } from "vitest";
import {
  programmeFromEntry,
  resizeThumbnail,
  titleFromFileName,
  toMediaItems,
  type ApiEntry,
  type ApiMediaFile,
} from "./api";

const entry: ApiEntry = {
  id: "6f1c2a9e-8d54-4c1b-9a3e-1b2c3d4e5f60",
  title: "DevFest 2025",
  date: "2025-11-15",
  year: 2025,
  category: "Event",
  description: "Annual developer festival.",
  driveFolderUrl: "https://drive.google.com/drive/folders/abc",
  tags: ["devfest"],
  featured: false,
};

function file(overrides: Partial<ApiMediaFile>): ApiMediaFile {
  return {
    id: "file-1",
    name: "photo-01.png",
    mimeType: "image/png",
    kind: "image",
    size: 340544,
    modifiedTime: "2026-10-15T13:01:33.319Z",
    viewUrl: "https://drive.google.com/file/d/file-1/view",
    previewUrl: "https://drive.google.com/file/d/file-1/preview",
    thumbnailUrl: "https://drive.google.com/thumbnail?id=file-1&sz=w400",
    ...overrides,
  };
}

describe("programmeFromEntry", () => {
  it("drops a trailing year so editions share one programme", () => {
    expect(programmeFromEntry({ title: "DevFest 2025" })).toEqual({
      slug: "devfest",
      name: "DevFest",
    });
    expect(programmeFromEntry({ title: "Build with AI - 2024" }).slug).toBe(
      "build-with-ai",
    );
    expect(programmeFromEntry({ title: "Career Fest (2026)" }).name).toBe(
      "Career Fest",
    );
  });

  it("keeps a title that has no year or is only a year", () => {
    expect(programmeFromEntry({ title: "Info Session" }).name).toBe(
      "Info Session",
    );
    expect(programmeFromEntry({ title: "2025" }).name).toBe("2025");
  });
});

describe("resizeThumbnail", () => {
  it("replaces the requested width", () => {
    expect(
      resizeThumbnail("https://drive.google.com/thumbnail?id=x&sz=w400", 1600),
    ).toBe("https://drive.google.com/thumbnail?id=x&sz=w1600");
  });

  it("leaves other URLs alone", () => {
    expect(resizeThumbnail("https://example.com/a.jpg", 800)).toBe(
      "https://example.com/a.jpg",
    );
  });
});

describe("titleFromFileName", () => {
  it("removes the extension and separators", () => {
    expect(titleFromFileName("opening-keynote_part 1.mp4")).toBe(
      "opening keynote part 1",
    );
  });
});

describe("toMediaItems", () => {
  it("splits files into photos and videos and skips the rest", () => {
    const { images, videos } = toMediaItems(entry, [
      file({}),
      file({ id: "file-2", name: "recap.mp4", kind: "video" }),
      file({ id: "file-3", name: "episode.mp3", kind: "audio" }),
      file({ id: "file-4", name: "slides.pdf", kind: "document" }),
    ]);

    expect(images).toHaveLength(1);
    expect(videos).toHaveLength(1);
    expect(images[0]).toMatchObject({
      id: "file-1",
      kind: "image",
      year: 2025,
      programme: { slug: "devfest", name: "DevFest" },
      alt: "DevFest 2025: photo 01",
      src: "https://drive.google.com/thumbnail?id=file-1&sz=w800",
      fullSrc: "https://drive.google.com/thumbnail?id=file-1&sz=w1600",
      downloadUrl: "https://drive.google.com/uc?export=download&id=file-1",
    });
    expect(images[0].width).toBeUndefined();
    expect(videos[0]).toMatchObject({
      id: "file-2",
      title: "recap",
      embedUrl: "https://drive.google.com/file/d/file-1/preview",
      href: "https://drive.google.com/file/d/file-1/view",
    });
    expect(videos[0].durationSeconds).toBeUndefined();
  });

  it("keeps a photo's size only when both sides are known", () => {
    const { images } = toMediaItems(entry, [
      file({ width: 4000, height: 6000 }),
      file({ id: "file-2", width: 4000, height: null }),
    ]);

    expect(images[0]).toMatchObject({ width: 4000, height: 6000 });
    expect(images[1].width).toBeUndefined();
  });
});
