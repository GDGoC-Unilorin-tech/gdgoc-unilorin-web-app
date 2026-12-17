import type { ShapeName, ShapeSpec } from "../types";
import { organicPath } from "../lib/organicShape";

export const shapeSpecs: Record<ShapeName, ShapeSpec> = {
  bloom: {
    lobes: 9,
    amp: 0.075,
    phase: 0,
    jLobes: 3,
    jAmp: 0.03,
    jPhase: 1.1,
  },
  cloud: {
    lobes: 5,
    amp: 0.12,
    phase: 0.4,
    jLobes: 7,
    jAmp: 0.035,
    jPhase: 2.0,
    sy: 0.95,
    rotate: 15,
  },
  pebble: {
    lobes: 2,
    amp: 0.07,
    phase: 0.6,
    jLobes: 3,
    jAmp: 0.025,
    jPhase: 0.3,
    sx: 0.92,
    rotate: -25,
  },
  squircle: {
    lobes: 3,
    amp: 0.035,
    phase: 0.5,
    jLobes: 5,
    jAmp: 0.015,
    jPhase: 0.7,
    n: 4,
  },
};

export const shapePaths = Object.fromEntries(
  Object.entries(shapeSpecs).map(([name, spec]) => [name, organicPath(spec)]),
) as Record<ShapeName, string>;

export const shapePolygons = Object.fromEntries(
  Object.entries(shapePaths).map(([name, path]) => {
    const points = [...path.matchAll(/[ML]\s(-?\d+\.\d+)\s(-?\d+\.\d+)/g)].map(
      ([, x, y]) => `${Number(x) * 100}% ${Number(y) * 100}%`,
    );
    return [name, points.join(", ")];
  }),
) as Record<ShapeName, string>;
