"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { TrackCard } from "../cards/TrackCard";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { MonoText } from "../ui/MonoText";
import { SectionIntro } from "../ui/SectionIntro";
import type { TechTracksProps } from "../../types";

const staggerClasses = [
  "delay-0",
  "delay-[60ms]",
  "delay-[120ms]",
  "delay-[180ms]",
  "delay-[240ms]",
  "delay-[300ms]",
] as const;

export function TechTracks({
  id = "tracks",
  title,
  highlight,
  description,
  tracks,
  className = "",
}: TechTracksProps) {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { ref, isInView, isObserving } = useInView<HTMLElement>(0.15);
  const prefersReducedMotion = useReducedMotion();
  const headingId = `${id}-heading`;
  const isVisible = prefersReducedMotion || !isObserving || isInView;
  const revealClass = prefersReducedMotion
    ? "translate-y-0 opacity-100"
    : `transition-[opacity,transform] duration-500 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedTrack && !dialog.open) {
      dialog.showModal();
    } else if (!selectedTrack && dialog.open) {
      dialog.close();
    }
  }, [selectedTrack]);

  return (
    <>
      <section
        ref={ref}
        id={id}
        aria-labelledby={headingId}
        className={`bg-blush py-12 lg:py-16 ${className}`}
      >
        <Container className="lg:px-0">
          <div className={revealClass}>
            <SectionIntro
              headingId={headingId}
              title={title}
              highlight={highlight}
              description={description}
              highlightColor="var(--primary-text)"
              descriptionAlign="center"
            />
          </div>
          <ul
            role="list"
            className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-[42px] lg:px-[1.5px]"
          >
            {tracks.map((track, index) => (
              <li key={track.id} className="min-w-0">
                <TrackCard
                  {...track}
                  index={index}
                  onOpen={() => setSelectedTrack(track.title)}
                  className={`${revealClass} ${staggerClasses[index] ?? "delay-[300ms]"}`}
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setSelectedTrack(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(90vw,360px)] max-w-none rounded-2xl border-0 bg-white p-6 text-ink shadow-2xl backdrop:bg-[rgba(17,17,17,0.55)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id={dialogTitleId}
            className="font-heading text-xl font-semibold text-ink"
          >
            Coming soon
          </h2>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
            className="grid size-8 shrink-0 place-items-center rounded-full text-ink hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <MonoText as="p" className="mt-3">
          {selectedTrack
            ? `${selectedTrack} is coming soon.`
            : "Track resources are coming soon."}
        </MonoText>
        <Button
          type="button"
          className="mt-5"
          onClick={() => dialogRef.current?.close()}
        >
          Got it
        </Button>
      </dialog>
    </>
  );
}
