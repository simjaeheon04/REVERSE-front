import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

export const mobileQuery = "(max-width: 960px)";

function subscribeScroll(update: () => void) {
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

type OpenMenu = { id: string; hovered: boolean };

export function useHeaderMenu() {
  const header = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<OpenMenu | null>(null);
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 4, () => false);

  const close = useCallback(() => {
    setOpen(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !open) return;
    const media = window.matchMedia(mobileQuery);
    function outside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (open) {
        document.getElementById(open.id)?.focus({ preventScroll: true });
        setOpen(null);
      } else {
        mobileButton.current?.focus();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    media.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      media.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [mobileOpen, open, close]);

  function dismiss(id: string) {
    setOpen((current) => current?.id === id ? null : current);
  }

  function hover(id: string) {
    if (window.matchMedia(mobileQuery).matches) return;
    setOpen((current) => current?.id === id ? current : { id, hovered: true });
  }

  function toggle(id: string) {
    setOpen((current) => current?.id === id && !current.hovered ? null : { id, hovered: false });
  }

  function toggleMobile() {
    setOpen(null);
    setMobileOpen((value) => !value);
  }

  return {
    header, mobileButton, mobileOpen, scrolled, open, close,
    hover, toggle, toggleMobile, dismiss,
  };
}
