"use client";

import { useEffect, useState } from "react";
import { AVATAR_ASSETS, GAZE_ASSETS, WAVE_ASSETS } from "../lib/avatar-assets";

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

export function useAvatarAssets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const sources = [
      ...new Set([...GAZE_ASSETS, ...WAVE_ASSETS].map((state) => AVATAR_ASSETS[state])),
    ];
    const images = sources.map((source) => {
      const image = new window.Image();
      image.decoding = "async";
      image.src = source;
      return image;
    });

    const preload = async () => {
      const results = await Promise.allSettled(images.map(waitForImage));
      if (cancelled) return;

      const failures = results.flatMap((result, index) => {
        if (result.status === "fulfilled") return [];
        console.error(`Failed to load avatar image: ${sources[index]}`, result.reason);
        return [result];
      });
      if (failures.length) return;

      setReady(true);
    };

    void preload();
    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}
