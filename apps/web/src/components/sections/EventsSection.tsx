"use client";

import { useState } from "react";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { EventsSectionProps } from "../../types";
import { EventCard } from "../cards/EventCard";
import { Container } from "../ui/Container";
import { Lightbox } from "../ui/Lightbox";
import { SectionHeading } from "../ui/SectionHeading";
import { Tabs } from "../ui/Tabs";
import { UnderConstruction } from "../ui/UnderConstruction";

const cardStaggerClasses = [
  "delay-[80ms]",
  "delay-[160ms]",
  "delay-[240ms]",
  "delay-[320ms]",
] as const;

export function EventsSection({
  id = "events",
  title,
  subtitle,
  tabs,
  defaultTab,
  className = "",
}: EventsSectionProps) {
  const [selectedTabId, setSelectedTabId] = useState(
    defaultTab ?? tabs[0]?.id ?? "",
  );
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const { ref, isInView, isObserving } = useInView<HTMLElement>(0.15);
  const prefersReducedMotion = useReducedMotion();
  const headingId = `${id}-heading`;
  const activeTab = tabs.find((tab) => tab.id === selectedTabId) ?? tabs[0];
  const activeEvent = activeTab?.events.find(
    (event) => event.id === activeEventId,
  );
  const isVisible = prefersReducedMotion || !isObserving || isInView;
  const revealClass = prefersReducedMotion
    ? "translate-y-0 opacity-100"
    : `transition-[opacity,transform] duration-500 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`;

  const handleTabChange = (nextTabId: string) => {
    setSelectedTabId(nextTabId);
    setActiveEventId(null);
  };

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      className={`bg-white py-14 lg:py-20 ${className}`}
    >
      <Container className="lg:px-0 lg:pr-4 xl:pr-0">
        <div
          className={`flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-0 ${revealClass}`}
        >
          <SectionHeading
            id={headingId}
            as="h2"
            subtitleSize="lg"
            title={
              <span className="!text-[clamp(2rem,3.6vw,2.75rem)]">{title}</span>
            }
            subtitle={subtitle}
          />
          <Tabs
            items={tabs.map(({ id: tabId, label }) => ({
              id: tabId,
              label,
            }))}
            value={activeTab?.id ?? ""}
            onChange={handleTabChange}
            ariaLabel="Event categories"
            idPrefix={id}
            className="self-start md:self-auto"
          />
        </div>
        {activeTab && (
          <div
            key={activeTab.id}
            role="tabpanel"
            id={`${id}-panel-${activeTab.id}`}
            aria-labelledby={`${id}-tab-${activeTab.id}`}
            tabIndex={0}
            className={`mt-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
              prefersReducedMotion ? "" : "animate-fade-up-fast"
            }`}
          >
            {activeTab.events.length > 0 ? (
              <ul
                role="list"
                className="grid grid-cols-1 gap-y-9 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-x-[42px] lg:gap-y-12"
              >
                {activeTab.events.map((event, index) => (
                  <li key={event.id} className="min-w-0">
                    <EventCard
                      {...event}
                      onViewMoments={setActiveEventId}
                      className={`${revealClass} ${
                        cardStaggerClasses[index] ?? "delay-[320ms]"
                      }`}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <UnderConstruction
                label={activeTab.emptyLabel}
                rounded={28}
                minHeight="clamp(260px, 36vw, 420px)"
              />
            )}
          </div>
        )}
        <Lightbox
          open={activeEvent !== undefined && activeEventId !== null}
          title={activeEvent?.title ?? ""}
          images={activeEvent?.gallery ?? []}
          onClose={() => setActiveEventId(null)}
        />
      </Container>
    </section>
  );
}
