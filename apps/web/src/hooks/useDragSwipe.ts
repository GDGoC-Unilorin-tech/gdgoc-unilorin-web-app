"use client";

import { useEffect, useRef } from "react";

interface UseDragSwipeOptions {
  onDrag: (dx: number) => void;
  onRelease: (dx: number) => void;
  onStart?: () => void;
  enabled?: boolean;
}

interface PointerSession {
  pointerId: number;
  startX: number;
  startY: number;
  dx: number;
  dragging: boolean;
}

export function useDragSwipe<T extends HTMLElement = HTMLElement>({
  onDrag,
  onRelease,
  onStart,
  enabled = true,
}: UseDragSwipeOptions): {
  ref: React.RefObject<T | null>;
  isDragging: React.RefObject<boolean>;
} {
  const ref = useRef<T | null>(null);
  const isDragging = useRef(false);
  const session = useRef<PointerSession | null>(null);
  const suppressClick = useRef(false);
  const clickResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callbacks = useRef({ onDrag, onRelease, onStart });

  useEffect(() => {
    callbacks.current = { onDrag, onRelease, onStart };
  }, [onDrag, onRelease, onStart]);

  useEffect(() => {
    const currentElement = ref.current;
    if (!currentElement || !enabled) return;
    const element: HTMLElement = currentElement;

    function handlePointerDown(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;

      session.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        dx: 0,
        dragging: false,
      };
    }

    function handlePointerMove(event: PointerEvent) {
      const current = session.current;
      if (!current || event.pointerId !== current.pointerId) return;

      const dx = event.clientX - current.startX;
      const dy = event.clientY - current.startY;

      if (!current.dragging) {
        if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return;

        current.dragging = true;
        isDragging.current = true;
        element.setPointerCapture(event.pointerId);
        callbacks.current.onStart?.();
      }

      current.dx = dx;
      event.preventDefault();
      callbacks.current.onDrag(dx);
    }

    function finishPointer(event: PointerEvent) {
      const current = session.current;
      if (!current || event.pointerId !== current.pointerId) return;

      current.dx = event.clientX - current.startX;
      session.current = null;
      if (!current.dragging) return;

      isDragging.current = false;
      suppressClick.current = true;
      callbacks.current.onRelease(current.dx);

      if (clickResetTimer.current !== null) {
        clearTimeout(clickResetTimer.current);
      }
      clickResetTimer.current = setTimeout(() => {
        suppressClick.current = false;
        clickResetTimer.current = null;
      }, 0);
    }

    function handleClick(event: MouseEvent) {
      if (!suppressClick.current) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      suppressClick.current = false;
      if (clickResetTimer.current !== null) {
        clearTimeout(clickResetTimer.current);
        clickResetTimer.current = null;
      }
    }

    element.addEventListener("pointerdown", handlePointerDown);
    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerup", finishPointer);
    element.addEventListener("pointercancel", finishPointer);
    element.addEventListener("click", handleClick, true);

    return () => {
      element.removeEventListener("pointerdown", handlePointerDown);
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerup", finishPointer);
      element.removeEventListener("pointercancel", finishPointer);
      element.removeEventListener("click", handleClick, true);

      const current = session.current;
      if (current?.dragging && element.hasPointerCapture(current.pointerId)) {
        element.releasePointerCapture(current.pointerId);
      }
      session.current = null;
      isDragging.current = false;
      suppressClick.current = false;
      if (clickResetTimer.current !== null) {
        clearTimeout(clickResetTimer.current);
        clickResetTimer.current = null;
      }
    };
  }, [enabled]);

  return { ref, isDragging };
}
