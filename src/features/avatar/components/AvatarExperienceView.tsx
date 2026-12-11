"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { HERO_GAZE_BLEND_MS, HERO_GAZE_SPRITES, HERO_NEUTRAL_BLINK_SPRITE, HERO_NEUTRAL_FRAME, HERO_NEUTRAL_IMAGE, heroGazeLabel } from "../lib/hero-gaze";
import type { NeutralBlinkPhase } from "../hooks/use-neutral-blink";

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

function poseStyle(frame: number) {
  return {
    backgroundImage: `url("${HERO_GAZE_SPRITES[Math.floor(frame / 7)]}")`,
    backgroundPosition: `${(frame % 7) * 100 / 6}% 0%`,
    animationDuration: `${HERO_GAZE_BLEND_MS}ms`,
  };
}

function GazeSprite({ frame }: { frame: number }) {
  const [transition, setTransition] = useState({ from: frame, to: frame });
  if (transition.to !== frame) {
    setTransition({ from: transition.to, to: frame });
  }

  return (
    <div className="avatar-gaze-sprite" aria-hidden="true">
      {transition.from !== transition.to && (
        <div
          key={`out-${transition.from}-${transition.to}`}
          className="avatar-gaze-pose avatar-gaze-pose-out"
          data-frame={transition.from}
          style={poseStyle(transition.from)}
        />
      )}
      <div
        key={`in-${transition.to}`}
        className={transition.from === transition.to ? "avatar-gaze-pose" : "avatar-gaze-pose avatar-gaze-pose-in"}
        data-frame={transition.to}
        style={poseStyle(transition.to)}
      />
    </div>
  );
}

interface AvatarExperienceViewProps {
  debug: boolean;
  activeFrame: number;
  gazeEnabled: boolean;
  loadSprite: boolean;
  spriteReady: boolean;
  spriteError: boolean;
  loadBlink: boolean;
  blinkReady: boolean;
  blinkError: boolean;
  blinkPhase: NeutralBlinkPhase;
  onBlinkLoad: () => void;
  onBlinkError: () => void;
  onSpriteLoad: (source: string) => void;
  onSpriteError: (source: string) => void;
  onToggleDebug: () => void;
  onCloseDebug: () => void;
  onSelectFrame: (frame: number) => void;
}

export function AvatarExperienceView({
  debug, activeFrame, gazeEnabled, loadSprite, spriteReady, spriteError,
  loadBlink, blinkReady, blinkError, blinkPhase, onBlinkLoad, onBlinkError,
  onSpriteLoad, onSpriteError, onToggleDebug, onCloseDebug, onSelectFrame,
}: AvatarExperienceViewProps) {
  const showSprite = loadSprite && spriteReady && !spriteError;

  return (
    <div className="avatar-demo">
      {IS_DEVELOPMENT && (
        <div className="avatar-topline">
          <Button className="quiet-button" onClick={onToggleDebug} size="small" variant="quiet">
            {debug ? "Hide controls −" : "Preview states +"}
          </Button>
        </div>
      )}
      <div id="avatar-interaction-surface" className="avatar-interaction-surface">
        <div className="avatar-image-wrap" data-frame={activeFrame} role="img" aria-label="Disha seated with headphones behind her laptop">
          <Image
            src={HERO_NEUTRAL_IMAGE}
            alt=""
            fill
            priority
            unoptimized
            sizes="(max-width: 800px) 90vw, 560px"
            className="avatar-image"
            style={{ visibility: showSprite ? "hidden" : "visible" }}
          />
          {loadSprite && HERO_GAZE_SPRITES.map((source) => (
            <Image
              key={source}
              src={source}
              alt=""
              width={4995}
              height={800}
              unoptimized
              loading="eager"
              onLoad={() => onSpriteLoad(source)}
              onError={() => onSpriteError(source)}
              className="avatar-gaze-source"
            />
          ))}
          {showSprite && <GazeSprite frame={activeFrame} />}
          {loadBlink && (
            <Image
              src={HERO_NEUTRAL_BLINK_SPRITE}
              alt=""
              width={256}
              height={48}
              unoptimized
              loading="eager"
              onLoad={onBlinkLoad}
              onError={onBlinkError}
              className="avatar-blink-source"
            />
          )}
          {showSprite && gazeEnabled && !debug && activeFrame === HERO_NEUTRAL_FRAME
            && loadBlink && blinkReady && !blinkError && blinkPhase !== 0 && (
            <div
              className="avatar-neutral-blink"
              data-phase={blinkPhase}
              aria-hidden="true"
              style={{
                backgroundImage: `url("${HERO_NEUTRAL_BLINK_SPRITE}")`,
                backgroundPosition: blinkPhase === 1 ? "0% 0%" : "100% 0%",
              }}
            />
          )}
        </div>
        <div className="avatar-hint">
          {gazeEnabled ? "Move your cursor around me" : "Here with you"}
        </div>
        {spriteError && <p className="avatar-load-error" role="status">Cursor animation could not load.</p>}
        {blinkError && <p className="avatar-load-error" role="status">Blink animation could not load.</p>}
      </div>
      {IS_DEVELOPMENT && debug && (
        <div className="debug-panel">
          <div className="debug-heading">
            <span>STATE PLAYGROUND</span>
            <IconButton label="Close state playground" onClick={onCloseDebug}>×</IconButton>
          </div>
          <div className="debug-grid">
            {Array.from({ length: 35 }, (_, frame) => (
              <Button
                key={frame}
                className={activeFrame === frame ? "debug-state active" : "debug-state"}
                size="small"
                onClick={() => onSelectFrame(frame)}>
                {heroGazeLabel(frame)}
              </Button>
            ))}
          </div>
          <p>Hide controls to return to cursor gaze.</p>
        </div>
      )}
    </div>
  );
}
