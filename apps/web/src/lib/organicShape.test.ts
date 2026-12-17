import { describe, expect, it } from "vitest";
import { shapePaths, shapePolygons, shapeSpecs } from "../data/shapes";
import { organicPath } from "./organicShape";

describe("organicPath", () => {
  it("generates deterministic, normalized paths for every shape", () => {
    const paths = Object.values(shapePaths);

    expect(new Set(paths).size).toBe(paths.length);

    for (const [name, spec] of Object.entries(shapeSpecs)) {
      const path = organicPath(spec);
      const coordinates = [
        ...path.matchAll(/[ML]\s(-?\d+\.\d+)\s(-?\d+\.\d+)/g),
      ].map(([, x, y]) => [Number(x), Number(y)] as const);

      expect(path).toBe(shapePaths[name as keyof typeof shapeSpecs]);
      expect(coordinates).toHaveLength(160);
      expect(path.endsWith(" Z")).toBe(true);

      const xs = coordinates.map(([x]) => x);
      const ys = coordinates.map(([, y]) => y);
      const width = Math.max(...xs) - Math.min(...xs);
      const height = Math.max(...ys) - Math.min(...ys);

      expect(Math.max(width, height)).toBeCloseTo(1, 4);
      expect((Math.min(...xs) + Math.max(...xs)) / 2).toBeCloseTo(0.5, 4);
      expect((Math.min(...ys) + Math.max(...ys)) / 2).toBeCloseTo(0.5, 4);
    }
  });

  it("rejects sample counts that cannot form a closed shape", () => {
    expect(() => organicPath(shapeSpecs.bloom, 2)).toThrow(RangeError);
  });

  it("generates equally sampled polygons for smooth shape transitions", () => {
    const polygons = Object.values(shapePolygons);

    expect(polygons).toHaveLength(Object.keys(shapeSpecs).length);
    for (const polygon of polygons) {
      expect(polygon.split(", ")).toHaveLength(160);
    }
  });
});
