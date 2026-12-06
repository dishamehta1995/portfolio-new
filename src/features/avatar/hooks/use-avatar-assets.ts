"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WAVE_PRELOAD_ASSETS } from "../lib/avatar-assets";

export function useAvatarAssets(enabled: boolean) {
  const [preloadStarted, setPreloadStarted] = useState(false);
  const [settledCount, setSettledCount] = useState(0);
  const settledAssets = useRef(new Set<string>());

  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = window.requestAnimationFrame(() => setPreloadStarted(true));
    return () => window.cancelAnimationFrame(frame);
  }, [enabled]);

  const onWaveAssetSettled = useCallback((source: string, loaded: boolean) => {
    if (settledAssets.current.has(source)) return;
    settledAssets.current.add(source);
    if (!loaded) {
      console.error(`Failed to load avatar animation image: ${source}`);
    }
    setSettledCount(settledAssets.current.size);
  }, []);

  return {
    preloadWaveAssets: preloadStarted,
    waveAssetsSettled: preloadStarted && settledCount >= WAVE_PRELOAD_ASSETS.length,
    onWaveAssetSettled,
  };
}
