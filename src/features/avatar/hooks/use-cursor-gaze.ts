"use client";

import { useEffect, useState } from "react";
import { getHeroGaze, HERO_GAZE_STEP_MS, HERO_NEUTRAL_FRAME, stepHeroGaze } from "../lib/hero-gaze";

const REGION_ID = "hero-interaction-region";
const AVATAR_ANCHOR_SELECTOR = ".avatar-image-wrap";

export function useCursorGaze(enabled: boolean) {
  const [gaze, setGaze] = useState(HERO_NEUTRAL_FRAME);

  useEffect(() => {
    if (!enabled) {
      setGaze(HERO_NEUTRAL_FRAME);
      return;
    }

    const region = document.getElementById(REGION_ID);
    if (!region) return;

    let animation: number | null = null;
    let pointer: { x: number; y: number } | null = null;
    let current = HERO_NEUTRAL_FRAME;
    let target = HERO_NEUTRAL_FRAME;
    let lastStep = 0;
    const processPointer = (time: number) => {
      animation = null;
      if (pointer) {
        const rect = region.querySelector<HTMLElement>(AVATAR_ANCHOR_SELECTOR)?.getBoundingClientRect();
        if (rect?.width && rect.height) {
          // The registered neutral eyes sit above the geometric image center.
          const x = (pointer.x - (rect.left + rect.width * 0.48)) / (rect.width * 0.8);
          const y = (pointer.y - (rect.top + rect.height * 0.24)) / (rect.height * 0.5);
          target = getHeroGaze(x, y, target);
        }
      }
      if (time - lastStep >= HERO_GAZE_STEP_MS && current !== target) {
        current = stepHeroGaze(current, target);
        setGaze(current);
        lastStep = time;
      }
      if (current !== target) animation = window.requestAnimationFrame(processPointer);
    };
    const schedule = () => {
      if (animation === null) animation = window.requestAnimationFrame(processPointer);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      target = HERO_NEUTRAL_FRAME;
      schedule();
    };

    region.addEventListener("pointermove", onPointerMove, { passive: true });
    region.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    window.addEventListener("resize", onLeave);
    return () => {
      region.removeEventListener("pointermove", onPointerMove);
      region.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onLeave);
      window.removeEventListener("resize", onLeave);
      if (animation !== null) window.cancelAnimationFrame(animation);
    };
  }, [enabled]);

  return gaze;
}