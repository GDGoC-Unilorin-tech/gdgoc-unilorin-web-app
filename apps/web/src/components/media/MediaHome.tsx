import { Play } from "lucide-react";
import Link from "next/link";
import {
  heroBandPhotos,
  heroPillPhoto,
  mediaFormats,
  momentPhotos,
} from "../../data/mediaHome";
import { mediaRoutes } from "../../lib/media/routes";
import { Container } from "../ui/Container";
import { HeroBand } from "./HeroBand";
import { MediaThumbnail } from "./MediaThumbnail";
import { Reveal } from "./Reveal";

const darkPill =
  "media-home-pill inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue";

const sectionTitle =
  "font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl";

const sectionLead = "mt-3 text-sm text-neutral-600";

export function MediaHome() {
  return (
    <main id="main-content">
      <Container as="section" className="pt-9 text-center">
        <h1 className="mx-auto animate-fade-up font-heading text-4xl font-bold leading-tight tracking-tight text-ink sm:text-[54px] sm:leading-[1.25]">
          Our{" "}
          <span
            aria-hidden="true"
            className="mx-1 inline-block size-8 animate-float rounded-full bg-[#7BA5F9] align-middle sm:size-12"
          />{" "}
          moments, archived.
          <br />
          Every{" "}
          <i className="theme-light-card bg-google-yellow px-1.5 font-serif font-normal">
            story
          </i>
          , kept{" "}
          <span className="relative inline-block h-8 w-20 overflow-hidden rounded-full align-middle sm:h-12 sm:w-[122px]">
            <MediaThumbnail src={heroPillPhoto} alt="" sizes="122px" />
          </span>
        </h1>
        <p className="mx-auto mb-7 mt-3 max-w-[560px] animate-fade-up text-sm text-neutral-600 [animation-delay:120ms] sm:text-base">
          Photos and videos from the GDGOC University of Ilorin community.
        </p>
        <div className="animate-fade-up [animation-delay:240ms]">
          <Link href={mediaRoutes.images} className={`${darkPill} px-8 py-4`}>
            Explore the archive
          </Link>
        </div>
      </Container>

      <HeroBand photos={heroBandPhotos} />

      <section className="media-section bg-[#F3F4F6] py-14 sm:py-16">
        <Container className="text-center">
          <Reveal>
            <h2 className={sectionTitle}>Our Moments</h2>
            <p className={`${sectionLead} mx-auto max-w-[520px]`}>
              Build with AI, Career Fest and DevFest, kept in photos and video.
            </p>
          </Reveal>
          <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 sm:items-center sm:justify-center sm:overflow-visible">
            {momentPhotos.map((item, index) => (
              <li
                key={item.src}
                className="w-44 shrink-0 snap-center sm:w-auto sm:flex-1"
              >
                <Reveal index={index}>
                  <div
                    className={`group relative h-56 overflow-hidden rounded-3xl ${
                      index === 2
                        ? "sm:h-80"
                        : index % 2
                          ? "sm:h-64"
                          : "sm:h-52"
                    }`}
                  >
                    <MediaThumbnail
                      src={item.src}
                      alt={item.alt}
                      sizes="(min-width: 640px) 20vw, 176px"
                      zoom
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href={mediaRoutes.images} className={darkPill}>
              View all photos
            </Link>
          </div>
        </Container>
      </section>

      <section className="media-section bg-[#F1F5FF] py-14 sm:py-16">
        <Container>
          <Reveal>
            <h2 className={sectionTitle}>Browse Media</h2>
            <p className={sectionLead}>
              Pick a format. Filter by year and programme inside.
            </p>
          </Reveal>
          <ul className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {mediaFormats.map((format, index) => (
              <li key={format.title}>
                <Reveal index={index}>
                  <div className="group rounded-[22px] bg-white p-3.5 transition-shadow duration-300 hover:shadow-xl">
                    <div className="relative h-[200px] overflow-hidden rounded-2xl sm:h-[280px]">
                      <MediaThumbnail
                        src={format.photo.src}
                        alt={format.photo.alt}
                        sizes="(min-width: 1200px) 570px, (min-width: 640px) 50vw, 100vw"
                        zoom
                      />
                      {format.playable && (
                        <span
                          aria-hidden="true"
                          className="theme-light-card absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-google-yellow text-ink transition-transform duration-300 group-hover:scale-110"
                        >
                          <Play size={22} fill="currentColor" />
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col gap-3 p-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="font-heading text-2xl font-bold text-ink">
                          {format.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-neutral-600">
                          {format.description}
                        </p>
                      </div>
                      <Link
                        href={format.href}
                        className={`${darkPill} shrink-0`}
                      >
                        {format.action} →
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
