import Link from "next/link";
import { Suspense } from "react";
import { mediaRoutes, mediaTabs } from "../../lib/media/routes";
import { Container } from "../ui/Container";
import { MediaBrowser } from "./MediaBrowser";
import { MediaBrowserView, type MediaBrowserProps } from "./MediaBrowserView";

type MediaPageProps = MediaBrowserProps & {
  title: string;
  description: string;
  /** True when the API could not be reached. */
  unavailable?: boolean;
};

export function MediaPage({
  title,
  description,
  unavailable = false,
  ...browser
}: MediaPageProps) {
  return (
    <Container as="main" id="main-content" className="pb-16 pt-6">
      <nav aria-label="Breadcrumb" className="font-mono text-xs">
        <Link href={mediaRoutes.home} className="text-google-blue">
          Home
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href={mediaRoutes.archive} className="text-google-blue">
          Media
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-neutral-600">
          {title}
        </span>
      </nav>

      <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 text-xs text-neutral-600 sm:text-sm">{description}</p>

      <nav aria-label="Media type" className="mb-8 mt-6">
        <ul className="inline-flex gap-1 rounded-full border border-black/10 p-1 text-sm font-medium">
          {mediaTabs.map((tab) => {
            const active = tab.href === browser.basePath;
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-5 py-1.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue ${
                    active
                      ? "media-home-pill bg-ink text-white"
                      : "text-ink hover:bg-black/5"
                  }`}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {browser.items.length === 0 ? (
        <div className="media-panel rounded-2xl bg-neutral-100 px-6 py-12 text-center">
          <p className="font-heading font-bold text-ink">
            {unavailable
              ? `${title} could not be loaded right now.`
              : `No ${title.toLowerCase()} have been added yet.`}
          </p>
          {unavailable && (
            <p className="mt-2 text-xs text-neutral-600">
              Please try again in a minute.
            </p>
          )}
        </div>
      ) : (
        <Suspense fallback={<MediaBrowserView {...browser} selection={{}} />}>
          <MediaBrowser {...browser} />
        </Suspense>
      )}
    </Container>
  );
}
