import { useEffect, useState } from "react";
import type { Chapter } from "./guidelines";

export function useGuidelinesNavigation(toc: Chapter[]) {
  const [active, setActive] = useState(toc[0]?.id);
  useEffect(() => {
    const headings = toc.map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;
    const hash = window.location.hash.slice(1);
    if (hash.startsWith("guideline-")) document.getElementById(hash)?.scrollIntoView();

    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 12;
      let current = headings[0];
      for (const heading of headings) {
        if (!atEnd && heading.getBoundingClientRect().top > threshold) break;
        current = heading;
      }
      setActive(current.id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [toc]);
  return active;
}
