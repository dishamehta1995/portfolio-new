"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { ASSET_LABELS, AVATAR_ASSETS, WAVE_PRELOAD_ASSETS, type AvatarState } from "../lib/avatar-assets";

const AVATAR_STATES = Object.keys(AVATAR_ASSETS) as AvatarState[];
const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

interface AvatarExperienceViewProps {
  mode: "intro" | "interactive";
  debug: boolean;
  activeState: AvatarState;
  gazeEnabled: boolean;
  preloadWaveAssets: boolean;
  onWaveAssetSettled: (source: string, loaded: boolean) => void;
  onToggleDebug: () => void;
  onReplay: () => void;
  onCloseDebug: () => void;
  onSelectState: (state: AvatarState) => void;
}

export function AvatarExperienceView({
  mode,
  debug,
  activeState,
  gazeEnabled,
  preloadWaveAssets,
  onWaveAssetSettled,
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
        {IS_DEVELOPMENT && (
          <Button className="quiet-button" onClick={onToggleDebug} size="small" variant="quiet">
            {debug ? "Hide controls −" : "Preview states +"}
          </Button>
        )}
      </div>

      <div
        id="avatar-interaction-surface"
        className="avatar-interaction-surface">
        <div className="avatar-image-wrap" data-state={activeState}>
          <Image
            src={AVATAR_ASSETS[activeState]}
            alt={"Disha avatar: " + ASSET_LABELS[activeState]}
            fill
            priority={activeState === "idle"}
            quality={85}
            sizes="(max-width: 760px) min(92vw, 450px), 450px"
            className="avatar-image"
          />
        </div>
        <div className="avatar-hint" aria-live="polite">
          {mode === "intro"
            ? "A little hello…"
            : gazeEnabled
              ? "Move your cursor around me"
              : "Motion reduced"}
        </div>
      </div>

      {preloadWaveAssets && (
        <div className="avatar-preload" aria-hidden="true">
          {WAVE_PRELOAD_ASSETS.map((state) => {
            const source = AVATAR_ASSETS[state];
            return (
              <Image
                key={state}
                src={source}
                alt=""
                width={713}
                height={788}
                quality={85}
                loading="eager"
                fetchPriority="low"
                onLoad={() => onWaveAssetSettled(source, true)}
                onError={() => onWaveAssetSettled(source, false)}
              />
            );
          })}
        </div>
      )}

      {IS_DEVELOPMENT && (
        <div className="avatar-controls">
          <span className="state-label">{ASSET_LABELS[activeState]}</span>
          <Button className="replay-button" onClick={onReplay} aria-label="Replay greeting" size="small" variant="quiet">
            ↻ Replay hello
          </Button>
        </div>
      )}

      {IS_DEVELOPMENT && debug && (
        <div className="debug-panel">
          <div className="debug-heading">
            <span>STATE PLAYGROUND</span>
            <IconButton label="Close state playground" onClick={onCloseDebug}>
              ×
            </IconButton>
          </div>
          <div className="debug-grid">
            {AVATAR_STATES.map((state) => (
              <Button
                key={state}
                className={activeState === state ? "debug-state active" : "debug-state"}
                size="small"
                onClick={() => onSelectState(state)}>
                {ASSET_LABELS[state]}
              </Button>
            ))}
          </div>
          <p>Choose a supplied pose to preview it. Hide controls to return to cursor gaze.</p>
        </div>
      )}
      <span className="avatar-sr-only" aria-live="polite">
        Current avatar state: {ASSET_LABELS[activeState]}
      </span>
    </div>
  );
}
