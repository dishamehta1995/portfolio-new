"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getGazeState, type GazeState } from "./gaze-mapper";

export function useCursorGaze(enabled: boolean) {
  const [gaze, setGaze] = useState<GazeState>("neutral");
  const frameRef = useRef<number | null>(null);
  const pendingRef = useRef<GazeState>("neutral");

  const handlePointerMove = useCallback((event: PointerEvent) => {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    pendingRef.current = getGazeState(x, y);

    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(() => {
        setGaze((current) =>
          current === pendingRef.current ? current : pendingRef.current
        );
        frameRef.current = null;
      });
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      setGaze("neutral");
      return;
    }

    const node = document.getElementById("avatar-interaction-surface");
    if (!node) return;

    const onMove = (event: Event) => handlePointerMove(event as PointerEvent);
    const onLeave = () => setGaze("neutral");

    node.addEventListener("pointermove", onMove, { passive: true });
    node.addEventListener("pointerleave", onLeave);

    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [enabled, handlePointerMove]);

  return gaze;
}