"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { advanceWalkPhaseByScroll, getWalkFrameIndex } from "@/features/avatar/lib/walk-progress";
import { WALK_FRAME_SOURCES, WALK_IDLE_SOURCE } from "@/features/avatar/lib/walk-assets";

const CAREER = [
  { number:"01", company:"Microsoft", role:"Software Engineer II", period:"JUL 2025 — PRESENT", intro:"Platform engineering for Teams Admin Center, supporting the shared foundations used by multiple product teams.", highlights:["Driving platform modernization across shared UI, infrastructure and release engineering","Building change-aware E2E quality systems and AI-powered engineering workflows","Identifying platform gaps and shaping cross-team initiatives"] },
  { number:"02", company:"Target", role:"Senior Engineer", period:"JUL 2022 — JUN 2025", intro:"Customer-facing commerce experiences and reusable frontend foundations across Registry and post-purchase journeys.", highlights:["Worked across Registry, Lists, Post Purchase, STOF and Deals","Led Lists microsite architecture and configuration-driven UI initiatives","Reduced JavaScript bundle size by 86% and first-load payload by 79%"] },
  { number:"03", company:"Amdocs", role:"Software Developer", period:"JUN 2021 — MAR 2022", intro:"Frontend application development with React, TypeScript and Redux.", highlights:["React and TypeScript application development","Frontend implementation and delivery workflows"] },
  { number:"04", company:"Media.net", role:"UI Developer", period:"APR 2019 — JUN 2021", intro:"Web products and frontend experiences across browser-based applications and content platforms.", highlights:["Web application and browser-extension development","WordPress plugin and frontend development"] },
  { number:"05", company:"OST Talent", role:"Front-end Developer", period:"SEP 2018 — MAR 2019", intro:"Responsive web development and bringing interface designs to life.", highlights:["Responsive UI implementation","Frontend interactions and animation"] },
  { number:"06", company:"Yrals Digital", role:"Front-end Developer", period:"DEC 2017 — AUG 2018", intro:"Building production web interfaces and strengthening frontend fundamentals.", highlights:["Frontend development","Responsive web experiences"] },
  { number:"07", company:"Online Becho", role:"Software Developer Intern", period:"JAN 2017 — MAY 2017", intro:"My first professional step into software development, learning by contributing to a working product team.", highlights:["Early software development experience"] },
];
const WALK_CYCLES_PER_SCROLL = 6.25;
const WALK_ENTRANCE_CYCLES_PER_SCROLL = WALK_CYCLES_PER_SCROLL;

