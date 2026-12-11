"use client";

import { useCallback, useState } from "react";
import type { AvatarState } from "../lib/avatar-assets";
import { useAvatarAssets } from "../hooks/use-avatar-assets";
import { useAvatarIntroduction } from "../hooks/use-avatar-introduction";
import { useCursorGaze } from "../hooks/use-cursor-gaze";
import { useReducedMotion } from "../hooks/use-reduced-motion";
import { AvatarExperienceView } from "./AvatarExperienceView";
import "../styles/avatar.css";

export function AvatarExperience() {
  const [mode, setMode] = useState<"intro" | "interactive">("intro");
  const [debug, setDebug] = useState(false);
  const [introReplay, setIntroReplay] = useState(0);
  const reducedMotion = useReducedMotion();
  const { preloadWaveAssets, waveAssetsSettled, onWaveAssetSettled } = useAvatarAssets(!reducedMotion);
  const gazeEnabled = mode === "interactive" && !reducedMotion;
  const gaze = useCursorGaze(gazeEnabled);

  const finishIntroduction = useCallback(() => setMode("interactive"), []);
  const { manualState, selectState: selectManualState, reset } = useAvatarIntroduction({
    mode,
    reducedMotion,
    assetsReady: waveAssetsSettled,
    replayKey: introReplay,
    onComplete: finishIntroduction,
  });
  const activeState = debug || mode === "intro" ? manualState : gaze;

  const replay = () => {
    reset();
    setMode("intro");
    setIntroReplay((count) => count + 1);
  };

  const selectState = (state: AvatarState) => {
    selectManualState(state);
    setDebug(true);
  };

  return (
    <AvatarExperienceView
      mode={mode}
      debug={debug}
      activeState={activeState}
      gazeEnabled={gazeEnabled}
      preloadWaveAssets={preloadWaveAssets}
      onWaveAssetSettled={onWaveAssetSettled}
      onToggleDebug={() => setDebug((isDebugging) => !isDebugging)}
      onReplay={replay}
      onCloseDebug={() => setDebug(false)}
      onSelectState={selectState}
    />
  );
}