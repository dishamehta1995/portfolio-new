"use client";

import { useEffect, useState } from "react";
import { HERO_GAZE_SPRITES, HERO_NEUTRAL_FRAME } from "../lib/hero-gaze";
import { useCursorGaze } from "../hooks/use-cursor-gaze";
import { useReducedMotion } from "../hooks/use-reduced-motion";
import { useNeutralBlink } from "../hooks/use-neutral-blink";
import { AvatarExperienceView } from "./AvatarExperienceView";
import "../styles/avatar.css";

export function AvatarExperience() {
  const [debug, setDebug] = useState(false);
  const [manualFrame, setManualFrame] = useState(HERO_NEUTRAL_FRAME);
  const [finePointer, setFinePointer] = useState(false);
  const [loadedSprites, setLoadedSprites] = useState<string[]>([]);
  const [spriteError, setSpriteError] = useState(false);
  const [blinkReady, setBlinkReady] = useState(false);
  const [blinkError, setBlinkError] = useState(false);
  const reducedMotion = useReducedMotion();
  const spriteReady = HERO_GAZE_SPRITES.every((source) => loadedSprites.includes(source));
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const loadSprite = (finePointer && !reducedMotion) || debug;
  const gazeEnabled = finePointer && !reducedMotion && spriteReady && !spriteError && !debug;
  const gaze = useCursorGaze(gazeEnabled);
  const loadBlink = finePointer && !reducedMotion && !debug && !spriteError;
  const blinkPhase = useNeutralBlink(
    gazeEnabled && gaze === HERO_NEUTRAL_FRAME && blinkReady && !blinkError,
  );

  return (
    <AvatarExperienceView
      debug={debug}
      activeFrame={debug ? manualFrame : gaze}
      gazeEnabled={gazeEnabled}
      loadSprite={loadSprite}
      spriteReady={spriteReady}
      spriteError={spriteError}
      loadBlink={loadBlink}
      blinkReady={blinkReady}
      blinkError={blinkError}
      blinkPhase={blinkPhase}
      onBlinkLoad={() => setBlinkReady(true)}
      onBlinkError={() => {
        console.error("Could not load the neutral blink sprite.");
        setBlinkError(true);
      }}
      onSpriteLoad={(source) => setLoadedSprites((loaded) => (
        loaded.includes(source) ? loaded : [...loaded, source]
      ))}
      onSpriteError={(source) => {
        console.error("Could not load the hero gaze sprite.", source);
        setSpriteError(true);
      }}
      onToggleDebug={() => setDebug((value) => !value)}
      onCloseDebug={() => setDebug(false)}
      onSelectFrame={setManualFrame}
    />
  );
}
