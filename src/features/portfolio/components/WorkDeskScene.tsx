"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WORK_DESK_EMPTY_SOURCE, WORK_DESK_ENTRANCE_SOURCES, WORK_DESK_TYPING_SOURCES } from "../data/work-desk-assets";

const EMPTY_HOLD_END = 0.02;
const EMPTY_FADE_END = 0.04;
const FRAME_SCROLL_STEP = 0.02;
const ENTRANCE_START = EMPTY_HOLD_END;
const ENTRANCE_END = ENTRANCE_START + FRAME_SCROLL_STEP * WORK_DESK_ENTRANCE_SOURCES.length;
const TYPING_CYCLES = 5;

function getPoseAtProgress(progress: number) {
  if (progress < ENTRANCE_END) {
    const entranceProgress = Math.max(0, (progress - ENTRANCE_START) / (ENTRANCE_END - ENTRANCE_START));
    const index = Math.min(
      WORK_DESK_ENTRANCE_SOURCES.length - 1,
      Math.floor(entranceProgress * WORK_DESK_ENTRANCE_SOURCES.length),
    );
    return WORK_DESK_ENTRANCE_SOURCES[index];
  }

  const typingProgress = (progress - ENTRANCE_END) / (1 - ENTRANCE_END);
  const index = Math.floor(typingProgress * TYPING_CYCLES * WORK_DESK_TYPING_SOURCES.length)
    % WORK_DESK_TYPING_SOURCES.length;
  return WORK_DESK_TYPING_SOURCES[index];
}

export function WorkDeskScene() {
  const emptyImageRef = useRef<HTMLImageElement>(null);
  const poseImageRef = useRef<HTMLImageElement>(null);
  const lastPoseSource = useRef("");
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isReleased, setIsReleased] = useState(false);
  const [poseSource, setPoseSource] = useState(WORK_DESK_ENTRANCE_SOURCES[0]);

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
    const updateFixedRight = () => {
      const sectionStyle = window.getComputedStyle(section);
      const contentRight = section.getBoundingClientRect().right - Number.parseFloat(sectionStyle.paddingRight);
      const fixedRight = window.innerWidth - contentRight;
      scene.style.setProperty("--work-desk-fixed-right", `${fixedRight}px`);
    };

    [WORK_DESK_EMPTY_SOURCE, ...WORK_DESK_ENTRANCE_SOURCES, ...WORK_DESK_TYPING_SOURCES].forEach((source) => {
      const image = new window.Image();
      image.onerror = () => console.error(`Could not preload work desk image: ${source}`);
      image.src = source;
    });

    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            setIsVisible(self.isActive);
          },
        });
        ScrollTrigger.create({
          trigger: projectGrid,
          start: "top bottom",
          endTrigger: nextSection,
          end: "top bottom",
          onToggle: (self) => {
            setIsPinned(self.isActive);
            setIsReleased(!self.isActive && self.progress === 1);
            if (self.isActive) updateFixedRight();
            if (self.isActive && motionPreference.matches) {
              setPoseSource(WORK_DESK_TYPING_SOURCES[WORK_DESK_TYPING_SOURCES.length - 1]);
              if (emptyImageRef.current) emptyImageRef.current.style.opacity = "0";
              if (poseImageRef.current) poseImageRef.current.style.opacity = "1";
            }
          },
          onRefresh: (self) => {
            setIsPinned(self.isActive);
            setIsReleased(!self.isActive && self.progress === 1);
            if (self.isActive) updateFixedRight();
          },
          onUpdate: (self) => {
            if (motionPreference.matches) {
              if (emptyImageRef.current) emptyImageRef.current.style.opacity = "0";
              if (poseImageRef.current) poseImageRef.current.style.opacity = "1";
              return;
            }

            const progress = self.progress;
            const fadeProgress = Math.min(
              1,
              Math.max(0, (progress - EMPTY_HOLD_END) / (EMPTY_FADE_END - EMPTY_HOLD_END)),
            );
            const emptyOpacity = 1 - fadeProgress;
            const poseOpacity = fadeProgress;
            if (emptyImageRef.current) emptyImageRef.current.style.opacity = String(emptyOpacity);
            if (poseImageRef.current) poseImageRef.current.style.opacity = String(poseOpacity);

            const nextPose = getPoseAtProgress(progress);
            if (lastPoseSource.current !== nextPose) {
              lastPoseSource.current = nextPose;
              setPoseSource(nextPose);
            }
          },
        });
      });
      ScrollTrigger.refresh();
    };

    void setup();
    return () => {
      cancelled = true;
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
      <Image
        className="work-desk-empty"
        src={WORK_DESK_EMPTY_SOURCE}
        alt=""
        width={1673}
        height={940}
        unoptimized
        ref={emptyImageRef}
      />
      <Image
        className="work-desk-pose"
        src={poseSource}
        alt=""
        width={3000}
        height={1873}
        unoptimized
        ref={poseImageRef}
      />
    </div>
  );
}
