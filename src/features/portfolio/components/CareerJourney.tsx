"use client";

import { useEffect, useRef, useState } from "react";
import { advanceWalkPhaseByScroll, getWalkFrameIndex } from "@/features/avatar/lib/walk-progress";
import { WALK_FRAME_COUNT, WALK_IDLE_FRAME, WALK_SPRITE_SOURCE } from "@/features/avatar/lib/walk-assets";

const CAREER = [
  {
    number: "01",
    company: "Microsoft",
    role: "Software Engineer II",
    period: "JUL 2025 — PRESENT",
    intro: "Working on Teams Admin Center, where my focus has expanded from product features to the shared systems that help engineering teams build, validate and ship with confidence.",
    highlights: [
      "Driving platform modernization across shared architecture, libraries, CI/CD and design systems",
      "Building AI-powered workflows for test engineering, product development and code review",
      "Improving engineering quality through change-aware E2E validation and cross-team platform initiatives",
    ],
  },
  {
    number: "02",
    company: "Target",
    role: "Senior Engineer",
    period: "JUL 2022 — JUN 2025",
    intro: "A defining chapter in owning customer-facing commerce experiences — from frontend architecture and configuration-driven UI to performance and observability.",
    highlights: [
      "Architected the Lists microsite and dynamic routing foundations for Registry",
      "Led CDUI initiatives and contributed to College List Assist and sponsored-content experiences",
      "Reduced JavaScript bundle size by 86%, first-load payload by 79%, and Post Purchase load times by up to 8 seconds",
    ],
  },
  {
    number: "03",
    company: "Amdocs",
    role: "Software Developer · Level 2",
    period: "JUN 2021 — MAR 2022",
    intro: "Building stronger application-engineering foundations while working on telecom applications with React, TypeScript and Redux.",
    highlights: [
      "Developed, debugged and maintained frontend applications",
      "Worked with Jenkins CI/CD, unit testing and code reviews",
      "Supported and mentored junior developers and new joiners",
    ],
  },
  {
    number: "04",
    company: "Media.net",
    role: "UI Developer · Level 2",
    period: "APR 2019 — JUN 2021",
    intro: "Exploring the boundaries of frontend development through different product surfaces — not just conventional websites.",
    highlights: [
      "Built animation-rich websites and interactive web experiences",
      "Developed custom WordPress plugins",
      "Worked on browser extensions using JavaScript, React, TypeScript and Redux",
    ],
  },
  {
    number: "05",
    company: "OST Talent",
    role: "Front-end Developer",
    period: "SEP 2018 — MAR 2019",
    intro: "A chance to bring visual ideas to life through responsive web experiences and 3D animation.",
    highlights: [
      "Built mobile-responsive websites",
      "Explored 3D and web animation using GSAP and Three.js",
    ],
  },
  {
    number: "06",
    company: "Yrals Digital",
    role: "Front-end Developer",
    period: "DEC 2017 — AUG 2018",
    intro: "An early product-development chapter focused on learning how frontend ideas become working features.",
    highlights: [
      "Worked on frontend product development with React and Redux",
      "Contributed to product improvements, new features and code reviews",
    ],
  },
  {
    number: "07",
    company: "Online Becho",
    role: "Software Developer Intern",
    period: "JAN 2017 — MAY 2017",
    intro: "My first professional step into software development — the beginning of learning by building alongside a product team.",
    highlights: [
      "Started gaining hands-on experience in a professional software development environment",
    ],
  },
];
const WALK_CYCLES_PER_SCROLL = 6.25;
const WALK_ENTRANCE_CYCLES_PER_SCROLL = WALK_CYCLES_PER_SCROLL;

function CareerSprite({ frame, loaded, reversed = false }: { frame: number; loaded: boolean; reversed?: boolean }) {
  return (
    <div
      className={`career-avatar-sprite${reversed ? " is-reversed" : ""}`}
      data-frame={frame + 1}
      style={{
        backgroundImage: loaded ? `url("${WALK_SPRITE_SOURCE}")` : undefined,
        backgroundPosition: `${(frame % 3) * 50}% ${Math.floor(frame / 3) * 50}%`,
      }}
    />
  );
}

