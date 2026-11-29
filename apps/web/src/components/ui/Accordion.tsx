"use client";

import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { AccordionItem } from "../../types";

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  chevronStyle?: "open-down" | "open-up";
  className?: string;
}

export function Accordion({
  items,
  defaultOpenId = null,
  chevronStyle = "open-down",
  className = "",
}: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const accordionId = useId();
  const headerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const transitionDuration = prefersReducedMotion
    ? "duration-0"
    : "duration-[250ms]";

  const handleHeaderKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let targetIndex: number;

    switch (event.key) {
      case "ArrowDown":
        targetIndex = (index + 1) % items.length;
        break;
      case "ArrowUp":
        targetIndex = (index - 1 + items.length) % items.length;
        break;
      case "Home":
        targetIndex = 0;
        break;
      case "End":
        targetIndex = items.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    headerRefs.current[targetIndex]?.focus();
  };

  return (
    <ul className={`divide-y divide-black/[0.08] ${className}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `${accordionId}-trigger-${item.id}`;
        const panelId = `${accordionId}-panel-${item.id}`;
        const pointsUp = chevronStyle === "open-down" ? !isOpen : isOpen;

        return (
          <li key={item.id}>
            <button
              ref={(element) => {
                headerRefs.current[index] = element;
              }}
              id={triggerId}
              type="button"
              className="flex w-full items-center justify-between gap-4 py-3.5 text-left font-heading text-[15px] font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() =>
                setOpenId((current) => (current === item.id ? null : item.id))
              }
              onKeyDown={(event) => handleHeaderKeyDown(event, index)}
            >
              <span>{item.title}</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`shrink-0 transition-transform ${transitionDuration} ${
                  pointsUp ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid overflow-hidden transition-[grid-template-rows] ease-out ${transitionDuration} ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="max-w-[280px] pb-3 font-mono text-xs leading-[1.5] text-neutral-700">
                  {item.content}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
