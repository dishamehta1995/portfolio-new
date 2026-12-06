"use client";

import { useEffect, useRef, useState } from "react";
import { AvatarExperience } from "@/components/avatar/AvatarExperience";
import { ThemeToggle } from "@/components/theme-toggle";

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
    if (!scene || !canvas || !context || reducedMotion) return;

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
      const avatar = scene.querySelector<HTMLElement>(".avatar-column");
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
        const heroCopy = scene.querySelector<HTMLElement>(".hero-copy");
        const avatar = scene.querySelector<HTMLElement>(".avatar-column");
        const heroMeta = scene.querySelector<HTMLElement>(".hero-index");
        const modeControl = scene.querySelector<HTMLElement>(".hero-mode-control");
        const playhead = { frame: 0 };

        gsap.set(canvas, { autoAlpha: 0, transformOrigin: "50% 50%" });

        const timeline = gsap.timeline({ paused: true });
        timeline.to(canvas, { autoAlpha: 1, duration: 0.2, ease: "power1.out" }, 0);
        if (nav) timeline.to(nav, { autoAlpha: 0, y: -14, duration: 0.28, ease: "power2.in" }, 0);
        if (heroCopy) timeline.to(heroCopy, { autoAlpha: 0, y: -24, duration: 0.32, ease: "power2.in" }, 0);
        if (avatar) timeline.to(avatar, { autoAlpha: 0, duration: 0.22, ease: "power1.in" }, 0);
        if (heroMeta) timeline.to(heroMeta, { autoAlpha: 0, duration: 0.18 }, 0);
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
          let trigger: ReturnType<typeof ScrollTrigger.create> | undefined;
          trigger = ScrollTrigger.create({
            trigger: scene,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 3)}`,
            pin: true,
            anticipatePin: 1,
            onEnter: () => timeline.play(0),
            onEnterBack: () => timeline.play(0),
          });
          timeline.eventCallback("onComplete", () => {
            trigger?.kill(true);
            ScrollTrigger.refresh();
            window.requestAnimationFrame(() => {
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth", block: "start" });
            });
          });
          cleanup = () => {
            trigger?.kill();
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
    <section ref={sceneRef} className="hero-scene" aria-label="Portfolio introduction">
      <canvas ref={canvasRef} className="hero-exit-canvas" aria-hidden="true" />
      <div className="hero-scene-content">
        <nav className="topbar" aria-label="Main navigation">
          <a className="wordmark" href="#top">disha<span>.</span></a>
          <div className="nav-center">
            <a href="#about">ABOUT</a>
            <a href="#work">WORK</a>
            <a href="#engineering">ENGINEERING</a>
            <a href="#ai-lab">AI LAB</a>
            <a href="#writing">WRITING</a>
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="nav-link" href="#contact">LET’S TALK ↗</a>
          </div>
        </nav>

        <section className="hero" id="hero-interaction-region">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU</p>
            <h1>Building things<br />for the <em>web.</em></h1>
            <p className="hero-description">
              Hello, I’m Disha — a software engineer who enjoys thoughtful interfaces,
              scalable frontend platforms and bringing complex ideas to life.
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#work">Explore my work <span>↘</span></a>
              <a className="text-link" href="#contact">Have a project in mind?</a>
            </div>
            <div className="hero-meta">
              <span>FRONTEND ENGINEERING</span><i /> <span>PLATFORM THINKING</span><i /> <span>AI EXPLORATION</span>
            </div>
          </div>
          <div className="avatar-column"><AvatarExperience /></div>
          <span className="hero-index">01 — A LITTLE INTRODUCTION</span>
        </section>

        <div className="hero-mode-control" aria-label="Choose hero transition playback mode">
          <span>TRANSITION MODE</span>
          <div className="hero-mode-switch">
            <button type="button" aria-pressed={mode === "scroll"} onClick={() => setMode("scroll")}>On scroll</button>
            <button type="button" aria-pressed={mode === "auto"} onClick={() => setMode("auto")}>Autoplay</button>
          </div>
          <span className="hero-mode-status">
            {reducedMotion ? "Reduced motion is enabled" : assetFailed ? "Add laptop-exit-sequence.webp to public/avatars/disha" : assetReady ? "16 frames · ready" : "Loading transition frames"}
          </span>
        </div>
      </div>
    </section>
  );
}
