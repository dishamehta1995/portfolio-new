"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getGazeState, type GazeState } from "./gaze-mapper";

const REGION_ID = "hero-interaction-region";
const STATE_SETTLE_MS = 75;

export function useCursorGaze(enabled: boolean) {
  const [gaze, setGaze] = useState<GazeState>("neutral");
  const frameRef = useRef<number | null>(null);
  const settleRef = useRef<number | null>(null);
  const pendingRef = useRef<GazeState>("neutral");

  const handlePointerMove = useCallback((event: PointerEvent) => {
    const region = document.getElementById(REGION_ID);
    if (!region) return;
    const rect = region.getBoundingClientRect();

    if (
      event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom ||
      !rect.width || !rect.height
    ) return;

    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pendingRef.current = getGazeState(x, y);

    if (frameRef.current !== null) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      if (settleRef.current !== null) window.clearTimeout(settleRef.current);
      settleRef.current = window.setTimeout(() => {
        setGaze((current) => current === pendingRef.current ? current : pendingRef.current);
        settleRef.current = null;
      }, STATE_SETTLE_MS);
    });
  }, []);

  useEffect(() => {
    if (!enabled) {
      setGaze("neutral");
      return;
    }
    const region = document.getElementById(REGION_ID);
    if (!region) return;

    const onLeave = () => {
      if (settleRef.current !== null) window.clearTimeout(settleRef.current);
      settleRef.current = null;
      pendingRef.current = "neutral";
      setGaze("neutral");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    region.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      region.removeEventListener("pointerleave", onLeave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      if (settleRef.current !== null) window.clearTimeout(settleRef.current);
      frameRef.current = null;
      settleRef.current = null;
    };
  }, [enabled, handlePointerMove]);

  return gaze;
}