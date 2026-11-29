"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import type { TabsProps } from "../../types";

export function Tabs({
  items,
  value,
  onChange,
  ariaLabel,
  idPrefix = "tabs",
  activeColor = "#EA4335",
  className = "",
}: TabsProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (items.length === 0) return;

    let nextIndex: number | undefined;
    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + items.length) % items.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % items.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = items.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextItem = items[nextIndex];
    if (!nextItem) return;

    onChange(nextItem.id);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex items-center gap-3 md:mr-[-16px] ${className}`}
    >
      {items.map((item, index) => {
        const isSelected = item.id === value;

        return (
          <button
            key={item.id}
            ref={(element) => {
              buttonRefs.current[index] = element;
            }}
            id={`${idPrefix}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={`${idPrefix}-panel-${item.id}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`rounded-full px-[14px] py-3 font-heading text-base font-normal leading-6 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:px-4 md:py-4 md:text-xl md:!leading-6 ${
              isSelected
                ? "text-white"
                : "text-ink hover:bg-[rgba(17,17,17,0.05)]"
            }`}
            style={isSelected ? { backgroundColor: activeColor } : undefined}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
