"use client";

import { useEffect, useState } from "react";
import { SocialLinks } from "../ui/SocialLinks";

export function FloatingSocialLinks() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={footerVisible}
      inert={footerVisible}
      className={`fixed right-3 top-1/2 z-40 -translate-y-1/2 transition-opacity duration-200 sm:right-5 ${
        footerVisible ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <SocialLinks variant="rail" />
    </div>
  );
}