export function CareerJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const loadedWalkFrames = useRef(new Set<number>());
  const scrollProgress = useRef(0);
  const entranceProgress = useRef(0);
  const exitProgress = useRef(0);
  const walkPhase = useRef(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [walkFrame, setWalkFrame] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isScrollingBackward, setIsScrollingBackward] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 801px)");
    const update = () => { setReducedMotion(motion.matches); setIsDesktop(desktop.matches); };
    update();
    motion.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => { motion.removeEventListener("change", update); desktop.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    let disposed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const idleImage = new window.Image();
        idleImage.onerror = () => {
          if (!disposed) console.error(`Could not load avatar idle pose: ${WALK_IDLE_SOURCE}`);
        };
        idleImage.src = WALK_IDLE_SOURCE;
        WALK_FRAME_SOURCES.forEach((source, index) => {
          const image = new window.Image();
          image.onload = () => {
            if (disposed) return;
            loadedWalkFrames.current.add(index);
            const frame = isDesktop
              ? getWalkFrameIndex(walkPhase.current / WALK_FRAME_SOURCES.length, WALK_FRAME_SOURCES.length)
              : getWalkFrameIndex(scrollProgress.current, WALK_FRAME_SOURCES.length);
            if (frame === index) {
              setWalkFrame(index);
            }
          };
          image.onerror = () => {
            if (!disposed) console.error(`Could not load avatar walking frame: ${source}`);
          };
          image.src = source;
        });
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(section);
    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, [isDesktop, reducedMotion]);

  useEffect(() => {
    if (isDesktop) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleStop = entries.find((entry) => entry.isIntersecting);
        const index = Number(visibleStop?.target.getAttribute("data-index"));
        if (!visibleStop || !Number.isInteger(index)) return;

        setActiveIndex(index);
        const progress = index / (CAREER.length - 1);
        scrollProgress.current = progress;
        if (!reducedMotion) {
          const frame = getWalkFrameIndex(progress, WALK_FRAME_SOURCES.length);
          if (loadedWalkFrames.current.has(frame)) setWalkFrame(frame);
        }
      },
      { rootMargin: "-40% 0px -45% 0px" },
    );
    section.querySelectorAll(".career-mobile-stop").forEach((stop) => observer.observe(stop));
    return () => observer.disconnect();
  }, [isDesktop, reducedMotion]);

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    let context: { revert: () => void } | undefined;
    let cancelled = false;
    let scrollStopTimer: ReturnType<typeof setTimeout> | undefined;
    const markAsScrolling = () => {
      setIsScrolling(true);
      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => setIsScrolling(false), 140);
    };

    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !sectionRef.current || !trackRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const track = trackRef.current!;
        const viewport = track.parentElement;
        if (!viewport) return;
        const walker = walkerRef.current;
        if (walker) {
          gsap.fromTo(walker, { x: () => -window.innerWidth }, {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                markAsScrolling();
                const progressDelta = self.progress - entranceProgress.current;
                if (self.progress === 0 || self.progress === 1) {
                  walkPhase.current = 0;
                } else {
                  walkPhase.current = advanceWalkPhaseByScroll(
                    walkPhase.current,
                    progressDelta,
                    WALK_FRAME_SOURCES.length,
                    WALK_ENTRANCE_CYCLES_PER_SCROLL,
                  );
                }
                entranceProgress.current = self.progress;
                setIsScrollingBackward(self.direction < 0);
                const frame = getWalkFrameIndex(
                  walkPhase.current / WALK_FRAME_SOURCES.length,
                  WALK_FRAME_SOURCES.length,
                );
                if (loadedWalkFrames.current.has(frame)) setWalkFrame(frame);
              },
            },
          });
        }
        const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const horizontalTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => "+=" + getDistance(),
            pin: true,
            scrub: 0.15,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              markAsScrolling();
              const progressDelta = self.progress - scrollProgress.current;
              if (self.progress === 0 || self.progress === 1) {
                walkPhase.current = 0;
              } else {
                walkPhase.current = advanceWalkPhaseByScroll(
                  walkPhase.current,
                  progressDelta,
                  WALK_FRAME_SOURCES.length,
                  WALK_CYCLES_PER_SCROLL,
                );
              }
              scrollProgress.current = self.progress;
              setIsScrollingBackward(self.direction < 0);
              const index = Math.min(CAREER.length - 1, Math.floor(self.progress * CAREER.length));
              setActiveIndex(index);
              const frame = getWalkFrameIndex(walkPhase.current / WALK_FRAME_SOURCES.length, WALK_FRAME_SOURCES.length);
              if (loadedWalkFrames.current.has(frame)) setWalkFrame(frame);
            },
          },
        });
        const pinTrigger = horizontalTween.scrollTrigger;
        if (walker && pinTrigger) {
          gsap.fromTo(walker, { x: 0 }, {
            x: () => window.innerWidth,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: () => pinTrigger.end,
              end: () => pinTrigger.end + window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                markAsScrolling();
                const progressDelta = self.progress - exitProgress.current;
                if (self.progress === 0 || self.progress === 1) {
                  walkPhase.current = 0;
                } else {
                  walkPhase.current = advanceWalkPhaseByScroll(
                    walkPhase.current,
                    progressDelta,
                    WALK_FRAME_SOURCES.length,
                    WALK_CYCLES_PER_SCROLL,
                  );
                }
                exitProgress.current = self.progress;
                setIsScrollingBackward(self.direction < 0);
                const frame = getWalkFrameIndex(
                  walkPhase.current / WALK_FRAME_SOURCES.length,
                  WALK_FRAME_SOURCES.length,
                );
                if (loadedWalkFrames.current.has(frame)) setWalkFrame(frame);
              },
            },
          });
        }
      }, sectionRef);
      ScrollTrigger.refresh();
    };
    void setup();
    return () => {
      cancelled = true;
      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      context?.revert();
    };
  }, [isDesktop, reducedMotion]);

  const active = CAREER[activeIndex];

  return (
    <section className={`career-journey ${isDesktop && !reducedMotion ? "career-journey-pinned" : "career-journey-static"}`} ref={sectionRef} aria-labelledby="career-journey-title">
      <div className="career-journey-heading">
        <p className="eyebrow">THE PATH SO FAR</p>
        <h3 id="career-journey-title">A journey through <em>engineering.</em></h3>
        <p className="career-journey-intro">From building interfaces to shaping the platforms and systems behind them. Every step added a new layer to how I think about engineering.</p>
      </div>

      <div className="career-journey-viewport">
        <div className="career-journey-track" ref={trackRef}>
          <div className="career-track-line" aria-hidden="true" />
          {CAREER.map((item, index) => (
            <article className={`career-stop ${activeIndex === index ? "is-active" : ""}`} key={item.company} aria-current={activeIndex === index ? "step" : undefined}>
              <div className="career-stop-top">
                <span className="career-stop-number">{item.number}</span>
                <span className="career-period">{item.period}</span>
              </div>
              <h4>{item.company}</h4>
              <p className="career-role">{item.role}</p>
              <p className="career-summary">{item.intro}</p>
              <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </article>
          ))}
        </div>
        {isDesktop && !reducedMotion && (
          <div className="career-avatar-walker" ref={walkerRef} aria-hidden="true">
            <Image
              className={`career-avatar-sprite${isScrollingBackward ? " is-reversed" : ""}`}
              src={isScrolling ? WALK_FRAME_SOURCES[walkFrame] : WALK_IDLE_SOURCE}
              alt=""
              width={261}
              height={480}
              unoptimized
            />
            <span className="career-avatar-label">{active.company}</span>
          </div>
        )}
      </div>

      <div className="career-journey-footer">
        <span>{active.period}</span>
        <span className="career-progress" aria-label={`Career milestone ${activeIndex + 1} of ${CAREER.length}`}>
          <span style={{ width: `${((activeIndex + 1) / CAREER.length) * 100}%` }} />
        </span>
        <span>{String(activeIndex + 1).padStart(2, "0")} / {String(CAREER.length).padStart(2, "0")}</span>
      </div>

      <div className="career-mobile-list">
        <div className="career-mobile-walker" aria-hidden="true">
          <Image
            className="career-avatar-sprite"
            src={WALK_FRAME_SOURCES[reducedMotion ? 4 : walkFrame]}
            alt=""
            width={261}
            height={480}
            unoptimized
          />
          <span className="career-avatar-label">{active.company}</span>
        </div>
        {CAREER.map((item, index) => (
          <article className="career-mobile-stop" data-index={index} key={item.company}>
            <p className="career-period">{item.period}</p><h4>{item.company}</h4><p className="career-role">{item.role}</p><p className="career-summary">{item.intro}</p>
            <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
