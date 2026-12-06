"use client";

import { useEffect, useRef, useState } from "react";
import { Header } from "@/components/layout/Header";
import { AvatarExperience } from "./AvatarExperience";

type PlaybackMode = "scroll" | "auto";

const SPRITE_URL = "/avatars/disha/laptop-exit-sequence.webp";
const SPRITE_WIDTH = 1660;
const SPRITE_HEIGHT = 948;
const FRAME_WIDTH = 415;
const FRAME_HEIGHT = 237;
const FRAME_COUNT = 16;
const COLUMNS = 4;

export function HeroExitExperience() {
  const sceneRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<PlaybackMode>("scroll");
  const [assetReady, setAssetReady] = useState(false);
  const [assetFailed, setAssetFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const prefersReducedMotion = reducedMotion
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!scene || !canvas || !context || prefersReducedMotion) return;

    let cancelled = false;
    let cleanup = () => {};
    let resizeObserver: ResizeObserver | undefined;
    const sprite = new window.Image();
    sprite.decoding = "async";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, scene.clientWidth);
      const height = Math.max(1, scene.clientHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (frameValue: number) => {
      const avatar = scene.querySelector<HTMLElement>(".avatar-animation-visual");
      if (!avatar || !sprite.complete || !sprite.naturalWidth) return;

      const frame = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(frameValue)));
      const sx = (frame % COLUMNS) * FRAME_WIDTH;
      const sy = Math.floor(frame / COLUMNS) * FRAME_HEIGHT;
      const sceneRect = scene.getBoundingClientRect();
      const avatarRect = avatar.getBoundingClientRect();

      // Keep the storyboard's original 16:9 composition in the same hero
      // column as the interactive portrait. No viewport-sized zoom or crop.
      const width = Math.min(avatarRect.width, avatarRect.height * (FRAME_WIDTH / FRAME_HEIGHT));
      const height = width * (FRAME_HEIGHT / FRAME_WIDTH);
      const x = avatarRect.left - sceneRect.left + (avatarRect.width - width) / 2;
      const y = avatarRect.top - sceneRect.top + (avatarRect.height - height) / 2;

      context.clearRect(0, 0, scene.clientWidth, scene.clientHeight);
      context.drawImage(sprite, sx, sy, FRAME_WIDTH, FRAME_HEIGHT, x, y, width, height);
      canvas.dataset.frame = String(frame + 1).padStart(2, "0");
    };

    const setup = async () => {
      try {
        sprite.src = SPRITE_URL;
        await sprite.decode();
        if (cancelled) return;

        if (sprite.naturalWidth !== SPRITE_WIDTH || sprite.naturalHeight !== SPRITE_HEIGHT) {
          throw new Error(
            `Unexpected sprite dimensions: ${sprite.naturalWidth}×${sprite.naturalHeight}; expected ${SPRITE_WIDTH}×${SPRITE_HEIGHT}.`,
          );
        }

        resize();
        draw(0);
        setAssetReady(true);
        setAssetFailed(false);

        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const nav = scene.querySelector<HTMLElement>(".topbar");
        const intro = scene.querySelector<HTMLElement>(".avatar-animation-intro");
        const avatar = scene.querySelector<HTMLElement>(".avatar-animation-visual");
        const modeControl = scene.querySelector<HTMLElement>(".avatar-animation-mode-control");
        const playhead = { frame: 0 };

        gsap.set(canvas, { autoAlpha: 0, transformOrigin: "50% 50%" });

        const timeline = gsap.timeline({ paused: true });
        timeline.to(canvas, { autoAlpha: 1, duration: 0.2, ease: "power1.out" }, 0);
        if (nav) timeline.to(nav, { autoAlpha: 0, y: -14, duration: 0.28, ease: "power2.in" }, 0);
        if (intro) timeline.to(intro, { autoAlpha: 0, y: -24, duration: 0.32, ease: "power2.in" }, 0);
        if (avatar) timeline.to(avatar, { autoAlpha: 0, duration: 0.22, ease: "power1.in" }, 0);
        if (modeControl) timeline.to(modeControl, { autoAlpha: 0, y: -8, duration: 0.18 }, 0);
        timeline.to(
          playhead,
          {
            frame: FRAME_COUNT - 1,
            duration: 1.35,
            ease: "none",
            onUpdate: () => draw(playhead.frame),
          },
          0.08,
        );

        if (mode === "scroll") {
          const trigger = ScrollTrigger.create({
            trigger: scene,
            animation: timeline,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.65)}`,
            scrub: 0.35,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
          cleanup = () => {
            trigger.kill();
            timeline.kill();
          };
        } else {
          const trigger = ScrollTrigger.create({
            trigger: scene,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 3)}`,
            pin: true,
            anticipatePin: 1,
            onEnter: () => timeline.play(0),
            onEnterBack: () => timeline.play(0),
          });
          timeline.eventCallback("onComplete", () => {
            trigger.kill(true);
            ScrollTrigger.refresh();
            window.requestAnimationFrame(() => {
              document.querySelector("#animation-end")?.scrollIntoView({ behavior: "smooth", block: "start" });
            });
          });
          cleanup = () => {
            trigger.kill();
            timeline.kill();
          };
        }

        const onResize = () => {
          resize();
          draw(playhead.frame);
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize, { passive: true });
        resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(scene);
        const previousCleanup = cleanup;
        cleanup = () => {
          window.removeEventListener("resize", onResize);
          resizeObserver?.disconnect();
          previousCleanup();
        };
      } catch (error) {
        console.error("Could not initialize the hero exit sequence.", error);
        if (!cancelled) setAssetFailed(true);
      }
    };

    setAssetReady(false);
    setAssetFailed(false);
    void setup();

    return () => {
      cancelled = true;
      cleanup();
      resizeObserver?.disconnect();
    };
  }, [mode, reducedMotion]);

  return (
    <section ref={sceneRef} className="avatar-animation-scene" aria-label="Avatar laptop exit animation">
      <canvas ref={canvasRef} className="hero-exit-canvas" aria-hidden="true" />
      <div className="avatar-animation-scene__content">
        <Header sectionPrefix="/" />
        <div className="avatar-animation-hero">
          <div className="avatar-animation-intro">
            <p className="eyebrow"><span className="status-dot" /> AVATAR EXPERIMENT</p>
            <h1>A little hello,<br />then <em>off we go.</em></h1>
            <p className="avatar-animation-description">
              Watch Disha’s avatar leave the laptop in a scroll-controlled 16-frame sequence.
            </p>
          </div>
          <div className="avatar-animation-visual">
            <AvatarExperience />
          </div>
        </div>
        <div className="avatar-animation-mode-control" aria-label="Choose animation playback mode">
          <span>TRANSITION MODE</span>
          <div className="avatar-animation-mode-switch">
            <button type="button" aria-pressed={mode === "scroll"} onClick={() => setMode("scroll")}>On scroll</button>
            <button type="button" aria-pressed={mode === "auto"} onClick={() => setMode("auto")}>Autoplay</button>
          </div>
          <span className="avatar-animation-mode-status">
            {reducedMotion ? "Reduced motion is enabled" : assetFailed ? "Add laptop-exit-sequence.webp to public/avatars/disha" : assetReady ? "16 frames · ready" : "Loading transition frames"}
          </span>
        </div>
      </div>
    </section>
  );
}