export function CareerJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const walkerViewportRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const entranceProgress = useRef(0);
  const exitProgress = useRef(0);
  const walkPhase = useRef(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [walkFrame, setWalkFrame] = useState(0);
  const [isSpriteLoaded, setIsSpriteLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [contentFitsViewport, setContentFitsViewport] = useState(false);
  const [pinTop, setPinTop] = useState(0);
  const [isScrollingBackward, setIsScrollingBackward] = useState(false);
  const canPin = !reducedMotion && contentFitsViewport;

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
    const section = sectionRef.current;
    const kicker = section?.querySelector<HTMLElement>(".section-kicker");
    const heading = section?.querySelector<HTMLElement>(".career-journey-heading");
    const stage = section?.querySelector<HTMLElement>(".career-journey-stage");
    const footer = section?.querySelector<HTMLElement>(".career-journey-footer");
    if (!section || !kicker || !heading || !stage || !footer) return;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>(".career-stop"));

    const update = () => {
      const sectionStyle = getComputedStyle(section);
      const footerHeight = Number.parseFloat(getComputedStyle(footer).marginTop)
        + footer.getBoundingClientRect().height
        + Number.parseFloat(sectionStyle.paddingBottom)
        + Number.parseFloat(sectionStyle.borderBottomWidth);
      const sectionHeight = heading.getBoundingClientRect().bottom - section.getBoundingClientRect().top
        + Number.parseFloat(getComputedStyle(heading).marginBottom)
        + stage.getBoundingClientRect().height
        + footerHeight;
      const viewportHeight = document.documentElement.clientHeight;
      const bottomGap = Math.min(48, viewportHeight * 0.06);
      const contentHeight = Math.max(...cards.map((card) => card.getBoundingClientRect().height)) + footerHeight;
      setContentFitsViewport(Math.ceil(contentHeight + bottomGap) <= viewportHeight);
      // Let the heading scroll above the viewport instead of cutting off the role content.
      setPinTop(Math.min(0, viewportHeight - Math.ceil(sectionHeight + bottomGap)));
    };
    const observer = new ResizeObserver(update);
    [section, kicker, heading, stage, footer].forEach((element) => observer.observe(element));
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let disposed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const image = new window.Image();
        image.onload = () => {
          if (!disposed) setIsSpriteLoaded(true);
        };
        image.onerror = () => {
          if (!disposed) console.error(`Could not load Career avatar sprite: ${WALK_SPRITE_SOURCE}`);
        };
        image.src = WALK_SPRITE_SOURCE;
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(section);
    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (canPin) return;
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
          const frame = getWalkFrameIndex(progress, WALK_FRAME_COUNT);
          setWalkFrame(frame);
        }
      },
      { rootMargin: "-40% 0px -45% 0px" },
    );
    section.querySelectorAll(".career-mobile-stop").forEach((stop) => observer.observe(stop));
    return () => observer.disconnect();
  }, [canPin, reducedMotion]);

  useEffect(() => {
    if (!canPin) return;
    let context: { revert: () => void } | undefined;
    let refreshScrollTriggers: (() => void) | undefined;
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
      refreshScrollTriggers = () => ScrollTrigger.refresh();
      context = gsap.context(() => {
        const track = trackRef.current!;
        const viewport = track.parentElement;
        if (!viewport) return;
        const walker = walkerRef.current;
        const walkerViewport = walkerViewportRef.current;
        const updateWalkerViewport = () => {
          const stage = walkerViewport?.parentElement;
          if (!stage) return;
          walkerViewport.style.left = `${-stage.getBoundingClientRect().left}px`;
          walkerViewport.style.width = `${document.documentElement.clientWidth}px`;
        };
        updateWalkerViewport();
        const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const pinTrigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: `top ${pinTop}px`,
          end: () => "+=" + getDistance(),
          pin: true,
          invalidateOnRefresh: true,
        });
        if (walker && walkerViewport) {
          gsap.set(walker, { xPercent: -50 });
          gsap.fromTo(walker, { x: () => -(walkerViewport.clientWidth + walker.offsetWidth) / 2 }, {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: () => pinTrigger.start - window.innerHeight,
              end: () => pinTrigger.start,
              scrub: true,
              invalidateOnRefresh: true,
              onRefreshInit: updateWalkerViewport,
              onRefresh: updateWalkerViewport,
              onUpdate: (self) => {
                markAsScrolling();
                const progressDelta = self.progress - entranceProgress.current;
                if (self.progress === 0 || self.progress === 1) {
                  walkPhase.current = 0;
                } else {
                  walkPhase.current = advanceWalkPhaseByScroll(
                    walkPhase.current,
                    progressDelta,
                    WALK_FRAME_COUNT,
                    WALK_ENTRANCE_CYCLES_PER_SCROLL,
                  );
                }
                entranceProgress.current = self.progress;
                setIsScrollingBackward(self.direction < 0);
                const frame = getWalkFrameIndex(
                  walkPhase.current / WALK_FRAME_COUNT,
                  WALK_FRAME_COUNT,
                );
                setWalkFrame(frame);
              },
            },
          });
        }
        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: () => pinTrigger.start,
            end: () => pinTrigger.end,
            scrub: 0.15,
            snap: isDesktop ? undefined : {
              snapTo: 1 / (CAREER.length - 1),
              directional: false,
              inertia: false,
              delay: 0.15,
              duration: { min: 0.1, max: 0.3 },
            },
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
                  WALK_FRAME_COUNT,
                  WALK_CYCLES_PER_SCROLL,
                );
              }
              scrollProgress.current = self.progress;
              setIsScrollingBackward(self.direction < 0);
              const index = Math.min(CAREER.length - 1, Math.floor(self.progress * CAREER.length));
              setActiveIndex(index);
              const frame = getWalkFrameIndex(walkPhase.current / WALK_FRAME_COUNT, WALK_FRAME_COUNT);
              setWalkFrame(frame);
            },
          },
        });
        if (walker && walkerViewport) {
          gsap.fromTo(walker, { x: 0 }, {
            x: () => (walkerViewport.clientWidth + walker.offsetWidth) / 2,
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
                    WALK_FRAME_COUNT,
                    WALK_CYCLES_PER_SCROLL,
                  );
                }
                exitProgress.current = self.progress;
                setIsScrollingBackward(self.direction < 0);
                const frame = getWalkFrameIndex(
                  walkPhase.current / WALK_FRAME_COUNT,
                  WALK_FRAME_COUNT,
                );
                setWalkFrame(frame);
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
      refreshScrollTriggers?.();
    };
  }, [canPin, pinTop, isDesktop]);

  const active = CAREER[activeIndex];

  return (
    <section className={`career-journey ${canPin ? "career-journey-pinned" : "career-journey-static"}`} ref={sectionRef} aria-labelledby="career-journey-title">
      <div className="section-kicker"><span>02</span><span>THE PATH SO FAR</span></div>
      <div className="career-journey-heading">
        <h3 id="career-journey-title">A journey through <em>engineering.</em></h3>
        <p className="career-journey-intro">From building interfaces to shaping the platforms and systems behind them. Every step added a new layer to how I think about engineering.</p>
      </div>

      <div className="career-journey-stage" aria-hidden={!canPin}>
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
        </div>
        {canPin && (
          <div className="career-avatar-viewport" ref={walkerViewportRef} aria-hidden="true">
            <div className="career-avatar-walker" ref={walkerRef}>
              <CareerSprite
                frame={isScrolling ? walkFrame : WALK_IDLE_FRAME}
                loaded={isSpriteLoaded}
                reversed={isScrollingBackward}
              />
              <span className="career-avatar-label">{active.company}</span>
            </div>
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
          <CareerSprite frame={reducedMotion ? 4 : walkFrame} loaded={isSpriteLoaded} />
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
