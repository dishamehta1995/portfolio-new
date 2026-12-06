"use client";

import { useEffect, useRef, useState } from "react";

type PlaybackMode = "auto" | "scroll";

const SPRITE_URL = "/avatars/disha/laptop-exit-sequence.webp";
const FRAME_WIDTH = 404;
const FRAME_HEIGHT = 225;
const FRAME_COUNT = 16;
const SPRITE_COLUMNS = 4;

export function AvatarScrollTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<PlaybackMode>("scroll");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!section || !canvas || !context) return;

    let cancelled = false;
    let cleanupAnimation: (() => void) | undefined;
    let autoTween: { kill: () => void } | undefined;
    let autoTrigger: { kill: () => void } | undefined;
    let previousOverflow: string | null = null;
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
      context.fillStyle = "#f7dfe5";
      context.fillRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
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
      canvas.dataset.frame = String(safeFrame + 1).padStart(2, "0");
      if (safeFrame === FRAME_COUNT - 1 && canvas.dataset.complete !== "true") {
        canvas.dataset.complete = "true";
        setComplete(true);
      } else if (safeFrame < FRAME_COUNT - 1 && canvas.dataset.complete === "true") {
        canvas.dataset.complete = "false";
        setComplete(false);
      }
    };

    const setup = async () => {
      try {
        await sprite.decode();
        if (cancelled) return;

        resizeCanvas();
        drawFrame(0);
        setReady(true);
        setFailed(false);

        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const playhead = { frame: 0 };
        if (mode === "scroll") {
          const animation = gsap.to(playhead, {
            frame: FRAME_COUNT - 1,
            ease: "none",
            onUpdate: () => drawFrame(playhead.frame),
          });
          const trigger = ScrollTrigger.create({
            trigger: section,
            animation,
            start: "top top",
            end: () => `+=${window.innerWidth < 700 ? 1050 : 1350}`,
            scrub: 0.45,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
          cleanupAnimation = () => {
            trigger.kill();
            animation.kill();
          };
        } else {
          autoTrigger = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=100%",
            pin: true,
            once: true,
            anticipatePin: 1,
            onEnter: () => {
              previousOverflow = document.documentElement.style.overflow;
              document.documentElement.style.overflow = "hidden";
              autoTween = gsap.to(playhead, {
                frame: FRAME_COUNT - 1,
                duration: 3.4,
                ease: "none",
                onUpdate: () => drawFrame(playhead.frame),
                onComplete: () => {
                  setComplete(true);
                  if (previousOverflow !== null) {
                    document.documentElement.style.overflow = previousOverflow;
                    previousOverflow = null;
                  }
                  autoTrigger?.kill();
                  ScrollTrigger.refresh();
                },
              });
            },
          });
          cleanupAnimation = () => {
            autoTrigger?.kill();
            autoTween?.kill();
            if (previousOverflow !== null) {
              document.documentElement.style.overflow = previousOverflow;
              previousOverflow = null;
            }
          };
        }

        const onResize = () => {
          resizeCanvas();
          drawFrame(playhead.frame);
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize, { passive: true });
        const previousCleanup = cleanupAnimation;
        cleanupAnimation = () => {
          window.removeEventListener("resize", onResize);
          previousCleanup?.();
        };
      } catch (error) {
        console.error("Unable to initialize the avatar exit sequence.", error);
        if (!cancelled) setFailed(true);
      }
    };

    setReady(false);
    setComplete(false);
    sprite.src = SPRITE_URL;
    void setup();

    return () => {
      cancelled = true;
      cleanupAnimation?.();
    };
  }, [mode]);

  return (
    <section
      ref={sectionRef}
      className="avatar-scroll-transition"
      aria-label="Disha closes her laptop, gets up and walks away from her desk"
    >
      <div className="avatar-scroll-copy">
        <span className="scroll-transition-kicker"><i /> A CHANGE OF PERSPECTIVE</span>
        <h2>Time to step<br />away for a <em>bit.</em></h2>
        <p>
          I wrap up, push back from the desk and head out. A small transition
          before we get into the work behind the pixels.
        </p>
        <div className="avatar-playback-controls" aria-label="Choose animation playback">
          <span>TRY THE TRANSITION</span>
          <div className="avatar-mode-switch">
            <button type="button" aria-pressed={mode === "auto"} onClick={() => setMode("auto")}>
              Autoplay
            </button>
            <button type="button" aria-pressed={mode === "scroll"} onClick={() => setMode("scroll")}>
              On scroll
            </button>
          </div>
        </div>
        <span className="scroll-transition-instruction">
          {failed
            ? "ANIMATION ASSET NOT FOUND"
            : !ready
              ? "PREPARING THE ANIMATION"
              : mode === "auto"
                ? complete ? "READY FOR THE NEXT CHAPTER" : "WATCH THE SEQUENCE"
                : "SCROLL TO PLAY · SCROLL UP TO REWIND"}
          {mode === "scroll" && <span aria-hidden="true"> ↓</span>}
        </span>
      </div>

      <div className="avatar-scroll-stage">
        <canvas
          ref={canvasRef}
          className="avatar-scroll-canvas"
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          role="img"
          aria-label="Sixteen-frame sequence of Disha closing her laptop, standing up and walking away, ending with an empty chair"
        />
        {!ready && !failed && <span className="avatar-scroll-loading">Loading the little exit sequence…</span>}
        {failed && <span className="avatar-scroll-loading">Add laptop-exit-sequence.webp to public/avatars/disha/</span>}
        <span className="avatar-scroll-frame" aria-hidden="true">
          {complete ? "SEE YOU IN THE NEXT SECTION" : `16-FRAME SEQUENCE`}
        </span>
      </div>
    </section>
  );
}
