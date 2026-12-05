"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GSAPTimeline } from "gsap";
import { ASSET_LABELS, AVATAR_ASSETS, GAZE_ASSETS, type AvatarState } from "./avatar-assets";
import { useCursorGaze } from "./use-cursor-gaze";
import "./avatar.css";

type ExperienceMode = "intro" | "interactive";
type DebugMode = "off" | "on";

export function AvatarExperience() {
  const [mode, setMode] = useState<ExperienceMode>("intro");
  const [debug, setDebug] = useState<DebugMode>("off");
  const [manualState, setManualState] = useState<AvatarState>("idle");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [introReplay, setIntroReplay] = useState(0);
  const [displayedState, setDisplayedState] = useState<AvatarState>("idle");
  const [outgoingState, setOutgoingState] = useState<AvatarState | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timelineRef = useRef<GSAPTimeline | null>(null);
  const gaze = useCursorGaze(mode === "interactive" && !reducedMotion);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Preload the small gaze set once the scripted greeting has finished.
  // This prevents a network wait from appearing as a blank frame on first gaze changes.
  useEffect(() => {
    if (mode !== "interactive") return;
    GAZE_ASSETS.forEach((state) => {
      const image = new window.Image();
      image.src = AVATAR_ASSETS[state];
    });
  }, [mode]);

  const finishIntroduction = useCallback(() => {
    setMode("interactive");
  }, []);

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
        .call(() => setManualState("wave"))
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

  // Keep the previous image mounted underneath the next image during a crossfade.
  useEffect(() => {
    if (activeState === displayedState) return;

    const previous = displayedState;
    setOutgoingState(previous);
    setDisplayedState(activeState);
    setIsTransitioning(true);

    const timeout = window.setTimeout(() => {
      setOutgoingState(null);
      setIsTransitioning(false);
    }, reducedMotion ? 0 : 220);

    return () => window.clearTimeout(timeout);
  }, [activeState, displayedState, reducedMotion]);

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

      <div
        id="avatar-interaction-surface"
        className="avatar-interaction-surface"
        aria-label="Interactive avatar. Move your pointer to change where the character looks."
      >
        <div className="avatar-image-wrap" data-state={activeState}>
          {outgoingState && (
            <Image
              src={AVATAR_ASSETS[outgoingState]}
              alt=""
              aria-hidden="true"
              fill
              unoptimized
              sizes="(max-width: 760px) 92vw, 460px"
              className="avatar-image avatar-image-outgoing"
            />
          )}
          <Image
            src={AVATAR_ASSETS[displayedState]}
            alt={`Disha avatar: ${ASSET_LABELS[displayedState]}`}
            fill
            priority
            unoptimized
            sizes="(max-width: 760px) 92vw, 460px"
            className={`avatar-image avatar-image-current${isTransitioning ? " is-visible" : ""}`}
          />
        </div>
        <div className="avatar-hint" aria-live="polite">
          {mode === "intro" ? "A little hello…" : "Move your cursor around me"}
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
              <button
                key={state}
                className={activeState === state ? "debug-state active" : "debug-state"}
                onClick={() => {
                  timelineRef.current?.pause();
                  setManualState(state);
                  setDebug("on");
                }}
              >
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