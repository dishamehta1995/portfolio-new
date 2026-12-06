"use client";

import Image from "next/image";
import { ASSET_LABELS, AVATAR_ASSETS, type AvatarState } from "../lib/avatar-assets";

const AVATAR_STATES = Object.keys(AVATAR_ASSETS) as AvatarState[];

interface AvatarExperienceViewProps {
  mode: "intro" | "interactive";
  debug: boolean;
  activeState: AvatarState;
  gazeAssetsReady: boolean;
  onToggleDebug: () => void;
  onReplay: () => void;
  onCloseDebug: () => void;
  onSelectState: (state: AvatarState) => void;
}

export function AvatarExperienceView({
  mode,
  debug,
  activeState,
  gazeAssetsReady,
  onToggleDebug,
  onReplay,
  onCloseDebug,
  onSelectState,
}: AvatarExperienceViewProps) {
  return (
    <div className="avatar-demo">
      <div className="avatar-topline">
        <span className="avatar-live">
          <i /> {mode === "intro" ? "SAYING HELLO" : "HERE WITH YOU"}
        </span>
        <button className="quiet-button" onClick={onToggleDebug}>
          {debug ? "Hide controls −" : "Preview states +"}
        </button>
      </div>

      <div
        id="avatar-interaction-surface"
        className="avatar-interaction-surface"
        aria-label="Interactive avatar. Move your pointer anywhere in the hero to change where the character looks.">
        <div className="avatar-image-wrap" data-state={activeState}>
          <Image
            src={AVATAR_ASSETS[activeState]}
            alt={"Disha avatar: " + ASSET_LABELS[activeState]}
            fill
            priority
            unoptimized
            sizes="(max-width: 760px) 92vw, 460px"
            className="avatar-image"
          />
        </div>
        <div className="avatar-hint" aria-live="polite">
          {mode === "intro"
            ? "A little hello…"
            : gazeAssetsReady
              ? "Move your cursor around me"
              : "Loading avatar…"}
        </div>
      </div>

      <div className="avatar-controls">
        <span className="state-label">{ASSET_LABELS[activeState]}</span>
        <button className="replay-button" onClick={onReplay} aria-label="Replay greeting">
          ↻ Replay hello
        </button>
      </div>

      {debug && (
        <div className="debug-panel">
          <div className="debug-heading">
            <span>STATE PLAYGROUND</span>
            <button onClick={onCloseDebug} aria-label="Close state playground">
              ×
            </button>
          </div>
          <div className="debug-grid">
            {AVATAR_STATES.map((state) => (
              <button
                key={state}
                className={activeState === state ? "debug-state active" : "debug-state"}
                onClick={() => onSelectState(state)}>
                {ASSET_LABELS[state]}
              </button>
            ))}
          </div>
          <p>Choose a supplied pose to preview it. Hide controls to return to cursor gaze.</p>
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        Current avatar state: {ASSET_LABELS[activeState]}
      </span>
    </div>
  );
}
