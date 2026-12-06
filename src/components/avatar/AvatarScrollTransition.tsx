"use client";

import { useEffect, useRef, useState } from "react";

const SPRITE_URL = "/avatars/disha/chair-twirl-sprite.webp";
const FRAME_WIDTH = 564;
const FRAME_HEIGHT = 519;
const FRAME_COUNT = 12;
const SPRITE_COLUMNS = 6;

export function AvatarScrollTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!section || !canvas || !context) return;

    let cancelled = false;
    let cleanupScrollTrigger: (() => void) | undefined;
    const sprite = new window.Image();
    sprite.decoding = "async";

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(FRAME_WIDTH * dpr);
      canvas.height = Math.round(FRAME_HEIGHT * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (frame: number) => {
      const safeFrame = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(frame)));
      const sourceX = (safeFrame % SPRITE_COLUMNS) * FRAME_WIDTH;
      const sourceY = Math.floor(safeFrame / SPRITE_COLUMNS) * FRAME_HEIGHT;
      context.drawImage(
        sprite,
        sourceX,
        sourceY,
        FRAME_WIDTH,
        FRAME_HEIGHT,
        0,
        0,
        FRAME_WIDTH,
        FRAME_HEIGHT,
      );
      canvas.dataset.frame = String(safeFrame + 1);
    };

    const setup = async () => {
      try {
        await sprite.decode();
        if (cancelled) return;

        resizeCanvas();
        drawFrame(0);
        setReady(true);

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) return;

        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        const playhead = { frame: 0 };
        const animation = gsap.to(playhead, {
          frame: FRAME_COUNT - 1,
          ease: "none",
          onUpdate: () => drawFrame(playhead.frame),
        });

        const trigger = ScrollTrigger.create({
          trigger: section,
          animation,
          start: "top top",
          end: () => `+=${window.innerWidth < 700 ? 760 : 1100}`,
          scrub: 0.35,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        const onResize = () => {
          resizeCanvas();
          drawFrame(playhead.frame);
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize, { passive: true });

        cleanupScrollTrigger = () => {
          window.removeEventListener("resize", onResize);
          trigger.kill();
          animation.kill();
        };
      } catch (error) {
        console.error("Unable to initialize the avatar scroll sequence.", error);
        if (!cancelled) setFailed(true);
      }
    };

    sprite.src = SPRITE_URL;
    void setup();

    return () => {
      cancelled = true;
      cleanupScrollTrigger?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="avatar-scroll-transition"
      aria-label="A scroll-driven animation of Disha moving from her desk into a chair turn"
    >
      <div className="avatar-scroll-copy">
        <span className="scroll-transition-kicker"><i /> A CHANGE OF PERSPECTIVE</span>
        <h2>From heads-down<br />to <em>looking up.</em></h2>
        <p>
          A little movement between chapters. Scroll to see me close the laptop,
          push back from the desk and turn around.
        </p>
        <span className="scroll-transition-instruction">
          {failed ? "Animation unavailable" : ready ? "KEEP SCROLLING TO PLAY" : "PREPARING THE ANIMATION"}
          <span aria-hidden="true"> ↓</span>
        </span>
      </div>

      <div className="avatar-scroll-stage">
        <canvas
          ref={canvasRef}
          className="avatar-scroll-canvas"
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          role="img"
          aria-label="Twelve-frame illustration sequence: Disha closes her laptop and turns around in her office chair"
        />
        {!ready && !failed && <span className="avatar-scroll-loading">Loading the little chair moment…</span>}
        {failed && <span className="avatar-scroll-loading">The animation could not be loaded.</span>}
        <span className="avatar-scroll-frame" aria-hidden="true">A LITTLE RESET · 12 FRAMES</span>
      </div>
    </section>
  );
}
