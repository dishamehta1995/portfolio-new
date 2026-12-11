"use client";

import { useEffect, useRef, useState } from "react";
import { WORK_DESK_SPRITE_SOURCE, WORK_WALK_SPRITE_SOURCE } from "../data/work-desk-assets";
import { getWorkDeskPose } from "../lib/work-desk-progress";

export function WorkDeskScene() {
  const spriteRef = useRef<HTMLDivElement>(null);
  const walkViewportRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isReleased, setIsReleased] = useState(false);

  useEffect(() => {
    const section = document.getElementById("work");
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setIsReady(true);
      },
      { rootMargin: "120% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const section = document.getElementById("work");
    const projectGrid = section?.querySelector(".project-grid");
    const scene = section?.querySelector<HTMLElement>(".work-desk-scene");
    const nextSection = section?.nextElementSibling;
    if (!section || !projectGrid || !scene || !nextSection) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let currentProgress = 0;
    let layoutFrame = 0;
    const updateFrame = () => {
      const sprite = spriteRef.current;
      const walkViewport = walkViewportRef.current;
      const walker = walkerRef.current;
      if (!sprite || !walkViewport || !walker) return;

      const pose = motionPreference.matches ? { deskFrame: 11, walk: null } : getWorkDeskPose(currentProgress);
      const frame = pose.deskFrame;
      sprite.style.backgroundPosition = `${(frame % 5) * 25}% ${Math.floor(frame / 5) * 20}%`;
      sprite.dataset.frame = String(frame + 1);
      walkViewport.hidden = !pose.walk;
      if (!pose.walk) return;

      const bounds = sprite.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const walkHeight = bounds.width * 0.7;
      const walkWidth = walkHeight * (512 / 768);
      const offscreenCenter = viewportWidth + walkWidth / 2;
      const entering = pose.walk.direction === "enter";
      const deskCenter = bounds.left + bounds.width * (entering ? 0.7 : 0.6);
      const center = entering
        ? offscreenCenter + (deskCenter - offscreenCenter) * pose.walk.progress
        : deskCenter + (offscreenCenter - deskCenter) * pose.walk.progress;

      // Clip at the viewport edge, not at the desk sprite's cell boundary.
      walkViewport.style.left = `${-bounds.left}px`;
      walkViewport.style.width = `${viewportWidth}px`;
      walkViewport.style.height = `${walkHeight}px`;
      walkViewport.style.bottom = `${-walkHeight * (41 / 768)}px`;
      walker.style.width = `${walkWidth}px`;
      walker.style.transform = `translateX(${center - walkWidth / 2}px) scaleX(${entering ? -1 : 1})`;
      walker.style.backgroundPosition = `${(pose.walk.frame % 4) * (100 / 3)}% ${Math.floor(pose.walk.frame / 4) * 100}%`;
      walker.dataset.frame = String(pose.walk.frame + 1);
      walker.dataset.direction = pose.walk.direction;
    };
    const updateFixedRight = () => {
      const sectionStyle = window.getComputedStyle(section);
      const contentRight = section.getBoundingClientRect().right - Number.parseFloat(sectionStyle.paddingRight);
      const fixedRight = window.innerWidth - contentRight;
      scene.style.setProperty("--work-desk-fixed-right", `${fixedRight}px`);
    };

    const images = [WORK_DESK_SPRITE_SOURCE, WORK_WALK_SPRITE_SOURCE].map((source) => {
      const image = new window.Image();
      image.onerror = () => console.error(`Could not load work animation sprite: ${source}`);
      image.src = source;
      return image;
    });
    motionPreference.addEventListener("change", updateFrame);
    updateFrame();

    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          refreshPriority: -1,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            setIsVisible(self.isActive);
          },
          onRefresh: (self) => {
            setIsVisible(self.isActive);
          },
        });
        ScrollTrigger.create({
          trigger: projectGrid,
          refreshPriority: -1,
          start: "top bottom",
          endTrigger: nextSection,
          end: "top bottom",
          onToggle: (self) => {
            setIsPinned(self.isActive);
            setIsReleased(!self.isActive && self.progress === 1);
            if (self.isActive) updateFixedRight();
            currentProgress = self.progress;
            updateFrame();
            cancelAnimationFrame(layoutFrame);
            layoutFrame = requestAnimationFrame(updateFrame);
          },
          onRefresh: (self) => {
            setIsPinned(self.isActive);
            setIsReleased(!self.isActive && self.progress === 1);
            if (self.isActive) updateFixedRight();
            currentProgress = self.progress;
            updateFrame();
            cancelAnimationFrame(layoutFrame);
            layoutFrame = requestAnimationFrame(updateFrame);
          },
          onUpdate: (self) => {
            currentProgress = self.progress;
            updateFrame();
          },
        });
      });
      ScrollTrigger.refresh();
    };

    void setup();
    return () => {
      cancelled = true;
      cancelAnimationFrame(layoutFrame);
      motionPreference.removeEventListener("change", updateFrame);
      images.forEach((image) => { image.onerror = null; });
      context?.revert();
      scene.style.removeProperty("--work-desk-fixed-right");
    };
  }, [isReady]);

  if (!isReady) return null;

  return (
    <div
      className={`work-desk-scene${isVisible ? " is-visible" : ""}${isPinned ? " is-pinned" : ""}${isReleased ? " is-released" : ""}`}
      aria-hidden="true"
    >
      <div
        className="work-desk-sprite"
        ref={spriteRef}
        style={{ backgroundImage: `url("${WORK_DESK_SPRITE_SOURCE}")` }}
      />
      <div className="work-desk-walk-viewport" ref={walkViewportRef} hidden>
        <div
          className="work-desk-walker"
          ref={walkerRef}
          style={{ backgroundImage: `url("${WORK_WALK_SPRITE_SOURCE}")` }}
        />
      </div>
    </div>
  );
}
