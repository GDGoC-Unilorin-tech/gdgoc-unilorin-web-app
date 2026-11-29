import type { ShapeSpec } from "../types";

interface Point {
  x: number;
  y: number;
}

export function organicPath(spec: ShapeSpec, samples = 160): string {
  if (!Number.isInteger(samples) || samples < 3) {
    throw new RangeError("samples must be an integer of at least 3");
  }
  if (spec.n !== undefined && spec.n <= 0) {
    throw new RangeError("n must be greater than 0");
  }

  const {
    lobes,
    amp,
    phase,
    jLobes,
    jAmp,
    jPhase,
    n = 2,
    sx = 1,
    sy = 1,
    rotate = 0,
  } = spec;
  const rotation = (rotate * Math.PI) / 180;
  const cosRotation = Math.cos(rotation);
  const sinRotation = Math.sin(rotation);
  const points: Point[] = [];

  for (let i = 0; i < samples; i += 1) {
    const theta = (2 * Math.PI * i) / samples;
    const cosTheta = Math.cos(theta);
    const sinTheta = Math.sin(theta);
    const radius =
      1 +
      amp * Math.cos(lobes * (theta - phase)) +
      jAmp * Math.cos(jLobes * theta + jPhase);
    const baseX = Math.sign(cosTheta) * Math.abs(cosTheta) ** (2 / n);
    const baseY = Math.sign(sinTheta) * Math.abs(sinTheta) ** (2 / n);
    const x = baseX * radius * sx;
    const y = baseY * radius * sy;

    points.push({
      x: x * cosRotation - y * sinRotation,
      y: x * sinRotation + y * cosRotation,
    });
  }

  const minX = Math.min(...points.map(({ x }) => x));
  const maxX = Math.max(...points.map(({ x }) => x));
  const minY = Math.min(...points.map(({ y }) => y));
  const maxY = Math.max(...points.map(({ y }) => y));
  const width = maxX - minX;
  const height = maxY - minY;
  const scale = 1 / Math.max(width, height);

  return `${points
    .map(({ x, y }, index) => {
      const normalizedX = 0.5 + (x - (minX + maxX) / 2) * scale;
      const normalizedY = 0.5 + (y - (minY + maxY) / 2) * scale;
      const command = index === 0 ? "M" : "L";
      return `${command} ${normalizedX.toFixed(4)} ${normalizedY.toFixed(4)}`;
    })
    .join(" ")} Z`;
}
