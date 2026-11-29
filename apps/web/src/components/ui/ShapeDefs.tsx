import { shapePaths } from "../../data/shapes";

export function ShapeDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute" }}
    >
      <defs>
        {Object.entries(shapePaths).map(([name, path]) => (
          <clipPath
            key={name}
            id={`shape-${name}`}
            clipPathUnits="objectBoundingBox"
          >
            <path d={path} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}
