"use client";

import { useCallback, useState } from "react";
import type { AvatarState } from "./avatar-assets";
import { AvatarExperienceView } from "./AvatarExperienceView";
import { useAvatarAssets } from "./use-avatar-assets";
import { useAvatarIntroduction } from "./use-avatar-introduction";
import { useCursorGaze } from "./use-cursor-gaze";
import { useReducedMotion } from "./use-reduced-motion";
import "./avatar.css";

export function AvatarExperience() {
  const [mode, setMode] = useState<"intro" | "interactive">("intro");
  const [debug, setDebug] = useState(false);
  const [introReplay, setIntroReplay] = useState(0);
  const reducedMotion = useReducedMotion();
  const gazeAssetsReady = useAvatarAssets();
  const gaze = useCursorGaze(mode === "interactive" && gazeAssetsReady);

  const finishIntroduction = useCallback(() => setMode("interactive"), []);
  const { manualState, selectState: selectManualState, reset } = useAvatarIntroduction({
    mode,
    reducedMotion,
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
      gazeAssetsReady={gazeAssetsReady}
      onToggleDebug={() => setDebug((isDebugging) => !isDebugging)}
      onReplay={replay}
      onCloseDebug={() => setDebug(false)}
      onSelectState={selectState}
    />
  );
}