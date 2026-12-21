import { useRef, type PointerEvent } from "react";

export function useGalleryDrag(move: (step: number) => void) {
  const start = useRef<{ id: number; x: number; y: number } | null>(null);
  const dragged = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    start.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    dragged.current = false;
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const origin = start.current;
    if (!origin || origin.id !== event.pointerId) return;
    const distance = event.clientX - origin.x;
    if (!dragged.current) {
      if (Math.abs(distance) < 8 || Math.abs(distance) < Math.abs(event.clientY - origin.y)) return;
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.style.setProperty("--drag", Math.max(-100, Math.min(100, distance * .55)) + "px");
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const origin = start.current;
    if (!origin || origin.id !== event.pointerId) return;
    start.current = null;
    event.currentTarget.style.removeProperty("--drag");
    const distance = event.clientX - origin.x;
    if (event.type === "pointerup" && dragged.current && Math.abs(distance) > 36) {
      move(distance < 0 ? 1 : -1);
    }
  }

  return {
    onPointerDown, onPointerMove, onPointerUp: finish, onPointerCancel: finish,
    onLostPointerCapture: finish,
    onClickCapture(event: React.MouseEvent<HTMLDivElement>) {
      if (event.detail && dragged.current) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
  };
}
