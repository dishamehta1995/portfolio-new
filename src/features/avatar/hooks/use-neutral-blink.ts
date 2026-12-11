"use client";

import { useEffect, useState } from "react";

export type NeutralBlinkPhase = 0 | 1 | 2;

const SEQUENCE: { phase: NeutralBlinkPhase; duration: number }[] = [
  { phase: 1, duration: 35 },
  { phase: 2, duration: 60 },
  { phase: 1, duration: 50 },
];

export function useNeutralBlink(enabled: boolean) {
  const [phase, setPhase] = useState<NeutralBlinkPhase>(0);

  useEffect(() => {
    if (!enabled) {
      setPhase(0);
      return;
    }
    const surface = document.getElementById("avatar-interaction-surface");
    if (!surface) return;

    let timer: number | undefined;
    let inView = false;
    const reset = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
      setPhase(0);
    };
    const schedule = () => {
      timer = window.setTimeout(() => play(0), 3000 + Math.random() * 3500);
    };
    const play = (step: number) => {
      const next = SEQUENCE[step];
      if (!next) {
        setPhase(0);
        schedule();
        return;
      }
      setPhase(next.phase);
      timer = window.setTimeout(() => play(step + 1), next.duration);
    };
    const updateVisibility = () => {
      reset();
      if (inView && document.visibilityState === "visible") schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === inView) return;
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(surface);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      reset();
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [enabled]);

  return enabled ? phase : 0;
}
