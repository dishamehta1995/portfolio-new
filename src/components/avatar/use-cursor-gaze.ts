"use client";

import { useEffect, useRef, useState } from "react";
import { getGazeState, isGazeStateChanged, type GazeState } from "./gaze-mapper";

const REGION_ID = "hero-interaction-region";

export function useCursorGaze(enabled: boolean) {
  const [gaze, setGaze] = useState<GazeState>("neutral");
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef<{ clientX: number; clientY: number } | null>(null);
  const gazeRef = useRef<GazeState>("neutral");

  useEffect(() => {
    const commitGaze = (next: GazeState) => {
      if (!isGazeStateChanged(gazeRef.current, next)) return;
      gazeRef.current = next;
      setGaze(next);
    };

    if (!enabled) {
      pointerRef.current = null;
      commitGaze("neutral");
      return;
    }

    const region = document.getElementById(REGION_ID);
    if (!region) return;

    const processPointer = () => {
      frameRef.current = null;
      const pointer = pointerRef.current;
      if (!pointer) return;

      const rect = region.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        commitGaze("neutral");
        return;
      }

      if (
        pointer.clientX < rect.left || pointer.clientX > rect.right ||
        pointer.clientY < rect.top || pointer.clientY > rect.bottom
      ) {
        commitGaze("neutral");
        return;
      }

      const x = ((pointer.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((pointer.clientY - rect.top) / rect.height) * 2 - 1;
      commitGaze(getGazeState(x, y));
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current = { clientX: event.clientX, clientY: event.clientY };
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(processPointer);
    };

    const onLeave = () => {
      pointerRef.current = null;
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      commitGaze("neutral");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    region.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      region.removeEventListener("pointerleave", onLeave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      pointerRef.current = null;
    };
  }, [enabled]);

  return gaze;
}