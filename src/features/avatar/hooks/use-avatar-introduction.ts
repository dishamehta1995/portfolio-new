"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WAVE_ASSETS, type AvatarState } from "../lib/avatar-assets";

type ExperienceMode = "intro" | "interactive";

interface UseAvatarIntroductionOptions {
  mode: ExperienceMode;
  reducedMotion: boolean;
  assetsReady: boolean;
  replayKey: number;
  onComplete: () => void;
}

export function useAvatarIntroduction({
  mode,
  reducedMotion,
  assetsReady,
  replayKey,
  onComplete,
}: UseAvatarIntroductionOptions) {
  const [manualState, setManualState] = useState<AvatarState>("idle");
  const timelineRef = useRef<GSAPTimeline | null>(null);

  useEffect(() => {
    if (mode !== "intro") return;
    let cancelled = false;
    let timeline: GSAPTimeline | undefined;

    const run = async () => {
      if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setManualState("neutral");
        onComplete();
        return;
      }

      if (!assetsReady) return;

      const { gsap } = await import("gsap");
      if (cancelled) return;

      const playback = { step: 0 };
      const createdTimeline = gsap.timeline({ onComplete });
      timeline = createdTimeline;
      timelineRef.current = createdTimeline;
      createdTimeline.call(() => setManualState("idle"));

      WAVE_ASSETS.forEach((state, index) => {
        createdTimeline
          .to(playback, { step: index + 1, duration: 0.16, ease: "none" })
          .call(() => setManualState(state));
      });

      createdTimeline.call(() => setManualState("neutral"));
    };

    void run();
    return () => {
      cancelled = true;
      timeline?.kill();
      if (timelineRef.current === timeline) timelineRef.current = null;
    };
  }, [mode, replayKey, reducedMotion, assetsReady, onComplete]);

  const selectState = useCallback((state: AvatarState) => {
    timelineRef.current?.pause();
    setManualState(state);
  }, []);

  const reset = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    setManualState("idle");
  }, []);

  return { manualState, selectState, reset };
}
