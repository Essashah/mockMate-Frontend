"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section crossing the middle of the viewport, or null when none is.
 * Each id must belong to an element on the page (the section headings carry them).
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id)?.closest("section"))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("aria-labelledby");
          if (entry.isIntersecting && id) {
            setActive(id);
          } else if (!entry.isIntersecting && id) {
            setActive((current) => (current === id ? null : current));
          }
        }
      },
      // A thin band across the middle of the screen: whichever section is in it is "current".
      { rootMargin: "-48% 0px -48% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
