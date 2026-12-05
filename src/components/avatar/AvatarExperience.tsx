"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ASSET_LABELS, AVATAR_ASSETS, GAZE_ASSETS, type AvatarState } from "./avatar-assets";
import { useCursorGaze } from "./use-cursor-gaze";
import "./avatar.css";

type ExperienceMode = "intro" | "interactive";
type DebugMode = "off" | "on";

function waitForImage(image: HTMLImageElement): Promise<void> {
  if (typeof image.decode === "function") return image.decode();
  if (image.complete) {
    return image.naturalWidth > 0
      ? Promise.resolve()
      : Promise.reject(new Error(`Unable to load avatar image: ${image.src}`));
  }

  return new Promise((resolve, reject) => {
    image.addEventListener("load", () => resolve(), { once: true });
    image.addEventListener("error", () => reject(new Error(`Unable to load avatar image: ${image.src}`)), {
      once: true,
    });
  });
}

export function AvatarExperience() {
  const [mode, setMode] = useState<ExperienceMode>("intro");
  const [debug, setDebug] = useState<DebugMode>("off");
  const [manualState, setManualState] = useState<AvatarState>("idle");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [introReplay, setIntroReplay] = useState(0);
  const [gazeAssetsReady, setGazeAssetsReady] = useState(false);
  const [displayedState, setDisplayedState] = useState<AvatarState>("idle");
  const [outgoingState, setOutgoingState] = useState<AvatarState | null>(null);
  const [crossfading, setCrossfading] = useState(false);
  const displayedStateRef = useRef<AvatarState>("idle");
  const preloadedImagesRef = useRef<HTMLImageElement[]>([]);
  const timelineRef = useRef<GSAPTimeline | null>(null);
  const gaze = useCursorGaze(mode === "interactive" && gazeAssetsReady);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const images = GAZE_ASSETS.map((state) => {
      const image = new window.Image();
      image.decoding = "async";
      image.src = AVATAR_ASSETS[state];
      return image;
    });

    const preload = async () => {
      const results = await Promise.allSettled(images.map(waitForImage));
      if (cancelled) return;

      const failures = results.flatMap((result, index) => {
        if (result.status === "fulfilled") return [];
        console.error(`Failed to load avatar gaze image: ${AVATAR_ASSETS[GAZE_ASSETS[index]]}`, result.reason);
        return [result];
      });
      if (failures.length) return;

      preloadedImagesRef.current = images;
      setGazeAssetsReady(true);
    };

    void preload();
    return () => {
      cancelled = true;
    };
  }, []);

  const finishIntroduction = useCallback(() => setMode("interactive"), []);

  useEffect(() => {
    if (mode !== "intro") return;
    let cancelled = false;
    let timeline: GSAPTimeline | undefined;

    const run = async () => {
      if (reducedMotion) {
        setManualState("neutral");
        finishIntroduction();
        return;
      }
      const { gsap } = await import("gsap");
      if (cancelled) return;

      const playback = { step: 0 };
      timeline = gsap.timeline({ onComplete: finishIntroduction });
      timelineRef.current = timeline;
      timeline
        .call(() => setManualState("idle"))
        .to(playback, { step: 1, duration: 0.45, ease: "none" })
        .call(() => setManualState("waveStart"))
        .to(playback, { step: 2, duration: 0.28, ease: "none" })
        .call(() => setManualState("waveMid"))
        .to(playback, { step: 3, duration: 1.15, ease: "none" })
        .call(() => setManualState("waveEnd"))
        .to(playback, { step: 4, duration: 0.3, ease: "none" })
        .call(() => setManualState("neutral"));
    };

    void run();
    return () => {
      cancelled = true;
      timeline?.kill();
      timelineRef.current = null;
    };
  }, [mode, introReplay, reducedMotion, finishIntroduction]);

  const activeState: AvatarState = useMemo(() => {
    if (debug === "on") return manualState;
    if (mode === "intro") return manualState;
    return gaze;
  }, [debug, manualState, mode, gaze]);

  useEffect(() => {
    if (activeState === displayedStateRef.current) {
      if (reducedMotion) {
        setOutgoingState(null);
        setCrossfading(false);
      }
      return;
    }

    setOutgoingState(displayedStateRef.current);
    displayedStateRef.current = activeState;
    setDisplayedState(activeState);
    setCrossfading(false);

    if (reducedMotion) {
      setOutgoingState(null);
      return;
    }

    const frame = window.requestAnimationFrame(() => setCrossfading(true));
    const timeout = window.setTimeout(() => {
      setOutgoingState(null);
      setCrossfading(false);
    }, 170);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [activeState, reducedMotion]);

  const replay = () => {
    timelineRef.current?.kill();
    setManualState("idle");
    setMode("intro");
    setIntroReplay((count) => count + 1);
  };

  return (
    <div className="avatar-demo">
      <div className="avatar-topline">
        <span className="avatar-live"><i /> {mode === "intro" ? "SAYING HELLO" : "HERE WITH YOU"}</span>
        <button className="quiet-button" onClick={() => setDebug(debug === "on" ? "off" : "on")}>
          {debug === "on" ? "Hide controls −" : "Preview states +"}
        </button>
      </div>

      <div id="avatar-interaction-surface" className="avatar-interaction-surface"
        aria-label="Interactive avatar. Move your pointer anywhere in the hero to change where the character looks.">
        <div
          className={
            "avatar-image-wrap" +
            (outgoingState ? " has-outgoing" : "") +
            (crossfading ? " is-crossfading" : "")
          }
          data-state={activeState}
        >
          <Image
            src={AVATAR_ASSETS[outgoingState ?? displayedState]}
            alt=""
            aria-hidden="true"
            fill
            unoptimized
            sizes="(max-width: 760px) 92vw, 460px"
            className="avatar-image avatar-image-outgoing"
          />
          <Image
            src={AVATAR_ASSETS[displayedState]}
            alt={"Disha avatar: " + ASSET_LABELS[displayedState]}
            fill
            priority
            unoptimized
            sizes="(max-width: 760px) 92vw, 460px"
            className="avatar-image avatar-image-current"
          />
        </div>
        <div className="avatar-hint" aria-live="polite">
          {mode === "intro" ? "A little hello…" : gazeAssetsReady ? "Move your cursor around me" : "Loading avatar…"}
        </div>
      </div>

      <div className="avatar-controls">
        <span className="state-label">{ASSET_LABELS[activeState]}</span>
        <button className="replay-button" onClick={replay} aria-label="Replay greeting">↻ Replay hello</button>
      </div>

      {debug === "on" && (
        <div className="debug-panel">
          <div className="debug-heading">
            <span>STATE PLAYGROUND</span>
            <button onClick={() => setDebug("off")} aria-label="Close state playground">×</button>
          </div>
          <div className="debug-grid">
            {(Object.keys(AVATAR_ASSETS) as AvatarState[]).map((state) => (
              <button key={state} className={activeState === state ? "debug-state active" : "debug-state"}
                onClick={() => {
                  timelineRef.current?.pause();
                  setManualState(state);
                  setDebug("on");
                }}>
                {ASSET_LABELS[state]}
              </button>
            ))}
          </div>
          <p>Choose a supplied pose to preview it. Hide controls to return to cursor gaze.</p>
        </div>
      )}
      <span className="sr-only" aria-live="polite">Current avatar state: {ASSET_LABELS[activeState]}</span>
    </div>
  );
}