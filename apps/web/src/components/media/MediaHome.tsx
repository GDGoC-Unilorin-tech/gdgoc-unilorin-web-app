import Image from "next/image";
import Link from "next/link";
import {
  archiveEvents,
  heroBandPhotos,
  heroPillPhoto,
  mediaFormats,
  momentPhotos,
  upcomingEvents,
  workshops,
  type MediaFormat,
} from "../../data/mediaHome";
import { mediaRoutes } from "../../lib/media/routes";
import { Container } from "../ui/Container";

const darkPill =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue";

const sectionTitle =
  "font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl";

const sectionLead = "mt-3 text-sm text-neutral-600";

const podcastBars = [24, 48, 34, 66, 40, 78, 46, 28, 58, 36, 20];

function FormatArt({ format }: { format: MediaFormat }) {
  if (format.art === "podcast") {
    return (
      <div className="flex size-full items-center justify-center gap-[5px] bg-google-green">
        {podcastBars.map((height, index) => (
          <span
            key={index}
            style={{ height }}
            className="w-[7px] rounded bg-white"
          />
        ))}
      </div>
    );
  }

  if (format.art === "document") {
    return (
      <div className="flex size-full items-center justify-center bg-google-yellow">
        <div className="h-24 w-[76px] rounded-[10px] bg-white px-3 py-4">
          <div className="mb-[9px] h-1.5 w-3/5 bg-ink" />
          {[0, 1, 2, 3].map((line) => (
            <div key={line} className="mb-2 h-[5px] bg-neutral-400" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {format.photo && (
        <Image
          src={format.photo.src}
          alt={format.photo.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      )}
      {format.art === "video" && (
        <span className="theme-light-card absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-google-yellow text-ink">
          ▶
        </span>
      )}
    </>
  );
}

export function MediaHome() {
  return (
    <main id="main-content">
      <Container as="section" className="pt-9 text-center">
        <h1 className="mx-auto font-heading text-4xl font-bold leading-tight tracking-tight text-ink sm:text-[54px] sm:leading-[1.25]">
          Our{" "}
          <span
            aria-hidden="true"
            className="mx-1 inline-block size-8 rounded-full bg-[#7BA5F9] align-middle sm:size-12"
          />{" "}
          moments, archived.
          <br />
          Every{" "}
          <i className="theme-light-card bg-google-yellow px-1.5 font-serif font-normal">
            story
          </i>
          , kept{" "}
          <span className="relative inline-block h-8 w-20 overflow-hidden rounded-full align-middle sm:h-12 sm:w-[122px]">
            <Image
              src={heroPillPhoto}
              alt=""
              fill
              sizes="122px"
              className="object-cover"
            />
          </span>
        </h1>
        <p className="mx-auto mb-7 mt-3 max-w-[560px] text-sm text-neutral-600 sm:text-base">
          Photos, videos, podcasts and workshops from the GDGOC University of
          Ilorin community.
        </p>
        <Link href={mediaRoutes.images} className={`${darkPill} px-8 py-4`}>
          Explore the archive
        </Link>
      </Container>

      {/* Photo band; the two white ovals give it the curved top and bottom. */}
      <div className="relative mt-9 h-[260px] overflow-hidden sm:h-[420px]">
        <div className="flex h-full gap-1.5">
          {heroBandPhotos.map((item, index) => (
            <div
              key={item.src}
              className={`relative h-full flex-1 ${index === 2 ? "hidden sm:block" : ""}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                priority
                sizes="(min-width: 640px) 34vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute -left-[20%] -top-[80px] h-[130px] w-[140%] rounded-[50%] bg-white sm:-top-[130px] sm:h-[220px]" />
        <div className="absolute -bottom-[80px] -left-[20%] h-[130px] w-[140%] rounded-[50%] bg-white sm:-bottom-[130px] sm:h-[220px]" />
      </div>

      <section className="bg-[#F3F4F6] py-14 sm:py-16">
        <Container className="text-center">
          <h2 className={sectionTitle}>Our Moments</h2>
          <p className={`${sectionLead} mx-auto max-w-[520px]`}>
            Build with AI, Career Fest and DevFest, kept in photos and video.
          </p>
          <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 sm:items-center sm:justify-center sm:overflow-visible">
            {momentPhotos.map((item, index) => (
              <li
                key={item.src}
                className={`relative h-56 w-44 shrink-0 snap-center overflow-hidden rounded-3xl sm:w-auto sm:flex-1 ${
                  index === 2 ? "sm:h-80" : index % 2 ? "sm:h-64" : "sm:h-52"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 20vw, 176px"
                  className="object-cover"
                />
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

      <section className="bg-[#F1F5FF] py-14 sm:py-16">
        <Container>
          <h2 className={sectionTitle}>Browse Media</h2>
          <p className={sectionLead}>
            Pick a format. Filter by year and programme inside.
          </p>
          <ul className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mediaFormats.map((format) => (
              <li
                key={format.title}
                className="flex flex-col rounded-[22px] bg-white p-3.5"
              >
                <div className="relative h-[170px] overflow-hidden rounded-2xl">
                  <FormatArt format={format} />
                  {!format.href && (
                    <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-xs text-ink">
                      Coming soon
                    </span>
                  )}
                </div>
                <h3 className="mt-3.5 font-heading text-2xl font-bold text-ink">
                  {format.title}
                </h3>
                <p className="mt-0.5 min-h-10 text-sm text-neutral-600">
                  {format.description}
                </p>
                {format.href ? (
                  <Link
                    href={format.href}
                    className={`${darkPill} mt-3 w-full`}
                  >
                    {format.action} →
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-neutral-200 px-7 py-3 text-sm font-medium text-neutral-600"
                  >
                    {format.action} →
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="theme-light-card bg-google-yellow py-14 sm:py-16">
        <Container>
          <h2 className={sectionTitle}>Workshops</h2>
          <p className={`${sectionLead} !text-ink`}>
            Hands-on sessions from the DevFest Ilorin 2026 tracks.
          </p>
          <ul className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workshops.map((item) => (
              <li
                key={item.title}
                className="rounded-[22px] bg-[#FFF1D6] p-3.5"
              >
                <div className="relative h-[200px] overflow-hidden rounded-2xl">
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-3 font-heading text-xl font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm text-neutral-600">{item.meta}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <h2 className={sectionTitle}>Events</h2>
          <p className={sectionLead}>The big days, in full.</p>
          <ul className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {archiveEvents.map((item) => (
              <li key={item.title}>
                <div className="relative h-60 overflow-hidden rounded-3xl">
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-3 font-heading text-[22px] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm text-neutral-600">{item.meta}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-[#FFF1EF] py-14 sm:py-16">
        <Container>
          <h2 className={sectionTitle}>Upcoming events</h2>
          <p className={sectionLead}>Sample dates for the design.</p>
          <ul className="mt-6 grid gap-5">
            {upcomingEvents.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-5 rounded-[22px] bg-white px-5 py-4"
              >
                <div className="min-w-16 text-center">
                  <b className="block font-heading text-[32px] leading-tight text-ink">
                    {item.day}
                  </b>
                  <span className="font-mono text-sm text-neutral-600">
                    {item.month}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600">{item.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
