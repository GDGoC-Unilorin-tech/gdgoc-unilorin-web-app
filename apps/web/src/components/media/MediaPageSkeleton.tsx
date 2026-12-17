import { Container } from "../ui/Container";

const tileHeights = [260, 200, 320, 220, 300, 240, 280, 210, 330];

/** Shown while the Images or Videos page is loading. */
export function MediaPageSkeleton({ kind }: { kind: "images" | "videos" }) {
  return (
    <Container as="main" id="main-content" className="pb-16 pt-6">
      <p role="status" className="sr-only">
        Loading {kind}
      </p>
      <div aria-hidden="true">
        <div className="media-shimmer h-4 w-40 rounded-full" />
        <div className="media-shimmer mt-5 h-11 w-52 rounded-2xl" />
        <div className="media-shimmer mt-4 h-4 w-72 max-w-full rounded-full" />
        <div className="media-shimmer mb-8 mt-6 h-10 w-48 rounded-full" />
        {kind === "images" ? (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {tileHeights.map((height, index) => (
              <div
                key={index}
                style={{ height }}
                className="media-shimmer mb-4 break-inside-avoid rounded-2xl"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {tileHeights.slice(0, 6).map((_, index) => (
              <div key={index}>
                <div className="media-shimmer aspect-[2/1] rounded-2xl" />
                <div className="media-shimmer mt-3 h-4 w-3/4 rounded-full" />
              </div>
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
