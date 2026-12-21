import { useEffect, useRef } from "react";

const AUTO_INTERVAL = 2500;
const WHEEL_INTERVAL = 500;

export function useGalleryMotion(count: number, current: number, move: (step: number) => void) {
  const gallery = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // Restart after each selection so a manual move always gets a full reading interval.
  useEffect(() => {
    const element = gallery.current;
    if (!element || count < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (reduced.matches || document.hidden || dialog.current?.open) return;
      if (element.matches(":active, :focus-visible, :has(:focus-visible)")) return;
      const bounds = element.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      if (center > 0 && center < window.innerHeight) move(1);
    }, AUTO_INTERVAL);
    return () => window.clearInterval(timer);
  }, [count, current, move]);

  useEffect(() => {
    const element = gallery.current;
    if (!element || count < 2) return;
    let distance = 0;
    let lastEvent = -Infinity;
    let lastMove = -Infinity;
    let direction = 0;
    let verticalSteps = 0;

    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || event.defaultPrevented || dialog.current?.open) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = horizontal ? event.deltaX : event.deltaY;
      if (!delta) return;
      const now = performance.now();
      const nextDirection = Math.sign(delta);
      const changed = nextDirection !== direction;
      const newGesture = now - lastEvent > 160;
      lastEvent = now;
      if (changed || newGesture) distance = 0;
      if (changed || horizontal) verticalSteps = 0;
      direction = nextDirection;

      // After a full pass, let vertical scrolling reach the rest of the page.
      if (!horizontal && verticalSteps >= count) return;
      if (event.cancelable) event.preventDefault();
      if (!changed && now - lastMove < WHEEL_INTERVAL) return;
      const pixels = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? delta : delta * 40;
      if (!newGesture && !changed && Math.abs(pixels) < 5 && now - lastMove < 850) return;
      distance += pixels;
      if (Math.abs(distance) < 24) return;
      distance = 0;
      lastMove = now;
      if (!horizontal) verticalSteps++;
      move(direction);
    }

    function reset() {
      verticalSteps = 0;
      distance = 0;
    }

    element.addEventListener("wheel", wheel, { passive: false });
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("wheel", wheel);
      element.removeEventListener("pointerleave", reset);
    };
  }, [count, move]);

  return { gallery, dialog };
}
