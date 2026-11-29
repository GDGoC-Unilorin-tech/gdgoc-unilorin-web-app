"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import { Kristi } from "next/font/google";
import { MonoText } from "./MonoText";
import { badgeLayout } from "../../data/badgeLayout";
import type { BadgeFooterProps } from "../../types";

const signatureFont = Kristi({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

function useFitText<T extends HTMLElement, B extends HTMLElement = T>(
  ref: RefObject<T | null>,
  baseSize: number,
  minSize: number,
  wrapAtMin = false,
  availableRef?: RefObject<B | null>,
) {
  const [size, setSize] = useState(baseSize);
  const [wrap, setWrap] = useState(false);

  const measure = useCallback(() => {
    const node = ref.current;
    if (!node) return;

    const previousFontSize = node.style.fontSize;
    const previousWhiteSpace = node.style.whiteSpace;
    node.style.fontSize = `calc(${baseSize} * var(--u))`;
    node.style.whiteSpace = "nowrap";
    const availableWidth = (availableRef?.current ?? node).clientWidth;
    const naturalWidth = node.scrollWidth;
    node.style.fontSize = previousFontSize;
    node.style.whiteSpace = previousWhiteSpace;

    if (availableWidth <= 0 || naturalWidth <= 0) return;

    const fittedSize =
      naturalWidth > availableWidth
        ? Math.max(minSize, baseSize * (availableWidth / naturalWidth))
        : baseSize;
    const stillOverflows =
      naturalWidth * (fittedSize / baseSize) > availableWidth + 0.5;

    setSize((current) =>
      Math.abs(current - fittedSize) < 0.01 ? current : fittedSize,
    );
    setWrap(wrapAtMin && fittedSize <= minSize + 0.01 && stillOverflows);
  }, [availableRef, baseSize, minSize, ref, wrapAtMin]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let active = true;
    const update = () => {
      if (active) measure();
    };

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(update);
      observer.observe(node);
      if (availableRef?.current) {
        observer.observe(availableRef.current);
      }
      update();

      void document.fonts.ready.then(update);
      return () => {
        active = false;
        observer.disconnect();
      };
    }

    window.addEventListener("resize", update);
    update();
    void document.fonts.ready.then(update);
    return () => {
      active = false;
      window.removeEventListener("resize", update);
    };
  }, [availableRef, measure, ref]);

  return { size, wrap };
}

function toIsoDate(date: string): string | undefined {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date);
  if (!match) return undefined;
  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function BadgeFooter({
  name,
  role,
  signature,
  date,
  dateTime,
  className = "",
}: BadgeFooterProps) {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleBoxRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const nameFit = useFitText(nameRef, badgeLayout.name.size, 18, true);
  const roleFit = useFitText(
    roleRef,
    badgeLayout.role.size,
    10,
    false,
    roleBoxRef,
  );
  const nameStyle: CSSProperties = {
    top: `calc(${badgeLayout.name.top + badgeLayout.name.lineHeight / 2} * var(--u))`,
    width: `calc(${badgeLayout.cardW - 24} * var(--u))`,
    fontSize: `calc(${nameFit.size} * var(--u))`,
    lineHeight: nameFit.wrap
      ? "1.15"
      : `calc(${badgeLayout.name.lineHeight} * var(--u))`,
    whiteSpace: nameFit.wrap ? "normal" : "nowrap",
  };
  const roleBoxStyle: CSSProperties = {
    top: `calc(${badgeLayout.role.top} * var(--u))`,
    width: `calc(${badgeLayout.cardW - 24} * var(--u))`,
    lineHeight: `calc(${badgeLayout.role.lineHeight} * var(--u))`,
  };
  const roleTextStyle: CSSProperties = {
    fontSize: `calc(${roleFit.size} * var(--u))`,
    lineHeight: `calc(${badgeLayout.role.lineHeight} * var(--u))`,
  };
  const signatureStyle: CSSProperties = {
    left: `calc(${badgeLayout.footer.left} * var(--u))`,
    bottom: `calc(${badgeLayout.footer.bottom} * var(--u))`,
    fontSize: `calc(${badgeLayout.footer.signatureSize} * var(--u))`,
    lineHeight: `calc(${badgeLayout.footer.lineHeight} * var(--u))`,
    fontFamily: `${signatureFont.style.fontFamily}, "Caveat", cursive`,
  };
  const dateStyle: CSSProperties = {
    right: `calc(${badgeLayout.footer.right} * var(--u))`,
    bottom: `calc(${badgeLayout.footer.bottom} * var(--u))`,
    fontSize: `calc(${badgeLayout.footer.dateSize} * var(--u))`,
    lineHeight: `calc(${badgeLayout.footer.lineHeight} * var(--u))`,
  };
  const isoDate = dateTime ?? toIsoDate(date);

  return (
    <div className={`pointer-events-none absolute inset-0 z-30 ${className}`}>
      <h3
        ref={nameRef}
        className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-heading font-medium tracking-normal text-[#111111] ${nameFit.wrap ? "text-balance" : "whitespace-nowrap"}`}
        style={nameStyle}
      >
        {name}
      </h3>
      <div
        ref={roleBoxRef}
        className="absolute left-1/2 -translate-x-1/2 text-center"
        style={roleBoxStyle}
      >
        <MonoText
          as="p"
          size="xs"
          className="!m-0 whitespace-nowrap text-[#767676]"
        >
          <span
            ref={roleRef}
            className="inline-block whitespace-nowrap"
            style={roleTextStyle}
          >
            {role}
          </span>
        </MonoText>
      </div>
      <span
        aria-hidden="true"
        className={`absolute text-[#444444] ${signatureFont.className}`}
        style={signatureStyle}
      >
        {signature}
      </span>
      <time
        dateTime={isoDate}
        className="absolute text-right font-mono text-[#555555]"
        style={dateStyle}
      >
        {date}
      </time>
    </div>
  );
}
